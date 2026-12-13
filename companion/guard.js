// Herkunfts- & Urheber-Schutz (Provenance Guard) für den SPACE GAME Credit Companion
// by Quiq Aerospace — vollständig offline, tut Spielern nichts: kein Tracking, kein Blockieren.
//
// Aufgaben:
//   1. Erkennt, ob die App auf einer inoffiziellen Fremd-Domain läuft (Mirror / Klon) und blendet dann
//      einen nicht entfernbaren Hinweis auf das Original ein.
//   2. Hält den Urheber-Hinweis (#sg-credit) in der Fußzeile am Leben: wird er gelöscht, versteckt oder
//      verändert, wird er automatisch wiederhergestellt.
//   3. Trägt einen unsichtbaren Zero-Width-Fingerabdruck (Build-ID) in Texten, der beim Kopieren / bei
//      KI-Umschreibungen mitwandert und mit decodeFingerprint() wieder ausgelesen werden kann.

(function (root) {
  'use strict';

  const PROVENANCE = Object.freeze({
    product: 'SPACE GAME Credit Companion',
    author: 'Quiq Aerospace',
    buildId: 'QA-SG-0612-7F3A91',
    channelUrl: 'https://www.youtube.com/channel/UCB1Janux_VswjSvht5AzxTw',
    repoUrl: 'https://github.com/OvelAlla/spacegame-credit-companion',
    officialUrl: 'https://ovelalla.github.io/spacegame-credit-companion/'
  });

  const OFFICIAL_HOSTS = new Set([
    'ovelalla.github.io',
    'localhost',
    '127.0.0.1',
    '::1',
    '[::1]',
    'appassets.example',
    'app.spacegame.local'
  ]);

  const ZW_ZERO = '\u200B';
  const ZW_ONE = '\u200C';
  const ZW_MARK = '\u2060';

  function isPrivateNetworkHost(host) {
    const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host);
    if (!m) return false;
    const a = Number(m[1]);
    const b = Number(m[2]);
    return a === 10 || (a === 192 && b === 168) || (a === 172 && b >= 16 && b <= 31);
  }

  // Offizielle Herkunft: Original-GitHub-Pages, lokal gestartet (WebApp.bat / .exe), Dateisystem, LAN (Tablet/Handy).
  function isOfficialOrigin(loc) {
    const l = loc || (root.location || null);
    if (!l) return true;
    const proto = String(l.protocol || '').toLowerCase();
    if (proto === 'file:' || proto === 'about:' || proto === 'blob:' || proto === 'data:') return true;
    const host = String(l.hostname || '').toLowerCase();
    if (!host) return true;
    if (OFFICIAL_HOSTS.has(host)) return true;
    if (isPrivateNetworkHost(host)) return true;
    if (host.endsWith('.local') || host.endsWith('.localhost')) return true;
    return false;
  }

  function encodeFingerprint(text) {
    let bits = '';
    for (const ch of String(text)) {
      bits += (ch.charCodeAt(0) & 0xff).toString(2).padStart(8, '0');
    }
    return ZW_MARK + bits.replace(/0/g, ZW_ZERO).replace(/1/g, ZW_ONE) + ZW_MARK;
  }

  function decodeFingerprint(text) {
    const m = /\u2060([\u200B\u200C]+)\u2060/.exec(String(text == null ? '' : text));
    if (!m) return '';
    const bits = m[1].replace(/\u200B/g, '0').replace(/\u200C/g, '1');
    let out = '';
    for (let i = 0; i + 8 <= bits.length; i += 8) {
      out += String.fromCharCode(parseInt(bits.slice(i, i + 8), 2));
    }
    return out;
  }

  // ---------- DOM-Teil (nur im Browser) ----------

  const IMPORTANT = 'important';

  function forceStyle(el, props) {
    for (const [k, v] of Object.entries(props)) {
      el.style.setProperty(k, v, IMPORTANT);
    }
  }

  function buildCreditEl(doc) {
    const el = doc.createElement('span');
    el.id = 'sg-credit';
    el.className = 'sg-credit';
    el.setAttribute('data-sg-build', PROVENANCE.buildId);
    el.appendChild(doc.createTextNode('© 2026 '));
    const a = doc.createElement('a');
    a.href = PROVENANCE.channelUrl;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = PROVENANCE.author;
    el.appendChild(a);
    el.appendChild(doc.createTextNode(' · Inoffizielles Fan-Tool' + encodeFingerprint(PROVENANCE.buildId)));
    forceStyle(el, { display: 'inline', visibility: 'visible', opacity: '1', 'font-size': 'inherit' });
    return el;
  }

  function isCreditIntact(doc, win) {
    const el = doc.getElementById('sg-credit');
    if (!el) return false;
    const text = el.textContent || '';
    if (text.indexOf(PROVENANCE.author) === -1) return false;
    if (decodeFingerprint(text) !== PROVENANCE.buildId) return false;
    const link = el.querySelector('a');
    if (!link || link.getAttribute('href') !== PROVENANCE.channelUrl) return false;
    try {
      const cs = win.getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) < 0.3) return false;
      if (el.offsetWidth === 0 && el.offsetHeight === 0 && !doc.hidden) return false;
    } catch (e) {
      return true;
    }
    return true;
  }

  function ensureCredit() {
    const doc = root.document;
    if (!doc || !doc.body) return false;

    // Statisch ausgeliefertes Credit-Element nur um den unsichtbaren Fingerabdruck ergänzen.
    const existing = doc.getElementById('sg-credit');
    if (existing && decodeFingerprint(existing.textContent) !== PROVENANCE.buildId) {
      const link = existing.querySelector('a');
      if ((existing.textContent || '').indexOf(PROVENANCE.author) !== -1 &&
          link && link.getAttribute('href') === PROVENANCE.channelUrl) {
        existing.setAttribute('data-sg-build', PROVENANCE.buildId);
        existing.appendChild(doc.createTextNode(encodeFingerprint(PROVENANCE.buildId)));
      }
    }

    if (isCreditIntact(doc, root)) return true;

    const old = doc.getElementById('sg-credit');
    if (old && old.parentNode) old.parentNode.removeChild(old);

    const credit = buildCreditEl(doc);
    const footer = doc.querySelector('.hud-footer');
    if (footer) {
      footer.appendChild(credit);
    } else {
      credit.classList.add('sg-credit-fallback');
      forceStyle(credit, {
        position: 'fixed',
        left: '8px',
        bottom: '6px',
        'z-index': '2147483000',
        padding: '2px 8px',
        background: 'rgba(9,9,11,0.85)',
        color: '#F4F4F5',
        'border-radius': '6px',
        'font-size': '11px'
      });
      doc.body.appendChild(credit);
    }
    return false;
  }

  function ensureCloneBanner() {
    const doc = root.document;
    if (!doc || !doc.body || isOfficialOrigin()) return;
    let banner = doc.getElementById('sg-clone-banner');
    if (!banner) {
      banner = doc.createElement('div');
      banner.id = 'sg-clone-banner';
      banner.setAttribute('role', 'alert');
      banner.appendChild(doc.createTextNode('Inoffizielle Kopie erkannt – Original-App & Berechnungs-Engine von '));
      const a1 = doc.createElement('a');
      a1.href = PROVENANCE.officialUrl;
      a1.textContent = PROVENANCE.author;
      banner.appendChild(a1);
      banner.appendChild(doc.createTextNode(' · Offizieller Download: '));
      const a2 = doc.createElement('a');
      a2.href = PROVENANCE.repoUrl + '/releases/latest';
      a2.textContent = 'GitHub Releases';
      banner.appendChild(a2);
      for (const a of banner.querySelectorAll('a')) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.style.setProperty('color', '#09090B', IMPORTANT);
        a.style.setProperty('text-decoration', 'underline', IMPORTANT);
      }
      doc.body.insertBefore(banner, doc.body.firstChild);
    }
    forceStyle(banner, {
      display: 'block',
      visibility: 'visible',
      opacity: '1',
      position: 'sticky',
      top: '0',
      'z-index': '2147483001',
      padding: '8px 12px',
      background: '#F5B700',
      color: '#09090B',
      'font-weight': '700',
      'font-size': '13px',
      'text-align': 'center'
    });
    if (doc.title.indexOf('Inoffizielle Kopie') === -1) {
      doc.title += ' (Inoffizielle Kopie)';
    }
  }

  function report() {
    const doc = root.document;
    const data = root.SPACE_GAME_DATA || null;
    return {
      build: PROVENANCE.buildId,
      officialOrigin: isOfficialOrigin(),
      creditIntact: doc ? isCreditIntact(doc, root) : null,
      dataCanaryOk: Boolean(data && data.canary && data.canary.id === PROVENANCE.buildId)
    };
  }

  function runChecks() {
    ensureCredit();
    ensureCloneBanner();
  }

  function init() {
    const doc = root.document;
    if (!doc) return;
    runChecks();

    const footer = doc.querySelector('.hud-footer');
    if (footer && typeof root.MutationObserver === 'function') {
      let pending = false;
      const obs = new root.MutationObserver(() => {
        if (pending) return;
        pending = true;
        root.setTimeout(() => {
          pending = false;
          runChecks();
        }, 250);
      });
      obs.observe(footer.parentNode || footer, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class', 'hidden', 'href'] });
    }
    root.setInterval(runChecks, 20000);

    if (root.console && typeof root.console.info === 'function') {
      root.console.info('%c' + PROVENANCE.product + ' · by ' + PROVENANCE.author + ' · ' + PROVENANCE.buildId,
        'background:#F5B700;color:#09090B;font-weight:700;padding:2px 8px;border-radius:4px;');
    }
  }

  const API = {
    PROVENANCE,
    isOfficialOrigin,
    encodeFingerprint,
    decodeFingerprint,
    ensureCredit,
    ensureCloneBanner,
    report,
    init
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = API;
  }
  root.SpaceGameGuard = API;

  if (root.document) {
    if (root.document.readyState === 'loading') {
      root.document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);

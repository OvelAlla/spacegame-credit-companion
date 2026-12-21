(function () {
  'use strict';

  const DATA = window.SPACE_GAME_DATA;
  const Calc = window.SpaceGameCalc;
  const Extra = window.SpaceGameExtraUI;
  const Guide = window.SpaceGameGuideUI;
  const Loadouts = window.SpaceGameLoadoutsUI;
  const MarketUI = window.SpaceGameMarketUI;
  const STORAGE_KEY = 'sg_companion_v1';
  const APP_RELEASE_TAG = 'v0.7.3-alpha.1';
  const UPDATE_CACHE_KEY = 'sg_companion_update_cache_v1';
  const GITHUB_RELEASES_API = 'https://api.github.com/repos/OvelAlla/spacegame-credit-companion/releases/latest';
  const GITHUB_RELEASES_PAGE = 'https://github.com/OvelAlla/spacegame-credit-companion/releases/latest';
  const UPDATE_CACHE_TTL_MS = 30 * 60 * 1000;

  const SHIP_IMAGES = {
    hull_starter_utility: 'ships/hull_starter_utility.png',
    hull_allrounder: 'ships/hull_allrounder.png',
    hull_miner: 'ships/hull_miner.png',
    hull_combat: 'ships/hull_combat.png',
    hull_hauler: 'ships/hull_hauler.png',
    hull_luxus: 'ships/hull_luxus.png'
  };

  function getShipImageSrc(shipId) {
    return SHIP_IMAGES[shipId] || '';
  }

  const DEFAULT_STATE = {
    activeTab: 'home',
    activeMarketSubtab: 'exchange',
    activeFittingSubtab: 'config',
    activeGuideSubtab: 'weasel',
    activeTimerSubtab: 'routes',
    activeGoalSubtab: 'tree',
    activeColonySubtab: 'calc',
    colonyLayout: null,
    appTheme: 'amber',
    timePlanMinutes: 45,
    timePlanMode: 'mine',
    timePlanSearch: '',
    battlePilotName: 'Quiq Pilot',
    battleShipId: 'hull_allrounder',
    battleLeaderboard: [],
    systemId: 'system_1',
    shipId: 'hull_starter_utility',
    cargoCapacity: 121,
    cargoReserve: 5,
    credits: 0,
    stockRatio: 1.0,
    itemStockRatios: {},
    laserCount: 1,
    laserTier: 1,
    lensType: 'part_focus_lens',
    hasSmelter: true,
    hasScrapCutter: false,
    hasSolar: false,
    useRefinery: true,
    includeSmelting: true,
    allowCreditFeeRecipes: false,
    noPvpRoutes: false,
    recipeSearch: '',
    recipeFacility: 'all',
    recipeSortBy: 'crPerHour',
    recipeValMode: 'buy',
    recipeSellModel: 'best',
    recipeTier: 'all',
    recipeAllowS2: true,
    recipeOnlyProfit: true,
    recipeOnlyStock: false,
    recipeIncludeMining: false,
    recipeParallelSell: true,
    selectedRecipeId: null,
    selectedRecipeBatches: 10,
    logSourceMode: 'single',
    logItemId: 'ore_silicate',
    logQty: 500,
    logShipId: 'hull_allrounder',
    logExpanderPreset: 'none',
    logCustomCargoM3: 0,
    logFromSystemId: 'system_1',
    logToSystemId: 'system_1',
    logWarpDistAu: 2.5,
    logHandlingSec: 60,
    logDriveId: 'auto',
    logIncludeMining: true,
    mktItemId: 'mat_iron',
    mktQty: 100,
    mktChartMode: 'cycles',
    mktStackSize: 20,
    mktResetSec: 30,
    mktRecoveryPct: 100,
    inventory: {},
    fitShipId: 'hull_starter_utility',
    fitAu: 1.5,
    fitLayoutMode: 'tiles',
    fitModFilter: 'all',
    fitModSearch: '',
    fitting: {
      drive: 'mod_drive_1',
      harness: 'mod_harness_1',
      high: ['mod_mining_laser_1', null],
      mid: ['mod_smelter_1', 'mod_solar_1'],
      low: ['mod_battery_1', 'mod_cargo_expander_1']
    },
    goalItemId: 'mod_jump_drive_1',
    goalQty: 1,
    goalBatchTargets: null,
    goalUseRefinery: true,
    goalAluCond: false,
    goalHempPlates: false,
    goalChecks: {},
    timerSound: true,
    timers: [],
    session: { startedAt: null, startCredits: 0, loggedTotal: 0, entries: [] },
    obsTitle: 'ROAD TO WEASEL',
    obsTarget: 500000,
    obsRate: 0,
    colonySystem: 'system_1',
    colonyBoost: false,
    colonyCounts: {
      admin: 1, bluedome: 2, clonecenter: 1, clonepod: 5, solar: 2,
      greenhouse_herb: 3, insects: 1, pump: 1, mixer: 1, excavator: 1, hub: 2, corridor: 6
    },
    combatSiteId: 'loc_alien_ship',
    weaselChecklist: {},
    warpShipId: 'hull_starter_utility',
    warpDistAu: 2.5,
    warpRoundTrip: true,
    warpJumps: 0,
    modCompSlot: 'all',
    modCompSearch: '',
    savedLoadouts: [],
    activeLoadoutId: 'preset_matsushima_miner',
    routeRuns: [],
    activeRouteTimer: null,
    statsFilterLoadoutId: 'all',
    overlayOpacityPct: 100,
    fontScalePct: 100,
    optSearchQuery: '',
    optSearchCat: 'all',
    optSearchSort: 'name',
    optOnlyCraftable: false,
    optHideZeroVol: false,
    recentActions: [],
    miniHudMode: false,
    multiboxConfig: null
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
      const parsed = JSON.parse(raw);
      return {
        ...JSON.parse(JSON.stringify(DEFAULT_STATE)),
        ...parsed,
        inventory: parsed.inventory && typeof parsed.inventory === 'object' ? parsed.inventory : { ...DEFAULT_STATE.inventory },
        itemStockRatios: parsed.itemStockRatios && typeof parsed.itemStockRatios === 'object' ? parsed.itemStockRatios : {},
        fitting: parsed.fitting && typeof parsed.fitting === 'object' ? parsed.fitting : JSON.parse(JSON.stringify(DEFAULT_STATE.fitting)),
        timers: Array.isArray(parsed.timers) ? parsed.timers : [],
        session: parsed.session && typeof parsed.session === 'object' ? parsed.session : { ...DEFAULT_STATE.session },
        colonyCounts: parsed.colonyCounts && typeof parsed.colonyCounts === 'object' ? parsed.colonyCounts : { ...DEFAULT_STATE.colonyCounts },
        weaselChecklist: parsed.weaselChecklist && typeof parsed.weaselChecklist === 'object' ? parsed.weaselChecklist : {},
        savedLoadouts: Array.isArray(parsed.savedLoadouts) ? parsed.savedLoadouts : [],
        routeRuns: Array.isArray(parsed.routeRuns) ? parsed.routeRuns : [],
        activeRouteTimer: parsed.activeRouteTimer && typeof parsed.activeRouteTimer === 'object' ? parsed.activeRouteTimer : null,
        battleLeaderboard: Array.isArray(parsed.battleLeaderboard) ? parsed.battleLeaderboard : []
      };
    } catch {
      return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  }

  let state = loadState();
  let isNativeOverlay = false;
  let overlayToken = '';
  let overlayTopMost = true;
  let hostHotkeyInfo = {
    f8Ok: true,
    f9Ok: true,
    f10Ok: true,
    f8FallbackOk: false,
    f9FallbackOk: false,
    f10FallbackOk: false
  };
  let updateState = {
    status: 'idle',
    latestTag: null,
    title: '',
    htmlUrl: GITHUB_RELEASES_PAGE,
    downloadUrl: '',
    publishedAt: '',
    notes: '',
    checkedAt: 0,
    error: '',
    dismissedTag: null
  };

  function isSafeGitHubUrl(url) {
    return typeof url === 'string' && url.startsWith('https://github.com/');
  }

  function renderUpdateUI() {
    const btn = document.getElementById('btn-check-update');
    const dot = document.getElementById('update-status-dot');
    const banner = document.getElementById('update-banner');
    const bannerText = document.getElementById('update-banner-text');
    const bannerDl = document.getElementById('btn-update-banner-download');
    const modalBody = document.getElementById('update-modal-body');

    const st = updateState.status;
    if (dot) {
      dot.className = 'update-status-dot' + (st !== 'idle' ? ' ' + st : '');
    }
    if (btn) {
      btn.classList.toggle('is-checking', st === 'checking');
      btn.classList.toggle('has-update', st === 'available');
      let btnTitle = `Nach Updates suchen (Installiert: ${APP_RELEASE_TAG})`;
      if (st === 'ok') btnTitle = `Aktuell (${APP_RELEASE_TAG}) — Klicken zum erneuten Prüfen`;
      else if (st === 'available') btnTitle = `Neues Update verfügbar: ${updateState.latestTag} (Installiert: ${APP_RELEASE_TAG})`;
      else if (st === 'checking') btnTitle = 'Suche nach Updates auf GitHub...';
      else if (st === 'offline') btnTitle = `Update-Prüfung nicht erreichbar (Offline) · Installiert: ${APP_RELEASE_TAG}`;
      btn.title = btnTitle;
      btn.setAttribute('aria-label', btnTitle);
    }

    const showBanner = st === 'available' && updateState.latestTag && updateState.dismissedTag !== updateState.latestTag;
    if (banner) {
      banner.hidden = !showBanner;
      if (showBanner && bannerText) {
        bannerText.innerHTML = `<strong>Update verfügbar: ${esc(updateState.latestTag)}</strong> <span class="muted">(installiert: ${esc(APP_RELEASE_TAG)})</span>`;
      }
      if (showBanner && bannerDl) {
        const targetHref = (isNativeOverlay && isSafeGitHubUrl(updateState.downloadUrl))
          ? updateState.downloadUrl
          : (isSafeGitHubUrl(updateState.htmlUrl) ? updateState.htmlUrl : GITHUB_RELEASES_PAGE);
        bannerDl.href = targetHref;
      }
    }

    if (modalBody) {
      const checkedStr = updateState.checkedAt > 0
        ? new Date(updateState.checkedAt).toLocaleString('de-DE')
        : 'noch nicht geprüft';
      const pubStr = updateState.publishedAt
        ? new Date(updateState.publishedAt).toLocaleDateString('de-DE')
        : '—';

      let statusBannerHtml = '<div class="muted">Klicke auf „Jetzt prüfen“, um GitHub auf neue Releases abzufragen.</div>';
      if (st === 'checking') {
        statusBannerHtml = '<div class="alert-banner">Suche auf GitHub nach der neuesten Version...</div>';
      } else if (st === 'available') {
        statusBannerHtml = `<div class="alert-banner"><strong>Neue Version ${esc(updateState.latestTag)} verfügbar!</strong> Empfohlen: Neue Datei direkt bei GitHub herunterladen.</div>`;
      } else if (st === 'ok') {
        statusBannerHtml = `<div class="alert-banner" style="border-left-color:var(--green);background:var(--green-dim);border-color:rgba(34,197,94,0.35);"><strong>Alles aktuell!</strong> Du nutzt bereits die neueste veröffentlichte Version (${esc(APP_RELEASE_TAG)}).</div>`;
      } else if (st === 'offline') {
        statusBannerHtml = `<div class="muted">GitHub aktuell nicht erreichbar (${esc(updateState.error || 'Offline')}). Alle Offline-Rechner funktionieren normal weiter.</div>`;
      }

      const relUrl = isSafeGitHubUrl(updateState.htmlUrl) ? updateState.htmlUrl : GITHUB_RELEASES_PAGE;
      const dlUrl = isSafeGitHubUrl(updateState.downloadUrl) ? updateState.downloadUrl : '';

      modalBody.innerHTML = `
        ${statusBannerHtml}
        <div class="hero-kpis" style="margin:0;">
          <div class="kpi-box">
            <div class="kpi-label">Installierte Version</div>
            <div class="kpi-val ice">${esc(APP_RELEASE_TAG)}</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-label">Neueste auf GitHub</div>
            <div class="kpi-val ${st === 'available' ? '' : 'ice'}">${esc(updateState.latestTag || '—')}</div>
          </div>
        </div>
        <div class="muted" style="font-size:calc(11px * var(--font-scale, 1));">
          Veröffentlicht: <strong>${esc(pubStr)}</strong> · Letzte Prüfung: <strong>${esc(checkedStr)}</strong>
        </div>
        ${updateState.title ? `<div style="font-size:calc(12.5px * var(--font-scale, 1));"><strong>${esc(updateState.title)}</strong></div>` : ''}
        ${updateState.notes ? `<div class="update-notes-box">${esc(updateState.notes)}</div>` : ''}
        <div class="btn-group">
          ${dlUrl ? `<a class="btn-mini accent-btn" style="text-decoration:none;border-radius:6px;display:inline-flex;align-items:center;" href="${esc(dlUrl)}" target="_blank" rel="noopener noreferrer">SpaceGameCompanion.exe laden ↗</a>` : ''}
          <a class="btn-mini" style="text-decoration:none;border-radius:6px;display:inline-flex;align-items:center;" href="${esc(relUrl)}" target="_blank" rel="noopener noreferrer">Release-Seite auf GitHub ↗</a>
        </div>`;
    }
  }

  function openUpdateModal() {
    renderUpdateUI();
    const modal = document.getElementById('update-modal');
    if (modal) {
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    }
  }

  function closeUpdateModal() {
    const modal = document.getElementById('update-modal');
    if (modal) {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    }
  }

  function applyUpdateCheckResult(res, openModal, fromCache) {
    if (!res || !res.ok || !res.tagName) {
      updateState.status = 'offline';
      updateState.error = (res && res.error) ? String(res.error) : 'Keine Verbindung zu GitHub';
      updateState.checkedAt = Date.now();
    } else {
      const cmp = Calc.compareReleaseTags(APP_RELEASE_TAG, res.tagName);
      updateState.status = cmp < 0 ? 'available' : 'ok';
      updateState.latestTag = String(res.tagName);
      updateState.title = String(res.title || res.tagName);
      updateState.htmlUrl = isSafeGitHubUrl(res.htmlUrl) ? res.htmlUrl : GITHUB_RELEASES_PAGE;
      updateState.downloadUrl = isSafeGitHubUrl(res.downloadUrl) ? res.downloadUrl : '';
      updateState.publishedAt = String(res.publishedAt || '');
      updateState.notes = String(res.notes || '');
      updateState.error = '';
      updateState.checkedAt = fromCache && res.checkedAt ? res.checkedAt : Date.now();
      if (!fromCache) {
        try {
          localStorage.setItem(UPDATE_CACHE_KEY, JSON.stringify({
            ok: true,
            tagName: updateState.latestTag,
            title: updateState.title,
            htmlUrl: updateState.htmlUrl,
            downloadUrl: updateState.downloadUrl,
            publishedAt: updateState.publishedAt,
            notes: updateState.notes,
            checkedAt: updateState.checkedAt
          }));
        } catch {}
      }
    }

    renderUpdateUI();
    if (openModal) {
      openUpdateModal();
    }
  }

  function triggerUpdateCheck(opts) {
    const o = opts || {};
    const manual = Boolean(o.manual);
    const openModal = Boolean(o.openModal);

    if (!manual) {
      try {
        const raw = localStorage.getItem(UPDATE_CACHE_KEY);
        if (raw) {
          const cached = JSON.parse(raw);
          if (cached && cached.ok && cached.tagName && cached.checkedAt && (Date.now() - cached.checkedAt < UPDATE_CACHE_TTL_MS)) {
            applyUpdateCheckResult(cached, openModal, true);
            return;
          }
        }
      } catch {}
    }

    updateState.status = 'checking';
    renderUpdateUI();
    if (openModal) {
      openUpdateModal();
    }

    if (hasWebViewHost()) {
      try {
        window.chrome.webview.postMessage({ type: 'checkUpdates', openModal });
        return;
      } catch {}
    }

    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 8000) : null;
    fetch(GITHUB_RELEASES_API, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: ctrl ? ctrl.signal : undefined
    })
      .then((r) => {
        if (!r.ok) throw new Error(`GitHub API Status ${r.status}`);
        return r.json();
      })
      .then((data) => {
        const assets = Array.isArray(data.assets) ? data.assets : [];
        const exeAsset = assets.find((a) => a && typeof a.name === 'string' && a.name.toLowerCase().endsWith('.exe'));
        applyUpdateCheckResult({
          ok: true,
          tagName: data.tag_name || '',
          title: data.name || data.tag_name || '',
          htmlUrl: data.html_url || GITHUB_RELEASES_PAGE,
          downloadUrl: exeAsset ? (exeAsset.browser_download_url || '') : '',
          publishedAt: data.published_at || '',
          notes: data.body ? String(data.body).slice(0, 1200) : ''
        }, openModal, false);
      })
      .catch((err) => {
        applyUpdateCheckResult({
          ok: false,
          error: err && err.message ? err.message : 'Netzwerkfehler'
        }, openModal, false);
      })
      .finally(() => {
        if (timer) clearTimeout(timer);
      });
  }

  function hasWebViewHost() {
    return Boolean(
      window.chrome &&
      window.chrome.webview &&
      typeof window.chrome.webview.postMessage === 'function'
    );
  }

  function updateTopMostUI() {
    const hasHost = hasWebViewHost();
    const pinBtn = document.getElementById('btn-pin-topmost');
    if (pinBtn) {
      if (isNativeOverlay && hasHost) {
        pinBtn.hidden = false;
        pinBtn.classList.toggle('active', overlayTopMost);
        pinBtn.setAttribute('aria-pressed', overlayTopMost ? 'true' : 'false');
        const stateText = overlayTopMost ? 'AN' : 'AUS';
        let hkText = 'Alt+F10';
        if (!hostHotkeyInfo.f10Ok) {
          hkText = hostHotkeyInfo.f10FallbackOk
            ? 'Strg+Alt+F10 oder Klick — Alt+F10 ist von einer anderen App wie NVIDIA belegt'
            : 'Klick oder Tray-Icon — Alt+F10 ist von einer anderen App belegt';
        }
        const label = `Immer im Vordergrund: ${stateText} (${hkText})`;
        pinBtn.title = label;
        pinBtn.setAttribute('aria-label', label);
      } else {
        pinBtn.hidden = true;
      }
    }

    const opHint = document.getElementById('overlay-opacity-hint');
    if (opHint && isNativeOverlay && hasHost) {
      const hk9 = hostHotkeyInfo.f9Ok ? 'Alt+F9' : (hostHotkeyInfo.f9FallbackOk ? 'Strg+Alt+F9' : 'Slider');
      opHint.textContent = `(${hk9})`;
    }

    const footerHints = document.getElementById('footer-mode-hints');
    if (footerHints && isNativeOverlay) {
      if (hasHost) {
        const hk8 = hostHotkeyInfo.f8Ok ? 'Alt+F8' : (hostHotkeyInfo.f8FallbackOk ? 'Strg+Alt+F8' : 'Tray-Icon');
        const hk9 = hostHotkeyInfo.f9Ok ? 'Alt+F9' : (hostHotkeyInfo.f9FallbackOk ? 'Strg+Alt+F9' : 'Slider');
        const hk10 = hostHotkeyInfo.f10Ok ? 'Alt+F10' : (hostHotkeyInfo.f10FallbackOk ? 'Strg+Alt+F10' : 'Pin-Button');
        const tmText = overlayTopMost ? 'TopMost: AN' : 'TopMost: AUS';
        footerHints.innerHTML =
          `Overlay (<code>${esc(tmText)}</code>): ` +
          `<code>${esc(hk8)}</code> An/Aus · ` +
          `<code>${esc(hk9)}</code> Transparenz · ` +
          `<code>${esc(hk10)}</code> TopMost · ` +
          `<code>Strg+K</code> Suche`;
      } else {
        footerHints.innerHTML = 'Overlay aktiv: <code>Alt+F8</code> An/Aus · <code>Alt+F9</code> Transparenz · <code>Alt+F10</code> TopMost · <code>Strg+K</code> Suche';
      }
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  function fmtCr(val) {
    return Math.round(val || 0).toLocaleString('de-DE') + ' Cr';
  }

  function fmtDur(sec) {
    const s = Math.max(0, Math.round(sec || 0));
    if (s < 60) return s + ' s';
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return rem > 0 ? `${m}m ${rem}s` : `${m} Min.`;
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function openNavDrawer() {
    const drawer = document.getElementById('nav-drawer');
    const backdrop = document.getElementById('nav-drawer-backdrop');
    const trigger = document.getElementById('btn-nav-drawer');
    if (drawer) {
      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
    }
    if (backdrop) {
      backdrop.classList.add('open');
      backdrop.setAttribute('aria-hidden', 'false');
    }
    if (trigger) trigger.setAttribute('aria-expanded', 'true');
  }

  function closeNavDrawer() {
    const drawer = document.getElementById('nav-drawer');
    const backdrop = document.getElementById('nav-drawer-backdrop');
    const trigger = document.getElementById('btn-nav-drawer');
    if (drawer) {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
    }
    if (backdrop) {
      backdrop.classList.remove('open');
      backdrop.setAttribute('aria-hidden', 'true');
    }
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
  }

  function updateParamSummary() {
    const sysEl = document.getElementById('summary-system');
    const crEl = document.getElementById('summary-credits');
    const stEl = document.getElementById('summary-stock');
    if (sysEl) {
      const sysIds = Object.keys(DATA.systems || {});
      const idx = Math.max(0, sysIds.indexOf(state.systemId));
      const sys = DATA.systems[state.systemId];
      sysEl.textContent = sys ? `S${idx + 1}: ${sys.name}` : state.systemId;
    }
    if (crEl) crEl.textContent = fmtCr(state.credits);
    if (stEl) {
      const pct = Math.round((state.stockRatio != null ? state.stockRatio : 1) * 100);
      const isMod = pct !== 100 || Number(state.cargoReserve || 5) !== 5;
      stEl.innerHTML = `Lager: ${pct} %${isMod ? '<span class="param-modified-dot" title="Lager oder Reserve angepasst"></span>' : ''}`;
    }
    updateMiniHudStrip();
  }

  function updateMiniHudStrip() {
    const metaEl = document.getElementById('mini-hud-meta');
    const bestEl = document.getElementById('mini-hud-best');
    if (!metaEl || !bestEl) return;
    const sys = DATA.systems[state.systemId];
    const ship = DATA.ships.find((s) => s.id === state.shipId);
    metaEl.textContent = `${sys ? sys.name : state.systemId} · ${ship ? ship.name : state.shipId} · ${fmtCr(state.credits)}`;
    try {
      const ranked = Calc.rankActivities({
        systemId: state.systemId,
        shipId: state.shipId,
        cargoCapacity: state.cargoCapacity,
        cargoReserve: state.cargoReserve,
        stockRatio: state.stockRatio,
        laserCount: state.laserCount,
        laserTier: state.laserTier,
        lensType: state.lensType,
        hasSmelter: state.hasSmelter,
        hasScrapCutter: state.hasScrapCutter,
        hasSolar: state.hasSolar
      });
      if (ranked && ranked.length > 0) {
        const top = ranked[0];
        bestEl.textContent = `#1 ${top.name} — ${fmtCr(top.crPerHour)}/h`;
      }
    } catch {}
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    saveState();
    let activeTitle = '';
    document.querySelectorAll('.tab-btn').forEach((b) => {
      const isActive = b.dataset.tab === tabName;
      b.classList.toggle('active', isActive);
      if (isActive) {
        const lbl = b.querySelector('.tab-label');
        activeTitle = (lbl ? lbl.textContent : b.textContent).trim();
      }
    });
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === 'tab-' + tabName));
    const titleEl = document.getElementById('active-module-title');
    if (titleEl && activeTitle) titleEl.textContent = activeTitle;
    closeNavDrawer();
  }

  function switchMarketSubtab(subName) {
    state.activeMarketSubtab = subName;
    saveState();
    document.querySelectorAll('[data-subtab]').forEach((b) => b.classList.toggle('active', b.dataset.subtab === subName));
    document.querySelectorAll('.subtab-panel').forEach((p) => p.classList.toggle('active', p.id === 'subtab-' + subName));
  }

  function switchFittingSubtab(subName) {
    state.activeFittingSubtab = subName;
    saveState();
    document.querySelectorAll('[data-fit-subtab]').forEach((b) => b.classList.toggle('active', b.dataset.fitSubtab === subName));
    document.querySelectorAll('.fit-subtab-panel').forEach((p) => p.classList.toggle('active', p.id === 'fit-subtab-' + subName));
  }

  function switchGuideSubtab(subName) {
    state.activeGuideSubtab = subName;
    saveState();
    document.querySelectorAll('[data-guide-subtab]').forEach((b) => b.classList.toggle('active', b.dataset.guideSubtab === subName));
    document.querySelectorAll('.guide-subtab-panel').forEach((p) => p.classList.toggle('active', p.id === 'guide-subtab-' + subName));
  }

  function switchTimerSubtab(subName) {
    state.activeTimerSubtab = subName;
    saveState();
    document.querySelectorAll('[data-timer-subtab]').forEach((b) => b.classList.toggle('active', b.dataset.timerSubtab === subName));
    document.querySelectorAll('.timer-subtab-panel').forEach((p) => p.classList.toggle('active', p.id === 'timer-subtab-' + subName));
  }

  function switchGoalSubtab(subName) {
    state.activeGoalSubtab = subName === 'time' ? 'time' : 'tree';
    saveState();
    document.querySelectorAll('[data-goal-subtab]').forEach((b) => b.classList.toggle('active', b.dataset.goalSubtab === state.activeGoalSubtab));
    document.querySelectorAll('.goal-subtab-panel').forEach((p) => p.classList.toggle('active', p.id === 'goal-subtab-' + state.activeGoalSubtab));
  }

  function switchColonySubtab(subName) {
    state.activeColonySubtab = subName === 'layout' ? 'layout' : 'calc';
    saveState();
    document.querySelectorAll('[data-col-subtab]').forEach((b) => b.classList.toggle('active', b.dataset.colSubtab === state.activeColonySubtab));
    document.querySelectorAll('.col-subtab-panel').forEach((p) => p.classList.toggle('active', p.id === 'col-subtab-' + state.activeColonySubtab));
  }

  function applyLoadoutToBestPaths(shipId, fitting) {
    const cfg = Calc.extractShipConfigFromFitting(shipId, fitting);
    state.shipId = cfg.shipId;
    state.cargoCapacity = cfg.cargoCapacity;
    state.laserCount = cfg.laserCount;
    state.laserTier = cfg.laserTier;
    state.hasSmelter = cfg.hasSmelter;
    state.hasScrapCutter = cfg.hasScrapCutter;
    state.hasSolar = cfg.hasSolar;
    saveState();
    syncInputsFromState();
    renderAll();
    switchTab('paths');
  }

  function syncAndRenderAll() {
    syncInputsFromState();
    renderAll();
  }

  function openGoalItem(itemId, qty) {
    state.goalBatchTargets = null;
    state.goalItemId = itemId;
    state.goalQty = Math.max(1, Number(qty || 1));
    const sel = document.getElementById('goal-item-select');
    const qtyInp = document.getElementById('goal-qty');
    if (sel) sel.value = state.goalItemId;
    if (qtyInp) qtyInp.value = String(state.goalQty);
    saveState();
    Extra.renderGoalCalculator(getCtx());
    switchTab('goal');
    switchGoalSubtab('tree');
  }

  function openGoalBatch(targets) {
    state.goalBatchTargets = (targets || []).filter((t) => t && t.itemId && t.qty > 0);
    if (state.goalBatchTargets.length > 0) {
      state.goalItemId = state.goalBatchTargets[0].itemId;
      state.goalQty = state.goalBatchTargets[0].qty;
    }
    saveState();
    Extra.renderGoalCalculator(getCtx());
    switchTab('goal');
    switchGoalSubtab('tree');
  }

  function loadFittingPreset(presetId) {
    const p = Calc.getFittingPresets().find((x) => x.id === presetId);
    if (!p) return;
    state.fitShipId = p.shipId;
    state.fitting = JSON.parse(JSON.stringify(p.fitting));
    const shipSel = document.getElementById('fit-ship');
    if (shipSel) shipSel.value = state.fitShipId;
    saveState();
    Extra.renderFitting(getCtx());
    switchTab('fitting');
    switchFittingSubtab('config');
  }

  function openShipInFitting(shipId) {
    state.fitShipId = shipId;
    Extra.applyDefaultFittingToState(shipId, state);
    const shipSel = document.getElementById('fit-ship');
    if (shipSel) shipSel.value = shipId;
    saveState();
    Extra.renderFitting(getCtx());
    switchTab('fitting');
    switchFittingSubtab('config');
  }

  function openMarketItem(itemId) {
    state.mktItemId = itemId;
    const mktSel = document.getElementById('mkt-item-select');
    if (mktSel) mktSel.value = itemId;
    saveState();
    MarketUI.renderMarketSuite(getCtx());
    switchTab('market');
    switchMarketSubtab('exchange');
  }

  function openRecipeSearch(query) {
    state.recipeSearch = query || '';
    state.recipeOnlyProfit = false;
    const sInp = document.getElementById('rec-search');
    const profCb = document.getElementById('rec-only-profit');
    if (sInp) sInp.value = state.recipeSearch;
    if (profCb) profCb.checked = false;
    saveState();
    MarketUI.renderMarketSuite(getCtx());
    switchTab('market');
    switchMarketSubtab('recipes');
  }

  function openCombatSite(siteId) {
    state.combatSiteId = siteId;
    const sel = document.getElementById('combat-site-select');
    if (sel) sel.value = siteId;
    saveState();
    Extra.renderCombat(getCtx());
    switchTab('combat');
  }

  function getCtx() {
    return {
      state,
      isNativeOverlay,
      saveState,
      renderAll,
      syncAndRenderAll,
      switchTab,
      switchMarketSubtab,
      switchFittingSubtab,
      switchGuideSubtab,
      switchTimerSubtab,
      switchGoalSubtab,
      switchColonySubtab,
      applyLoadoutToBestPaths,
      openGoalItem,
      openGoalBatch,
      loadFittingPreset,
      openShipInFitting,
      openMarketItem,
      openRecipeSearch,
      openCombatSite,
      fmtCr,
      fmtDur,
      fmtMass: fmtMassKg,
      esc,
      getShipImageSrc
    };
  }

  let isFontPopoverOpen = false;
  let isThemePopoverOpen = false;

  const APP_THEMES = {
    amber: 'Standard - Gelb',
    verse: 'Verse - Lila',
    mechanic: 'Mechanic - Blau',
    medic: 'Medic - Rot'
  };

  function applyAppTheme(themeId) {
    const id = APP_THEMES[themeId] ? themeId : 'amber';
    state.appTheme = id;
    if (document.body) {
      if (id === 'amber') document.body.removeAttribute('data-theme');
      else document.body.setAttribute('data-theme', id);
    }
    const lbl = document.getElementById('lbl-app-theme');
    if (lbl) lbl.textContent = APP_THEMES[id];
    document.querySelectorAll('[data-theme-choice]').forEach((b) => {
      b.classList.toggle('active', b.dataset.themeChoice === id);
    });
    const btn = document.getElementById('btn-theme-picker');
    if (btn) {
      btn.title = `App-Theme: ${APP_THEMES[id]}`;
      btn.classList.toggle('active', isThemePopoverOpen || id !== 'amber');
    }
  }

  function setThemePopoverOpen(open) {
    const pop = document.getElementById('theme-picker-popover');
    const btn = document.getElementById('btn-theme-picker');
    isThemePopoverOpen = Boolean(open);
    if (pop) pop.hidden = !isThemePopoverOpen;
    if (btn) {
      btn.setAttribute('aria-expanded', isThemePopoverOpen ? 'true' : 'false');
      btn.classList.toggle('active', isThemePopoverOpen || (state.appTheme && state.appTheme !== 'amber'));
    }
  }

  function applyFontScale(rawPct) {
    const num = Number(rawPct);
    const pct = Math.max(80, Math.min(140, Math.round(Number.isFinite(num) ? num : 100)));
    state.fontScalePct = pct;
    const scale = pct / 100;
    document.documentElement.style.setProperty('--font-scale', scale.toFixed(3));
    document.documentElement.style.setProperty('--header-grad-scale', Math.max(1, scale).toFixed(3));

    const lbl = document.getElementById('lbl-font-scale');
    const slider = document.getElementById('cfg-font-scale');
    const btn = document.getElementById('btn-font-size');
    if (lbl) lbl.textContent = pct + ' %';
    if (slider) slider.value = String(pct);
    document.querySelectorAll('[data-font-preset]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.fontPreset) === pct);
    });
    if (btn) {
      btn.title = `Schriftgröße anpassen (${pct} %)`;
      btn.classList.toggle('active', isFontPopoverOpen || pct !== 100);
    }
  }

  function setFontPopoverOpen(open) {
    const pop = document.getElementById('font-size-popover');
    const btn = document.getElementById('btn-font-size');
    isFontPopoverOpen = Boolean(open);
    if (pop) pop.hidden = !isFontPopoverOpen;
    if (btn) {
      btn.setAttribute('aria-expanded', isFontPopoverOpen ? 'true' : 'false');
      btn.classList.toggle('active', isFontPopoverOpen || (state.fontScalePct != null && Number(state.fontScalePct) !== 100));
    }
  }

  function applyOverlayOpacity(rawPct, fromHost) {
    const num = Number(rawPct);
    const pct = Math.max(40, Math.min(100, Math.round(Number.isFinite(num) ? num : 100)));
    state.overlayOpacityPct = pct;
    if (fromHost) {
      saveState();
    }

    const slider = document.getElementById('cfg-overlay-opacity');
    const lbl = document.getElementById('lbl-overlay-opacity');
    const summaryEl = document.getElementById('summary-opacity');
    if (slider) slider.value = String(pct);
    if (lbl) lbl.textContent = pct + ' %';
    if (summaryEl) {
      if (isNativeOverlay && pct < 100) {
        summaryEl.textContent = `· Deckkraft: ${pct} %`;
        summaryEl.hidden = false;
      } else {
        summaryEl.textContent = '';
        summaryEl.hidden = true;
      }
    }

    if (isNativeOverlay) {
      if (overlayToken) {
        document.title = `SPACE GAME Credit Companion [OV:${overlayToken}:OP:${pct}]`;
      }
      if (!fromHost) {
        try {
          if (window.chrome && window.chrome.webview && typeof window.chrome.webview.postMessage === 'function') {
            window.chrome.webview.postMessage({ type: 'setOpacity', pct });
          }
        } catch {}
      }
    }
  }

  let ocrPreviewRows = [];

  function openHangarOcrModal() {
    const modal = document.getElementById('hangar-ocr-modal');
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeHangarOcrModal() {
    const modal = document.getElementById('hangar-ocr-modal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  function setOcrControlsBusy(busy) {
    const b1 = document.getElementById('btn-ocr-clipboard');
    const b2 = document.getElementById('btn-ocr-file');
    if (b1) b1.disabled = busy;
    if (b2) b2.disabled = busy;
  }

  function renderHangarOcrPreview(parsed, rawText) {
    const previewEl = document.getElementById('hangar-ocr-preview');
    const actionsEl = document.getElementById('hangar-ocr-actions');
    if (!previewEl || !actionsEl) return;

    ocrPreviewRows = (parsed && parsed.matched ? parsed.matched : []).map((r) => ({
      ...r,
      checked: r.confidence !== 'uncertain' && !r.warnHigh
    }));

    if (ocrPreviewRows.length === 0) {
      previewEl.hidden = false;
      actionsEl.hidden = true;
      const rawSnippet = rawText ? `<details style="margin-top:6px;"><summary class="muted">Erkannter Rohtext anzeigen</summary><pre class="muted" style="white-space:pre-wrap;margin-top:4px;">${esc(rawText)}</pre></details>` : '';
      previewEl.innerHTML = `<div class="muted">Keine bekannten Items aus der Datenbank erkannt. Tipp: Möglichst nur die Item-Liste (Name + Menge) mit <strong>Win + Shift + S</strong> ausschneiden.</div>${rawSnippet}`;
      return;
    }

    const rowsHtml = ocrPreviewRows.map((r, idx) => {
      const isWarn = r.confidence !== 'exact' || r.qtyMissing || r.warnHigh;
      const badgeText = r.warnHigh
        ? '⚠ Hohe Menge prüfen'
        : (r.qtyMissing ? '⚠ Menge prüfen' : (r.confidence === 'exact' ? '✓ Sicher' : '⚠ Unsicher / Prüfen'));
      const badgeCls = isWarn ? 'warn' : 'green';
      return `
        <div class="hangar-ocr-row${isWarn ? ' uncertain' : ''}">
          <input type="checkbox" data-ocr-chk="${idx}" ${r.checked ? 'checked' : ''} aria-label="${esc(r.name)} übernehmen" />
          <div style="flex:1; min-width:150px;">
            <div><strong>${esc(r.name)}</strong> <span class="badge ${badgeCls}">${esc(badgeText)}</span></div>
            <div class="muted" style="font-size:calc(11px * var(--font-scale, 1));">OCR: ${esc((r.rawLines || []).join(' | '))}</div>
          </div>
          <input type="number" min="1" max="1000000" value="${r.qty}" data-ocr-qty="${idx}" aria-label="Menge für ${esc(r.name)}" />
        </div>
      `;
    }).join('');

    const unmatched = (parsed && parsed.unmatchedLines) || [];
    const unmatchedHtml = unmatched.length > 0
      ? `<details style="margin-top:6px;"><summary class="muted">Nicht zugeordnete Zeilen (${unmatched.length})</summary><pre class="muted" style="white-space:pre-wrap;margin-top:4px;">${esc(unmatched.join('\n'))}</pre></details>`
      : '';

    previewEl.hidden = false;
    actionsEl.hidden = false;
    previewEl.innerHTML = rowsHtml + unmatchedHtml;

    previewEl.querySelectorAll('[data-ocr-chk]').forEach((cb) => {
      cb.addEventListener('change', (e) => {
        const i = Number(e.target.dataset.ocrChk);
        if (ocrPreviewRows[i]) ocrPreviewRows[i].checked = e.target.checked;
      });
    });

    previewEl.querySelectorAll('[data-ocr-qty]').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        const i = Number(e.target.dataset.ocrQty);
        if (ocrPreviewRows[i]) {
          ocrPreviewRows[i].qty = Math.max(1, Math.min(1000000, Math.floor(Number(e.target.value) || 1)));
        }
      });
    });
  }

  function handleHangarOcrResult(msg) {
    setOcrControlsBusy(false);
    const statusEl = document.getElementById('hangar-ocr-status');
    const previewEl = document.getElementById('hangar-ocr-preview');
    const actionsEl = document.getElementById('hangar-ocr-actions');

    if (!msg || msg.cancelled) {
      if (statusEl) statusEl.textContent = 'Dateiauswahl abgebrochen.';
      return;
    }
    if (!msg.ok) {
      if (statusEl) statusEl.innerHTML = `<span style="color:var(--warn, #f59e0b);">${esc(msg.error || 'OCR fehlgeschlagen.')}</span>`;
      if (previewEl) previewEl.hidden = true;
      if (actionsEl) actionsEl.hidden = true;
      return;
    }

    const parsed = Calc.parseHangarOcrLines(msg.lines || []);
    if (statusEl) {
      statusEl.textContent = `${parsed.matched.length} Item(s) erkannt. Bitte Mengen prüfen und Übernahme wählen.`;
    }
    renderHangarOcrPreview(parsed, msg.rawText || '');
  }

  function initHangarOcrUI() {
    if (!isNativeOverlay || !hasWebViewHost()) return;
    const triggerBtn = document.getElementById('btn-hangar-ocr');
    if (triggerBtn) {
      triggerBtn.hidden = false;
      triggerBtn.addEventListener('click', openHangarOcrModal);
    }

    const closeBtn = document.getElementById('btn-hangar-ocr-close');
    const modal = document.getElementById('hangar-ocr-modal');
    if (closeBtn) closeBtn.addEventListener('click', closeHangarOcrModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeHangarOcrModal();
      });
    }

    const requestScan = (source) => {
      const statusEl = document.getElementById('hangar-ocr-status');
      if (statusEl) statusEl.textContent = 'Windows-OCR liest Screenshot...';
      setOcrControlsBusy(true);
      try {
        window.chrome.webview.postMessage({ type: 'hangarOcr', source });
      } catch {
        setOcrControlsBusy(false);
      }
    };

    const btnClip = document.getElementById('btn-ocr-clipboard');
    const btnFile = document.getElementById('btn-ocr-file');
    if (btnClip) btnClip.addEventListener('click', () => requestScan('clipboard'));
    if (btnFile) btnFile.addEventListener('click', () => requestScan('file'));

    const applyRows = (replaceMode) => {
      const chosen = ocrPreviewRows.filter((r) => r.checked && r.qty > 0);
      if (chosen.length === 0) return;
      if (replaceMode) state.inventory = {};
      for (const r of chosen) {
        state.inventory[r.itemId] = (state.inventory[r.itemId] || 0) + r.qty;
      }
      saveState();
      renderAll();
      closeHangarOcrModal();
    };

    const btnAdd = document.getElementById('btn-ocr-apply-add');
    const btnRep = document.getElementById('btn-ocr-apply-replace');
    if (btnAdd) btnAdd.addEventListener('click', () => applyRows(false));
    if (btnRep) btnRep.addEventListener('click', () => applyRows(true));
  }

  function initLayoutMode() {
    const params = new URLSearchParams(window.location.search);
    const ovToken = params.get('ovtoken');
    const host = window.location.hostname || '';
    const isEmbeddedApp = host === 'appassets.example' || host === 'app.spacegame.local';
    isNativeOverlay = params.get('overlay') === '1' || isEmbeddedApp;
    if (params.get('overlay') === '1' && ovToken && /^[a-zA-Z0-9_-]{4,24}$/.test(ovToken)) {
      overlayToken = ovToken;
      document.title = `SPACE GAME Credit Companion [OV:${overlayToken}]`;
    }
    if (params.get('overlay') === '1') {
      document.body.classList.add('overlay-mode');
    }
    const toggleBtn = document.getElementById('btn-layout-toggle');
    const syncLabel = () => {
      const isOverlay = document.body.classList.contains('overlay-mode');
      const label = isOverlay
        ? 'Zum breiten Dashboard wechseln'
        : 'Kompakt-Ansicht (Overlay-Layout) umschalten — globale Hotkeys Alt+F8/F9/F10 nur im Download-Overlay';
      toggleBtn.classList.toggle('active', isOverlay);
      toggleBtn.title = label;
      toggleBtn.setAttribute('aria-label', label);
    };
    syncLabel();
    toggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('overlay-mode');
      syncLabel();
    });

    const miniHudBtn = document.getElementById('btn-mini-hud');
    const miniHudExit = document.getElementById('btn-mini-hud-exit');
    const applyMiniHud = (on) => {
      state.miniHudMode = Boolean(on);
      document.body.classList.toggle('mini-hud', state.miniHudMode);
      if (miniHudBtn) {
        miniHudBtn.classList.toggle('active', state.miniHudMode);
        miniHudBtn.setAttribute('aria-pressed', state.miniHudMode ? 'true' : 'false');
      }
      if (state.miniHudMode) updateMiniHudStrip();
    };
    applyMiniHud(Boolean(state.miniHudMode));
    if (miniHudBtn) {
      miniHudBtn.addEventListener('click', () => {
        applyMiniHud(!state.miniHudMode);
        saveState();
      });
    }
    if (miniHudExit) {
      miniHudExit.addEventListener('click', () => {
        applyMiniHud(false);
        saveState();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'F9' && !e.altKey && !e.ctrlKey && !e.shiftKey) {
        e.preventDefault();
        applyMiniHud(!state.miniHudMode);
        saveState();
      }
    });

    const pinBtn = document.getElementById('btn-pin-topmost');
    if (pinBtn) {
      pinBtn.addEventListener('click', () => {
        if (hasWebViewHost()) {
          try {
            window.chrome.webview.postMessage({ type: 'toggleTopMost' });
          } catch {}
        }
      });
    }

    const opSlider = document.getElementById('cfg-overlay-opacity');
    const opField = document.getElementById('overlay-opacity-field');
    const opHint = document.getElementById('overlay-opacity-hint');
    if (isNativeOverlay) {
      if (opSlider) opSlider.disabled = false;
      if (opField) opField.classList.remove('is-disabled');
      if (opHint) opHint.textContent = '(Alt+F9)';
      if (window.chrome && window.chrome.webview && typeof window.chrome.webview.addEventListener === 'function') {
        window.chrome.webview.addEventListener('message', (ev) => {
          try {
            const msg = typeof ev.data === 'string' ? JSON.parse(ev.data) : ev.data;
            if (!msg || typeof msg !== 'object') return;
            if (msg.type === 'opacityChanged' && msg.pct != null) {
              applyOverlayOpacity(msg.pct, true);
            } else if (msg.type === 'updateCheckResult') {
              applyUpdateCheckResult(msg, Boolean(msg.openModal), false);
            } else if (msg.type === 'hangarOcrResult') {
              handleHangarOcrResult(msg);
            } else if (msg.type === 'hostState' || msg.type === 'topMostChanged') {
              if (msg.topMost !== undefined) {
                overlayTopMost = Boolean(msg.topMost);
              }
              if ('hkF8Ok' in msg) hostHotkeyInfo.f8Ok = Boolean(msg.hkF8Ok);
              if ('hkF9Ok' in msg) hostHotkeyInfo.f9Ok = Boolean(msg.hkF9Ok);
              if ('hkF10Ok' in msg) hostHotkeyInfo.f10Ok = Boolean(msg.hkF10Ok);
              if ('hkF8FallbackOk' in msg) hostHotkeyInfo.f8FallbackOk = Boolean(msg.hkF8FallbackOk);
              if ('hkF9FallbackOk' in msg) hostHotkeyInfo.f9FallbackOk = Boolean(msg.hkF9FallbackOk);
              if ('hkF10FallbackOk' in msg) hostHotkeyInfo.f10FallbackOk = Boolean(msg.hkF10FallbackOk);
              updateTopMostUI();
            }
          } catch {}
        });
      }
      applyOverlayOpacity(state.overlayOpacityPct != null ? state.overlayOpacityPct : 100);
      updateTopMostUI();
      if (hasWebViewHost()) {
        initHangarOcrUI();
        try {
          window.chrome.webview.postMessage({ type: 'getHostState' });
        } catch {}
      }
    } else {
      if (opSlider) opSlider.disabled = true;
      if (opField) opField.classList.add('is-disabled');
      if (opHint) {
        opHint.innerHTML = '(nur in der <button type="button" id="btn-opacity-overlay-help" class="footer-link-btn">Overlay-App (.exe)</button>)';
        const opHelpBtn = document.getElementById('btn-opacity-overlay-help');
        if (opHelpBtn) {
          opHelpBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            switchTab('guide');
            switchGuideSubtab('apphelp');
          });
        }
      }
      applyOverlayOpacity(100);
    }

    const footerHints = document.getElementById('footer-mode-hints');
    if (footerHints) {
      if (isNativeOverlay) {
        updateTopMostUI();
      } else {
        footerHints.innerHTML = 'WebApp-Modus: <code>Strg+K</code> Suche · <code>Alt+F8</code> in der <button type="button" id="btn-footer-overlay-help" class="footer-link-btn">Windows-Overlay-App (.exe) →</button>';
        const helpBtn = document.getElementById('btn-footer-overlay-help');
        if (helpBtn) {
          helpBtn.addEventListener('click', () => {
            switchTab('guide');
            switchGuideSubtab('apphelp');
          });
        }
      }
    }
  }

  const TRADEABLE_ITEMS = Object.values(DATA.items || {})
    .filter((it) => it.id !== 'credits' && it.id !== 'energy' && !(it.group || '').startsWith('Schiffe'))
    .sort((a, b) => a.name.localeCompare(b.name, 'de'));

  const CRAFTABLE_INPUT_IDS = new Set();
  (DATA.recipes || []).forEach((r) => {
    Object.keys(r.inputs || {}).forEach((id) => CRAFTABLE_INPUT_IDS.add(id));
  });

  function matchesOptimizerCategory(item, cat) {
    if (!cat || cat === 'all') return true;
    const g = item.group || '';
    if (cat === 'mining') {
      return g === 'Rohstoffe/Erze' || g === 'Rohstoffe/Schrott' || g === 'Loot/Splitter' || g === 'Loot/Bergungsgut';
    }
    if (cat === 'materials') {
      return g === 'Materialien' || g.startsWith('Treibstoff und Verbrauch');
    }
    if (cat === 'crafting') {
      return g === 'Bauteile' || g === 'Baugruppen';
    }
    if (cat === 'colony_trade') {
      return (g.startsWith('Kolonie/') && g !== 'Kolonie/Gebäude' && g !== 'Kolonie/Gangnetz') || g.startsWith('Handelswaren/');
    }
    if (cat === 'modules_bp') {
      return g.startsWith('Module/') || g === 'Kolonie/Gebäude' || g === 'Kolonie/Gangnetz' || g === 'Container' || g === 'Loot/Baupläne';
    }
    return true;
  }

  function getUnitSellPreview(itemId) {
    const effRatio = (state.itemStockRatios && state.itemStockRatios[itemId] != null)
      ? state.itemStockRatios[itemId]
      : state.stockRatio;
    return (Calc.simulateMarketSell(itemId, 1, state.systemId, effRatio).startUnitPrice) || 0;
  }

  function refreshOptimizerItemSelect() {
    const sel = document.getElementById('opt-add-select');
    if (!sel) return;

    const prevSelected = sel.value;
    const q = String(state.optSearchQuery || '').trim().toLowerCase();
    const cat = state.optSearchCat || 'all';
    const sortBy = state.optSearchSort || 'name';
    const onlyCraftable = Boolean(state.optOnlyCraftable);
    const hideZeroVol = Boolean(state.optHideZeroVol);

    const filtered = TRADEABLE_ITEMS.filter((it) => {
      if (cat !== 'all' && !matchesOptimizerCategory(it, cat)) return false;
      if (onlyCraftable && !CRAFTABLE_INPUT_IDS.has(it.id)) return false;
      if (hideZeroVol && !(Number(it.volume) > 0)) return false;
      if (q) {
        const hay = Calc.getBilingualSearchText(it.id);
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const priceMap = new Map();
    filtered.forEach((it) => {
      priceMap.set(it.id, getUnitSellPreview(it.id));
    });

    filtered.sort((a, b) => {
      if (sortBy === 'price_desc') {
        const diff = (priceMap.get(b.id) || 0) - (priceMap.get(a.id) || 0);
        if (Math.abs(diff) > 0.01) return diff;
      } else if (sortBy === 'vol_desc') {
        const diff = (b.volume || 0) - (a.volume || 0);
        if (diff !== 0) return diff;
      } else if (q) {
        const aEn = Calc.getEnglishItemName(a.id).toLowerCase();
        const bEn = Calc.getEnglishItemName(b.id).toLowerCase();
        const aPre = (a.name.toLowerCase().startsWith(q) || aEn.startsWith(q)) ? 0 : 1;
        const bPre = (b.name.toLowerCase().startsWith(q) || bEn.startsWith(q)) ? 0 : 1;
        if (aPre !== bPre) return aPre - bPre;
      }
      return a.name.localeCompare(b.name, 'de');
    });

    if (filtered.length === 0) {
      sel.innerHTML = '<option value="">Keine passenden Items gefunden</option>';
      sel.value = '';
    } else {
      sel.innerHTML = filtered.map((it) => {
        const price = priceMap.get(it.id) || 0;
        const priceTxt = price > 0 ? ` · ~${Math.round(price).toLocaleString('de-DE')} Cr` : '';
        const enName = Calc.getEnglishItemName(it.id);
        const enHint = (q && enName && enName.toLowerCase().includes(q) && !it.name.toLowerCase().includes(q))
          ? ` [${enName}]`
          : '';
        return `<option value="${esc(it.id)}">${esc(it.name)}${esc(enHint)} (${it.volume} m³${priceTxt})</option>`;
      }).join('');
      if (prevSelected && filtered.some((it) => it.id === prevSelected)) {
        sel.value = prevSelected;
      } else if (!prevSelected && filtered.some((it) => it.id === 'mat_silicon')) {
        sel.value = 'mat_silicon';
      } else {
        sel.value = filtered[0].id;
      }
    }

    const addBtn = document.getElementById('btn-opt-add');
    if (addBtn) addBtn.disabled = filtered.length === 0;

    const countEl = document.getElementById('opt-search-count');
    if (countEl) countEl.textContent = `${filtered.length} / ${TRADEABLE_ITEMS.length} Items`;

    const isFiltered = Boolean(q || cat !== 'all' || sortBy !== 'name' || onlyCraftable || hideZeroVol);
    const resetBtn = document.getElementById('btn-opt-search-reset');
    if (resetBtn) resetBtn.hidden = !isFiltered;

    const hitsEl = document.getElementById('opt-search-hits');
    if (hitsEl) {
      if (q && filtered.length > 0) {
        hitsEl.innerHTML = filtered.slice(0, 8).map((it) => {
          const enName = Calc.getEnglishItemName(it.id);
          const enHint = (enName && enName.toLowerCase().includes(q) && !it.name.toLowerCase().includes(q)) ? ` [${enName}]` : '';
          return `<button type="button" class="item-chip" data-opt-hit-id="${esc(it.id)}" title="${esc(it.name)} mit der gewählten Menge hinzufügen">+ ${esc(it.name)}${esc(enHint)} (${it.volume} m³)</button>`;
        }).join('');
        hitsEl.hidden = false;
      } else {
        hitsEl.innerHTML = '';
        hitsEl.hidden = true;
      }
    }
  }

  function populateSelectors() {
    document.getElementById('meta-version').textContent = DATA.meta.gameVersion;
    document.getElementById('footer-version').textContent = DATA.meta.gameVersion;
    const dv = document.getElementById('drawer-version');
    if (dv) dv.textContent = DATA.meta.gameVersion;

    const sysSel = document.getElementById('cfg-system');
    sysSel.innerHTML = Object.values(DATA.systems).map((s, idx) => {
      const label = `S${idx + 1}: ${s.name}${s.pvp ? ' [PvP]' : ''}`;
      return `<option value="${esc(s.id)}">${esc(label)}</option>`;
    }).join('');
    sysSel.value = state.systemId;

    const shipSel = document.getElementById('cfg-ship');
    shipSel.innerHTML = DATA.ships.map((s) => {
      return `<option value="${esc(s.id)}">${esc(s.name)} (${s.cargoCapacity} m³)</option>`;
    }).join('');
    shipSel.value = state.shipId;

    const quickChips = [
      'ore_silicate', 'ore_iron_nickel', 'ore_carbonaceous', 'ore_comet_ice', 'ore_helium3_ice',
      'scrap_raw', 'scrap_large', 'alien_shards',
      'mat_iron', 'mat_nickel', 'mat_silicon', 'mat_aluminium', 'mat_carbon', 'mat_oxygen', 'mat_sulfur', 'mat_slag', 'mat_water'
    ];
    const chipsWrap = document.getElementById('quick-item-chips');
    chipsWrap.innerHTML = quickChips
      .filter((id) => DATA.items[id])
      .map((id) => `<button class="item-chip" data-add-id="${esc(id)}">+ ${esc(DATA.items[id].name)}</button>`)
      .join('');

    chipsWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-add-id]');
      if (!btn) return;
      const id = btn.dataset.addId;
      const step = id.startsWith('ore_') || id === 'scrap_raw' ? 20 : 10;
      state.inventory[id] = (state.inventory[id] || 0) + step;
      saveState();
      renderOptimizer();
    });

    refreshOptimizerItemSelect();

    const mktSel = document.getElementById('mkt-item-select');
    const itemOpts = TRADEABLE_ITEMS.map((it) => `<option value="${esc(it.id)}">${esc(it.name)} (${it.volume} m³)</option>`).join('');
    mktSel.innerHTML = itemOpts;
    mktSel.value = state.mktItemId;

    const logItemSel = document.getElementById('log-item-select');
    if (logItemSel) {
      logItemSel.innerHTML = itemOpts;
      logItemSel.value = state.logItemId || 'ore_silicate';
    }
    const logShipSel = document.getElementById('log-ship');
    if (logShipSel) {
      logShipSel.innerHTML = DATA.ships.map((s) => `<option value="${esc(s.id)}">${esc(s.name)} (${s.cargoCapacity} m³ Basis)</option>`).join('');
      logShipSel.value = state.logShipId || 'hull_allrounder';
    }
    const sysOptsHtml = Object.values(DATA.systems).map((s, idx) => `<option value="${esc(s.id)}">S${idx + 1}: ${esc(s.name)}${s.pvp ? ' [PvP]' : ''}</option>`).join('');
    const logFromSel = document.getElementById('log-from-sys');
    if (logFromSel) {
      logFromSel.innerHTML = sysOptsHtml;
      logFromSel.value = state.logFromSystemId || state.systemId;
    }
    const logToSel = document.getElementById('log-to-sys');
    if (logToSel) {
      logToSel.innerHTML = sysOptsHtml;
      logToSel.value = state.logToSystemId || state.systemId;
    }
  }

  function syncLaserCountOptions(ship) {
    const sel = document.getElementById('cfg-laser-count');
    if (!sel) return;
    const maxHigh = (ship && ship.slots && Array.isArray(ship.slots.high)) ? ship.slots.high.length : 4;
    if (maxHigh === 0) {
      sel.innerHTML = '<option value="0">0× Laser (keine High-Slots)</option>';
      sel.disabled = true;
      state.laserCount = 0;
      sel.value = '0';
      return;
    }
    const opts = [];
    for (let i = 1; i <= maxHigh; i++) {
      opts.push(`<option value="${i}">${i}× Laser</option>`);
    }
    sel.innerHTML = opts.join('');
    sel.disabled = false;
    state.laserCount = Math.max(1, Math.min(maxHigh, Number(state.laserCount || 1)));
    sel.value = String(state.laserCount);
  }

  function syncInputsFromState() {
    const ship = DATA.ships.find((s) => s.id === state.shipId);
    document.getElementById('cfg-system').value = state.systemId;
    document.getElementById('cfg-credits').value = state.credits;
    document.getElementById('cfg-stock-ratio').value = Math.round(state.stockRatio * 100);
    document.getElementById('lbl-stock-ratio').textContent = Math.round(state.stockRatio * 100) + ' %';
    document.getElementById('cfg-ship').value = state.shipId;
    document.getElementById('cfg-cargo').value = state.cargoCapacity;
    document.getElementById('cfg-cargo-reserve').value = state.cargoReserve;
    syncLaserCountOptions(ship);
    document.getElementById('cfg-laser-tier').value = String(state.laserTier);
    document.getElementById('cfg-lens').value = state.lensType;
    document.getElementById('cfg-smelter').checked = state.hasSmelter;
    document.getElementById('cfg-cutter').checked = state.hasScrapCutter;
    document.getElementById('cfg-solar').checked = state.hasSolar;
    document.getElementById('opt-use-refinery').checked = state.useRefinery;
    document.getElementById('opt-smelt').checked = state.includeSmelting;
    document.getElementById('opt-credit-recipes').checked = state.allowCreditFeeRecipes;
    document.getElementById('rec-search').value = state.recipeSearch;
    document.getElementById('rec-facility').value = state.recipeFacility;
    document.getElementById('rec-sort').value = state.recipeSortBy || 'crPerHour';
    document.getElementById('rec-val-mode').value = state.recipeValMode || 'buy';
    const recSellEl = document.getElementById('rec-sell-mode');
    if (recSellEl) recSellEl.value = state.recipeSellModel || 'best';
    const recTierEl = document.getElementById('rec-tier');
    if (recTierEl) recTierEl.value = state.recipeTier || 'all';
    document.getElementById('rec-allow-s2').checked = state.recipeAllowS2 !== false;
    document.getElementById('rec-only-profit').checked = state.recipeOnlyProfit;
    const recStockEl = document.getElementById('rec-only-stock');
    if (recStockEl) recStockEl.checked = Boolean(state.recipeOnlyStock);
    const recMineEl = document.getElementById('rec-inc-mining');
    if (recMineEl) recMineEl.checked = Boolean(state.recipeIncludeMining);
    const recParEl = document.getElementById('rec-parallel-sell');
    if (recParEl) recParEl.checked = state.recipeParallelSell !== false;
    document.getElementById('routes-no-pvp').checked = state.noPvpRoutes;
    document.getElementById('mkt-item-qty').value = state.mktQty;
    document.getElementById('mkt-stack-size').value = state.mktStackSize || 20;
    document.getElementById('mkt-reset-sec').value = String(state.mktResetSec || 30);
    document.getElementById('mkt-recovery-pct').value = String(state.mktRecoveryPct != null ? state.mktRecoveryPct : 100);

    const logItemEl = document.getElementById('log-item-select');
    if (logItemEl) logItemEl.value = state.logItemId || 'ore_silicate';
    const logQtyEl = document.getElementById('log-qty');
    if (logQtyEl) logQtyEl.value = state.logQty || 500;
    const logShipEl = document.getElementById('log-ship');
    if (logShipEl) logShipEl.value = state.logShipId || 'hull_allrounder';
    const logExpEl = document.getElementById('log-expander');
    if (logExpEl) logExpEl.value = state.logExpanderPreset || 'none';
    const logCustEl = document.getElementById('log-custom-cargo');
    if (logCustEl) logCustEl.value = state.logCustomCargoM3 || 0;
    const logFromEl = document.getElementById('log-from-sys');
    if (logFromEl) logFromEl.value = state.logFromSystemId || state.systemId;
    const logToEl = document.getElementById('log-to-sys');
    if (logToEl) logToEl.value = state.logToSystemId || state.systemId;
    const logWarpEl = document.getElementById('log-warp-au');
    if (logWarpEl) logWarpEl.value = state.logWarpDistAu != null ? state.logWarpDistAu : 2.5;
    const logHandEl = document.getElementById('log-handling-sec');
    if (logHandEl) logHandEl.value = state.logHandlingSec != null ? state.logHandlingSec : 60;
    const logDriveEl = document.getElementById('log-drive');
    if (logDriveEl) logDriveEl.value = state.logDriveId || 'auto';
    const logMineEl = document.getElementById('log-inc-mining');
    if (logMineEl) logMineEl.checked = state.logIncludeMining !== false;

    const optSearchEl = document.getElementById('opt-item-search');
    if (optSearchEl) optSearchEl.value = state.optSearchQuery || '';
    const optCatEl = document.getElementById('opt-item-cat');
    if (optCatEl) optCatEl.value = state.optSearchCat || 'all';
    const optSortEl = document.getElementById('opt-item-sort');
    if (optSortEl) optSortEl.value = state.optSearchSort || 'name';
    const optCraftEl = document.getElementById('opt-only-craftable');
    if (optCraftEl) optCraftEl.checked = Boolean(state.optOnlyCraftable);
    const optZeroEl = document.getElementById('opt-hide-zerovol');
    if (optZeroEl) optZeroEl.checked = Boolean(state.optHideZeroVol);
    refreshOptimizerItemSelect();

    document.getElementById('ship-role-badge').textContent = ship ? `${ship.role.toUpperCase()} · ${ship.cpu} CPU` : '';
    updateParamSummary();
  }

  function renderPaths() {
    const sys = DATA.systems[state.systemId];
    document.getElementById('lbl-sys-name').textContent = sys ? sys.name : state.systemId;

    const netCargo = Math.max(10, Number(state.cargoCapacity || 160) - Number(state.cargoReserve || 0));
    const lblNet = document.getElementById('lbl-net-cargo');
    if (lblNet) lblNet.textContent = `Frei für Erz: ${netCargo} m³`;

    const ship = DATA.ships.find((s) => s.id === state.shipId) || DATA.ships[0];
    const maxHighSlots = (ship && ship.slots && Array.isArray(ship.slots.high)) ? ship.slots.high.length : 4;
    const pathsBannerEl = document.getElementById('paths-ship-banner');
    if (pathsBannerEl && ship) {
      const sl = ship.slots || {};
      const hml = `${(sl.high || []).length}/${(sl.mid || []).length}/${(sl.low || []).length} (${sl.harness || 'S'})`;
      const imgSrc = getShipImageSrc(ship.id);
      pathsBannerEl.innerHTML = `
        <div class="ship-banner">
          ${imgSrc ? `<img class="ship-portrait" src="${esc(imgSrc)}" alt="${esc(ship.name)}" loading="lazy" />` : ''}
          <div class="ship-banner-body">
            <div class="ship-banner-title">
              <span>${esc(ship.name)}</span>
              <span class="tag">${esc(ship.role.toUpperCase())}</span>
              ${ship.miningYieldBonus ? `<span class="tag good">+${Math.round(ship.miningYieldBonus * 100)} % Ertrag</span>` : ''}
            </div>
            <div class="ship-banner-meta">
              Basis-Fracht: <strong>${ship.cargoCapacity.toLocaleString('de-DE')} m³</strong> · Slots H/M/L: <strong>${esc(hml)}</strong> · ${ship.cpu} CPU / ${ship.powergrid} PG · Tank: ${ship.fuelCapacity || 0} E
            </div>
          </div>
        </div>`;
    }
    const fitEl = document.getElementById('cargo-fit-overview');
    if (maxHighSlots === 0) {
      if (fitEl) {
        fitEl.innerHTML = `
          <div class="cargo-warn-box">
            <strong>Reiner Frachter (0 High-Slots):</strong> Die ${esc(ship.name)} kann keine Bergbaulaser oder Schrottschneider tragen — ideal für Inter-System-Handel unter <em>Markt &amp; Routen</em> oder Rohschrott einsaugen.
          </div>`;
      }
    } else {
      const effectiveLasers = Math.max(1, Math.min(maxHighSlots, Number(state.laserCount || 1)));
      const lensItem = DATA.items[state.lensType] || DATA.items.part_focus_lens;
      const yieldPerCycle = (Number(state.laserTier) === 2 ? 25 : 15) * effectiveLasers * (1 + (ship.miningYieldBonus || 0)) * (lensItem.lensYield || 1.0);
      const fitOverview = Calc.getCargoFitOverview(netCargo, yieldPerCycle);
      if (fitEl) {
        fitEl.innerHTML = fitOverview.map((f) => {
          const cls = (f.hasBatchTrap || f.hasCycleWaste) ? 'trap' : 'clean';
          const statusText = f.fullBatches === 0
            ? `0 Chargen (fehlen ${f.missingForNextBatch} m³)`
            : `${f.fullBatches}× (${f.oreForFullBatches} m³ · ${f.cyclesForFullBatches} Zyklen)`;
          const noteText = f.hasBatchTrap
            ? `Rest ${f.leftoverM3} m³ · +${f.missingForNextBatch} m³ für nächste`
            : (f.hasCycleWaste ? `Letzter Zyklus nur ${f.lastCycleEfficiencyPct}%` : `Sauber (${f.leftoverM3} m³ Puffer)`);
          return `
            <div class="fit-check-cell ${cls}">
              <div style="display:flex;justify-content:space-between;gap:4px;">
                <strong>${esc(f.label)}</strong>
                <span class="${cls === 'clean' ? 'pos' : 'neg'}">${esc(statusText)}</span>
              </div>
              <div class="muted">${esc(noteText)}</div>
            </div>
          `;
        }).join('');
      }
    }

    const ranked = Calc.rankActivities({
      shipId: state.shipId,
      cargoCapacity: state.cargoCapacity,
      cargoReserve: state.cargoReserve,
      systemId: state.systemId,
      laserCount: state.laserCount,
      laserTier: state.laserTier,
      lensType: state.lensType,
      hasSmelter: state.hasSmelter,
      hasScrapCutter: state.hasScrapCutter,
      hasSolar: state.hasSolar,
      stockRatio: state.stockRatio,
      itemStockRatios: state.itemStockRatios
    });

    const executable = ranked.filter((a) => !a.requiresModule);
    const best = executable[0] || ranked[0];
    const topAvailable = ranked[0];
    const hero = document.getElementById('top-recommendation');

    if (best) {
      let planHtml = '';
      if (best.details) {
        const facSteps = best.details.factorySteps || [];
        const sellItems = best.details.sellItems || [];
        if (facSteps.length > 0) {
          const facDur = best.details.durationsSec && best.details.durationsSec.factory > 0
            ? fmtDur(best.details.durationsSec.factory)
            : '';
          planHtml = `
            <div class="hero-plan">
              <div class="hero-plan-head">
                <span>In der Fabrik herstellen</span>
                <span class="badge green">${facSteps.length} ${facSteps.length === 1 ? 'Rezept' : 'Rezepte'}${facDur ? ' · ' + esc(facDur) : ''}</span>
              </div>
              <div class="hero-plan-list">
                ${facSteps.map((s) => {
                  const outText = Object.entries(s.outputs || {})
                    .map(([id, q]) => `${q}× ${esc(DATA.items[id]?.name || id)}`)
                    .join(', ');
                  return `
                    <div class="hero-plan-row">
                      <span><strong>${s.batches}×</strong> ${esc(s.name)}</span>
                      <span class="hero-plan-out">→ ${outText}</span>
                    </div>`;
                }).join('')}
              </div>
              ${sellItems.length > 0 ? `<div class="hero-plan-sell"><span class="muted">Danach verkaufen:</span> ${sellItems.map((it) => `<strong>${it.qty}×</strong> ${esc(it.name)}`).join(' · ')}</div>` : ''}
            </div>`;
        } else if (sellItems.length > 0) {
          planHtml = `
            <div class="hero-plan">
              <div class="hero-plan-head">
                <span>Verarbeitung &amp; Verkauf</span>
                <span class="badge">Direktverkauf (keine Fabrik nötig)</span>
              </div>
              <div class="hero-plan-list">
                ${sellItems.map((it) => `
                  <div class="hero-plan-row">
                    <span><strong>${it.qty}×</strong> ${esc(it.name)}</span>
                    <span class="pos">${fmtCr(it.credits)}</span>
                  </div>`).join('')}
              </div>
            </div>`;
        }
      }

      let upgradeHint = '';
      if (topAvailable && topAvailable !== best && topAvailable.crPerHour > best.crPerHour) {
        upgradeHint = `<div class="tag warn hero-upgrade-hint">Tipp: Mit <strong>${esc(topAvailable.requiresModule)}</strong> steigt der Ertrag auf <strong>${topAvailable.crPerHour.toLocaleString('de-DE')} Cr/h</strong> (${esc(topAvailable.title)}).</div>`;
      }
      hero.innerHTML = `
        <div>
          <div class="hero-kicker">#1 Empfehlung für dein Setup</div>
          <div class="hero-title">${esc(best.title)}</div>
          <div class="muted">${esc(best.subtitle)}</div>
        </div>
        <div class="hero-kpis">
          <div class="kpi-box">
            <div class="kpi-label">Ertrag / Stunde</div>
            <div class="kpi-val">${best.crPerHour.toLocaleString('de-DE')} Cr/h</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-label">Gewinn / Trip</div>
            <div class="kpi-val ice">${fmtCr(best.crPerTrip)}</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-label">Dauer / Tour</div>
            <div class="kpi-val amber">${best.tripMinutes} Min.</div>
          </div>
        </div>
        ${planHtml}
        <div class="act-advice">${esc(best.advice)}</div>
        ${best.cargoWarning ? `<div class="cargo-warn-box">${esc(best.cargoWarning)}</div>` : ''}
        ${upgradeHint}
      `;
    } else {
      hero.innerHTML = '<div class="muted">Keine Aktivitäten für diese Kombination gefunden.</div>';
    }

    const listEl = document.getElementById('activities-list');
    listEl.innerHTML = ranked.map((a, idx) => `
      <div class="act-card ${idx === 0 ? 'best' : ''}">
        <div class="act-top">
          <div class="act-title">${idx + 1}. ${esc(a.title)}</div>
          <div class="act-rate">${a.crPerHour.toLocaleString('de-DE')} Cr/h</div>
        </div>
        <div class="act-sub">${esc(a.subtitle)} · Dauer: ${a.tripMinutes} Min. · Reise/Linsen: -${fmtCr(a.travelCost)}</div>
        <div class="tag-row">
          ${a.requiresModule ? `<span class="tag warn">Braucht: ${esc(a.requiresModule)}</span>` : ''}
          ${(a.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join('')}
        </div>
        <div class="act-advice">${esc(a.advice)}</div>
        ${a.cargoWarning ? `<div class="cargo-warn-box">${esc(a.cargoWarning)}</div>` : ''}
      </div>
    `).join('');

    const bestRate = best ? best.crPerHour : 50000;
    const roadmap = Calc.getUpgradeRoadmap(state.credits, bestRate, state.shipId);
    document.getElementById('roadmap-list').innerHTML = roadmap.map((m) => {
      const shipImg = getShipImageSrc(m.id);
      return `
        <div class="road-item">
          <div class="road-top">
            <span class="road-title-wrap">${shipImg ? `<img class="ship-thumb sm" src="${esc(shipImg)}" alt="" aria-hidden="true" loading="lazy" />` : ''}<span>${esc(m.name)}</span></span>
            <span class="${m.reached ? 'pos' : ''}">${m.reached ? 'Erreicht!' : `noch ${fmtCr(m.remaining)}`}</span>
          </div>
          <div class="road-bar"><div class="road-fill" style="width:${m.pct}%"></div></div>
          <div class="road-meta">
            <span>${esc(m.desc)}</span>
            <span>Ziel: ${fmtCr(m.cost)}${m.estHours > 0 ? ` (~${m.estHours} h)` : ''}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  function fmtMassKg(kg) {
    const val = Math.round(Number(kg || 0));
    if (val >= 1000) {
      return `${(val / 1000).toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} t`;
    }
    return `${val.toLocaleString('de-DE')} kg`;
  }

  function renderOptimizer() {
    refreshOptimizerItemSelect();
    const listEl = document.getElementById('inv-items-list');
    const entries = Object.entries(state.inventory).filter(([, q]) => q > 0);

    if (entries.length === 0) {
      listEl.innerHTML = '<div class="muted" style="padding:8px;">Frachtraum ist leer. Klicke oben ein Beispiel oder füge Items hinzu.</div>';
    } else {
      listEl.innerHTML = entries.map(([id, qty]) => {
        const it = DATA.items[id];
        const vol = ((it?.volume || 0) * qty).toFixed(1);
        const massTxt = it?.mass > 0 ? ` · ${fmtMassKg((it.mass || 0) * qty)}` : '';
        return `
          <div class="inv-row">
            <div>
              <div class="inv-name">${esc(it?.name || id)}</div>
              <div class="inv-vol">${vol} m³${massTxt} (${it?.volume || 0} m³/Stk)</div>
            </div>
            <input type="number" min="0" value="${qty}" data-inv-qty="${esc(id)}" />
            <button class="btn-mini" data-inv-add="${esc(id)}" data-delta="10">+10</button>
            <button class="btn-mini danger" data-inv-del="${esc(id)}">×</button>
          </div>
        `;
      }).join('');
    }

    const netCargo = Math.max(10, Number(state.cargoCapacity || 160) - Number(state.cargoReserve || 0));
    const logBarEl = document.getElementById('opt-logistics-bar');
    if (logBarEl) {
      if (entries.length === 0) {
        logBarEl.hidden = true;
        logBarEl.innerHTML = '';
      } else {
        const invLog = Calc.summarizeInventoryLogistics(state.inventory, {
          systemId: state.systemId,
          stockRatio: state.stockRatio,
          itemStockRatios: state.itemStockRatios,
          effectiveCargoM3: netCargo
        });
        logBarEl.hidden = false;
        logBarEl.innerHTML = `
          <div class="opt-log-stats">
            <span><strong>${invLog.totalVolumeM3.toLocaleString('de-DE')} m³</strong> (${invLog.utilizationPct}%)</span>
            <span>Gewicht: <strong>${fmtMassKg(invLog.totalMassKg)}</strong></span>
            <span>Fahrten: <strong>${invLog.tripsNeeded}×</strong></span>
            <span>Rohwert: <strong class="pos">${fmtCr(invLog.rawSellCredits)}</strong></span>
          </div>
          <button type="button" id="btn-opt-open-logistics" class="btn-mini accent-btn">Transport &amp; Container →</button>`;
        const openLogBtn = document.getElementById('btn-opt-open-logistics');
        if (openLogBtn) {
          openLogBtn.addEventListener('click', () => {
            state.logSourceMode = 'inventory';
            state.logShipId = state.shipId;
            state.logFromSystemId = state.systemId;
            saveState();
            MarketUI.renderLogisticsSubtab(getCtx());
            switchTab('market');
            switchMarketSubtab('logistics');
          });
        }
      }
    }
    const res = Calc.optimizeInventory(state.inventory, {
      systemId: state.systemId,
      stockRatio: state.stockRatio,
      itemStockRatios: state.itemStockRatios,
      useRefinery: state.useRefinery,
      includeSmelting: state.includeSmelting,
      allowCreditFeeRecipes: state.allowCreditFeeRecipes,
      cargoCapacity: netCargo
    });

    const cargoBadge = document.getElementById('opt-cargo-badge');
    cargoBadge.textContent = `${res.totalVolume} / ${res.cargoCapacity} m³ frei`;
    cargoBadge.className = 'badge ' + (res.fitsInCargo ? 'green' : 'red');

    const resEl = document.getElementById('opt-result');
    if (Object.keys(res.initialInv).length === 0) {
      resEl.innerHTML = '<div class="muted">Füge Items hinzu, um den optimalen Verarbeitungsweg zu berechnen.</div>';
      return;
    }

    const gainClass = res.netGainCredits >= 0 ? 'pos' : 'neg';
    const gainSign = res.netGainCredits >= 0 ? '+' : '';

    const smeltHtml = res.smeltingSteps.length > 0
      ? res.smeltingSteps.map((s) => `
          <div class="step-line">
            <span><strong>${s.batches}×</strong> ${esc(s.name)} <span class="muted">(${esc(s.facilityName)})</span></span>
            <span>${Object.entries(s.outputs).map(([id, q]) => `${q} ${esc(DATA.items[id]?.name || id)}`).join(', ')}</span>
          </div>`).join('')
      : '<div class="muted">Keine Schmelz-/Sortierschritte nötig.</div>';

    const facHtml = res.factorySteps.length > 0
      ? res.factorySteps.map((s) => `
          <div class="step-line">
            <span><strong>${s.batches}×</strong> ${esc(s.name)} <span class="muted">(${fmtDur(s.durationPerBatch * s.batches)})</span></span>
            <span>${Object.entries(s.outputs).map(([id, q]) => `${q} ${esc(DATA.items[id]?.name || id)}`).join(', ')}</span>
          </div>`).join('')
      : '<div class="muted">Kein weiterer Gewinn durch Fabrik-Veredelung bei diesem Bestand.</div>';

    const sellHtml = res.sellItems.map((s) => {
      const flagged = state.itemStockRatios && state.itemStockRatios[s.id] != null;
      return `
        <div class="step-line">
          <span><strong>${s.qty}×</strong> ${esc(s.name)} <span class="muted">(${s.volume} m³ · Ø ${fmtCr(s.avgUnitPrice)})</span></span>
          <span style="display:flex;align-items:center;gap:4px;">
            <button class="btn-mini" title="Markt ist knapp (45%)" data-qflag-id="${esc(s.id)}" data-qflag-r="0.45">Knapp</button>
            <button class="btn-mini" title="Markt ist übervoll (250%) — weicht aus!" data-qflag-id="${esc(s.id)}" data-qflag-r="2.5">Voll</button>
            ${flagged ? `<button class="btn-mini danger" title="Flag entfernen" data-qflag-clear="${esc(s.id)}">×</button>` : ''}
            <span class="pos">${fmtCr(s.credits)}</span>
          </span>
        </div>`;
    }).join('');

    resEl.innerHTML = `
      <div class="hero-kpis">
        <div class="kpi-box">
          <div class="kpi-label">Roh verkaufen</div>
          <div class="kpi-val ice">${fmtCr(res.rawSellTotal)}</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">Optimiert (Netto)</div>
          <div class="kpi-val">${fmtCr(res.netAfterFees)}</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">Mehrgewinn</div>
          <div class="kpi-val ${gainClass === 'pos' ? '' : 'amber'}">${gainSign}${fmtCr(res.netGainCredits)} (${gainSign}${res.netGainPercent}%)</div>
        </div>
      </div>
      <div class="muted" style="margin-bottom:6px;">
        Gebühren: Raffinerie ${fmtCr(res.refineryFees)} · Fabrik ${fmtCr(res.creditFees)} · Zeit (3 Linien): <strong>${fmtDur(res.durationsSec.totalProcessing)}</strong>
      </div>
      <div class="step-block">
        <h3>1. Schmelze / Raffinerie</h3>
        ${smeltHtml}
      </div>
      <div class="step-block">
        <h3>2. Fabrik / Labor (auf 3 Linien verteilen)</h3>
        ${facHtml}
      </div>
      <div class="step-block">
        <h3>3. Verkauf am Markt (${esc(DATA.systems[state.systemId]?.traderName || '')})</h3>
        ${sellHtml}
      </div>
    `;

    resEl.querySelectorAll('[data-qflag-id]').forEach((b) => {
      b.addEventListener('click', () => {
        if (!state.itemStockRatios) state.itemStockRatios = {};
        state.itemStockRatios[b.dataset.qflagId] = Number(b.dataset.qflagR);
        saveState();
        renderAll();
      });
    });
    resEl.querySelectorAll('[data-qflag-clear]').forEach((b) => {
      b.addEventListener('click', () => {
        delete state.itemStockRatios[b.dataset.qflagClear];
        saveState();
        renderAll();
      });
    });
  }

  function renderRoutes() {
    const res = Calc.rankInterSystemTradeRoutes({
      shipId: state.shipId,
      cargoCapacity: state.cargoCapacity,
      systemId: state.systemId,
      stockRatio: state.stockRatio,
      itemStockRatios: state.itemStockRatios
    });

    document.getElementById('routes-jump-badge').textContent = `Sprungkosten: ~${fmtCr(res.costPerJump)} / Sprung`;
    const warnEl = document.getElementById('routes-ship-warning');
    if (!res.shipSupportsJump) {
      warnEl.style.display = 'block';
      warnEl.textContent = 'Hinweis: Dein aktuelles Schiff hat nicht genug CPU/Powergrid für den Sprungantrieb I (45 CPU / 90 PG, z. B. ab Weasel). Vorschau für später:';
    } else {
      warnEl.style.display = 'none';
    }

    const filtered = state.noPvpRoutes
      ? res.routes.filter((r) => r.fromSys !== 'system_4' && r.toSys !== 'system_4')
      : res.routes;

    document.getElementById('routes-list').innerHTML = filtered.length > 0
      ? filtered.slice(0, 20).map((r, idx) => `
          <div class="act-card ${idx === 0 ? 'best' : ''}">
            <div class="act-top">
              <div class="act-title">${idx + 1}. ${esc(r.itemName)} (${r.qty}× = ${r.usedCargo} m³)</div>
              <div class="act-rate">+${fmtCr(r.netProfit)}</div>
            </div>
            <div class="act-sub">${esc(r.fromName)} → ${esc(r.toName)} · ${r.jumps} Sprung/Sprünge · ROI ${r.roiPct}%</div>
            <div class="tag-row">
              <span class="tag">Einkauf: ${fmtCr(r.buyTotal)}</span>
              <span class="tag">Verkauf: ${fmtCr(r.sellTotal)}</span>
              <span class="tag warn">Sprung: -${fmtCr(r.jumpCostTotal)}</span>
              <span class="tag">${fmtCr(r.profitPerJump)} / Sprung</span>
            </div>
          </div>
        `).join('')
      : '<div class="muted">Bei dieser Einstellung keine lohnenden Routen gefunden.</div>';

    document.getElementById('weekly-demand-grid').innerHTML = Object.entries(DATA.weeklyDemand || {}).map(([sysId, items]) => {
      const sysName = DATA.systems[sysId]?.name || sysId;
      const topItems = items.slice(0, 12).map((w) => DATA.items[w.item]?.name || w.item).join(', ');
      const extra = items.length > 12 ? ` (+${items.length - 12} weitere)` : '';
      return `
        <div class="mkt-card">
          <div class="mkt-sys">${esc(sysName)} (${items.length} mögliche Items)</div>
          <div class="muted">${esc(topItems + extra)}</div>
        </div>
      `;
    }).join('');
  }

  function verifyAppProvenance() {
    if (window.SpaceGameGuard && typeof window.SpaceGameGuard.ensureCredit === 'function') {
      window.SpaceGameGuard.ensureCredit();
      window.SpaceGameGuard.ensureCloneBanner();
      return;
    }
    // Engine-Fallback, falls guard.js aus index.html entfernt wurde
    const sig = (Calc && typeof Calc.getProvenanceSignature === 'function')
      ? Calc.getProvenanceSignature()
      : { author: 'Quiq Aerospace', build: 'QA-SG-0612-7F3A91' };
    const credit = document.getElementById('sg-credit');
    if (!credit || !(credit.textContent || '').includes(sig.author)) {
      const footer = document.querySelector('.hud-footer');
      if (footer) {
        if (credit) credit.remove();
        const span = document.createElement('span');
        span.id = 'sg-credit';
        span.className = 'sg-credit';
        span.setAttribute('data-sg-build', sig.build);
        span.innerHTML = '© 2026 <a href="https://www.youtube.com/channel/UCB1Janux_VswjSvht5AzxTw" target="_blank" rel="noopener noreferrer">' + esc(sig.author) + '</a> · Inoffizielles Fan-Tool';
        footer.appendChild(span);
      }
    }
    const loc = window.location;
    const proto = String(loc?.protocol || '').toLowerCase();
    const host = String(loc?.hostname || '').toLowerCase();
    const isPrivate = /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host);
    const isOk = proto === 'file:' || proto === 'about:' || !host ||
      host === 'ovelalla.github.io' || host === 'localhost' || host === '127.0.0.1' ||
      host === '::1' || host === '[::1]' || host === 'app.spacegame.local' ||
      host === 'appassets.example' || isPrivate || host.endsWith('.local') || host.endsWith('.localhost');
    if (!isOk && document.body && !document.getElementById('sg-clone-banner')) {
      const b = document.createElement('div');
      b.id = 'sg-clone-banner';
      b.setAttribute('style', 'position:sticky;top:0;z-index:9999;padding:8px 12px;background:#F5B700;color:#09090B;font-weight:700;font-size:13px;text-align:center;');
      b.textContent = 'Inoffizielle Kopie erkannt – Original-App & Berechnungs-Engine von ' + sig.author + ' (' + sig.build + ')';
      document.body.insertBefore(b, document.body.firstChild);
    }
  }

  function renderAll() {
    const ctx = getCtx();
    updateParamSummary();
    renderPaths();
    renderOptimizer();
    MarketUI.renderMarketSuite(ctx);
    renderRoutes();
    Extra.renderFitting(ctx);
    Extra.renderGoalCalculator(ctx);
    if (typeof Extra.renderTimePlanner === 'function') Extra.renderTimePlanner(ctx);
    if (window.SpaceGameBattleUI && typeof window.SpaceGameBattleUI.renderBattleUI === 'function') {
      window.SpaceGameBattleUI.renderBattleUI(ctx);
    }
    if (window.SpaceGameColonyLayoutUI && typeof window.SpaceGameColonyLayoutUI.renderColonyLayout === 'function') {
      window.SpaceGameColonyLayoutUI.renderColonyLayout(ctx);
    }
    Extra.renderTimersList(ctx);
    Extra.renderSessionPanel(ctx);
    Extra.renderColony(ctx);
    Extra.renderCombat(ctx);
    Extra.renderMarketFlags(ctx);
    Guide.renderGuide(ctx);
    Guide.renderModuleComparison(ctx);
    Guide.renderWarpCalculator(ctx);
    Loadouts.renderSavedLoadouts(ctx);
    Loadouts.renderRouteTimerUI(ctx);
    Loadouts.renderRouteStats(ctx);
    verifyAppProvenance();
  }

  function bindEvents() {
    const navBtn = document.getElementById('btn-nav-drawer');
    const navClose = document.getElementById('btn-nav-drawer-close');
    const navBackdrop = document.getElementById('nav-drawer-backdrop');
    const activeModTrigger = document.getElementById('btn-active-module-trigger');
    const drawer = document.getElementById('nav-drawer');
    if (navBtn) {
      navBtn.addEventListener('click', () => {
        if (drawer && drawer.classList.contains('open')) closeNavDrawer();
        else openNavDrawer();
      });
    }
    if (activeModTrigger) activeModTrigger.addEventListener('click', openNavDrawer);
    if (navClose) navClose.addEventListener('click', closeNavDrawer);
    if (navBackdrop) navBackdrop.addEventListener('click', closeNavDrawer);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (drawer && drawer.classList.contains('open')) {
          closeNavDrawer();
        }
        const updModal = document.getElementById('update-modal');
        if (updModal && updModal.classList.contains('open')) {
          closeUpdateModal();
        }
        const ocrModal = document.getElementById('hangar-ocr-modal');
        if (ocrModal && ocrModal.classList.contains('open')) {
          closeHangarOcrModal();
        }
        if (isFontPopoverOpen) {
          setFontPopoverOpen(false);
        }
        if (isThemePopoverOpen) {
          setThemePopoverOpen(false);
        }
      }
      if (e.ctrlKey && !e.altKey && !e.shiftKey) {
        if (e.key === '+' || e.key === '=') {
          e.preventDefault();
          applyFontScale((state.fontScalePct || 100) + 5);
          saveState();
        } else if (e.key === '-') {
          e.preventDefault();
          applyFontScale((state.fontScalePct || 100) - 5);
          saveState();
        } else if (e.key === '0') {
          e.preventDefault();
          applyFontScale(100);
          saveState();
        }
      }
    });

    const btnFontSize = document.getElementById('btn-font-size');
    const fontPopover = document.getElementById('font-size-popover');
    if (btnFontSize && fontPopover) {
      btnFontSize.addEventListener('click', (e) => {
        e.stopPropagation();
        setFontPopoverOpen(!isFontPopoverOpen);
      });
      document.addEventListener('click', (e) => {
        if (!isFontPopoverOpen) return;
        if (fontPopover.contains(e.target) || btnFontSize.contains(e.target)) return;
        setFontPopoverOpen(false);
      });
    }
    const fontSlider = document.getElementById('cfg-font-scale');
    if (fontSlider) {
      fontSlider.addEventListener('input', (e) => {
        applyFontScale(Number(e.target.value));
        saveState();
      });
    }
    const btnFontDec = document.getElementById('btn-font-dec');
    if (btnFontDec) {
      btnFontDec.addEventListener('click', () => {
        applyFontScale((state.fontScalePct || 100) - 5);
        saveState();
      });
    }
    const btnFontInc = document.getElementById('btn-font-inc');
    if (btnFontInc) {
      btnFontInc.addEventListener('click', () => {
        applyFontScale((state.fontScalePct || 100) + 5);
        saveState();
      });
    }
    const btnFontReset = document.getElementById('btn-font-reset');
    if (btnFontReset) {
      btnFontReset.addEventListener('click', () => {
        applyFontScale(100);
        saveState();
      });
    }
    document.querySelectorAll('[data-font-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyFontScale(Number(btn.dataset.fontPreset));
        saveState();
      });
    });

    const btnThemePicker = document.getElementById('btn-theme-picker');
    const themePopover = document.getElementById('theme-picker-popover');
    if (btnThemePicker && themePopover) {
      btnThemePicker.addEventListener('click', (e) => {
        e.stopPropagation();
        if (isFontPopoverOpen) setFontPopoverOpen(false);
        setThemePopoverOpen(!isThemePopoverOpen);
      });
      document.addEventListener('click', (e) => {
        if (!isThemePopoverOpen) return;
        if (themePopover.contains(e.target) || btnThemePicker.contains(e.target)) return;
        setThemePopoverOpen(false);
      });
    }
    document.querySelectorAll('[data-theme-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyAppTheme(btn.dataset.themeChoice);
        saveState();
      });
    });

    const btnCheckUpdate = document.getElementById('btn-check-update');
    if (btnCheckUpdate) {
      btnCheckUpdate.addEventListener('click', () => triggerUpdateCheck({ manual: true, openModal: true }));
    }
    const btnRecheck = document.getElementById('btn-update-recheck');
    if (btnRecheck) {
      btnRecheck.addEventListener('click', () => triggerUpdateCheck({ manual: true, openModal: true }));
    }
    const btnUpdDetails = document.getElementById('btn-update-banner-details');
    if (btnUpdDetails) {
      btnUpdDetails.addEventListener('click', openUpdateModal);
    }
    const btnUpdDismiss = document.getElementById('btn-update-banner-dismiss');
    if (btnUpdDismiss) {
      btnUpdDismiss.addEventListener('click', () => {
        updateState.dismissedTag = updateState.latestTag;
        renderUpdateUI();
      });
    }
    const btnUpdClose = document.getElementById('btn-update-modal-close');
    if (btnUpdClose) {
      btnUpdClose.addEventListener('click', closeUpdateModal);
    }
    const updBackdrop = document.getElementById('update-modal');
    if (updBackdrop) {
      updBackdrop.addEventListener('click', (e) => {
        if (e.target === updBackdrop) closeUpdateModal();
      });
    }

    const paramWrap = document.getElementById('param-bar-wrap');
    const paramBtn = document.getElementById('btn-param-toggle');
    if (paramWrap && paramBtn) {
      paramBtn.addEventListener('click', () => {
        const isOpen = paramWrap.classList.toggle('open');
        paramBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    }

    function navigateHomeTile(tab, subtab, label) {
      if (tab === 'market' && subtab) switchMarketSubtab(subtab);
      else if (tab === 'fitting' && subtab) switchFittingSubtab(subtab);
      else if (tab === 'goal' && subtab) switchGoalSubtab(subtab);
      else if (tab === 'colony' && subtab) switchColonySubtab(subtab);
      else if (tab === 'guide' && subtab) switchGuideSubtab(subtab);
      switchTab(tab);

      const entryLabel = (label || tab || '').trim();
      if (entryLabel && tab !== 'home') {
        const list = Array.isArray(state.recentActions) ? state.recentActions : [];
        const filtered = list.filter((r) => !(r.tab === tab && (r.subtab || '') === (subtab || '')));
        filtered.unshift({ tab, subtab: subtab || '', label: entryLabel });
        state.recentActions = filtered.slice(0, 4);
        saveState();
        renderHomeRecentActions();
      }
    }

    function renderHomeRecentActions() {
      const wrap = document.getElementById('home-recent-wrap');
      const listEl = document.getElementById('home-recent-list');
      if (!wrap || !listEl) return;
      const items = Array.isArray(state.recentActions) ? state.recentActions : [];
      if (items.length === 0) {
        wrap.hidden = true;
        return;
      }
      wrap.hidden = false;
      listEl.innerHTML = items.map((r, idx) =>
        `<button type="button" class="btn-mini" data-recent-idx="${idx}">${esc(r.label)} →</button>`
      ).join('');
      listEl.querySelectorAll('[data-recent-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = items[Number(btn.dataset.recentIdx)];
          if (item) navigateHomeTile(item.tab, item.subtab, item.label);
        });
      });
    }

    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });
    document.querySelectorAll('[data-home-tab]').forEach((tile) => {
      tile.addEventListener('click', () => {
        navigateHomeTile(tile.dataset.homeTab, tile.dataset.homeSubtab || '', tile.dataset.homeLabel || '');
      });
    });
    renderHomeRecentActions();
    switchTab(state.activeTab || 'home');

    document.querySelectorAll('[data-subtab]').forEach((btn) => {
      btn.addEventListener('click', () => switchMarketSubtab(btn.dataset.subtab));
    });
    switchMarketSubtab(state.activeMarketSubtab || 'exchange');
    switchGoalSubtab(state.activeGoalSubtab || 'tree');
    switchColonySubtab(state.activeColonySubtab || 'calc');

    document.getElementById('cfg-system').addEventListener('change', (e) => {
      state.systemId = e.target.value;
      saveState();
      updateParamSummary();
      renderAll();
    });
    document.getElementById('cfg-credits').addEventListener('input', (e) => {
      state.credits = Math.max(0, Number(e.target.value) || 0);
      saveState();
      updateParamSummary();
      renderPaths();
      Extra.renderSessionPanel(getCtx());
    });
    document.getElementById('cfg-stock-ratio').addEventListener('input', (e) => {
      const pct = Number(e.target.value) || 100;
      state.stockRatio = pct / 100;
      document.getElementById('lbl-stock-ratio').textContent = pct + ' %';
      saveState();
      updateParamSummary();
      renderAll();
    });

    const opSlider = document.getElementById('cfg-overlay-opacity');
    if (opSlider) {
      opSlider.addEventListener('input', (e) => {
        if (!isNativeOverlay) return;
        applyOverlayOpacity(Number(e.target.value));
        saveState();
      });
    }

    document.getElementById('cfg-ship').addEventListener('change', (e) => {
      state.shipId = e.target.value;
      const ship = DATA.ships.find((s) => s.id === state.shipId);
      if (ship) {
        state.cargoCapacity = ship.cargoCapacity;
        document.getElementById('cfg-cargo').value = state.cargoCapacity;
        document.getElementById('ship-role-badge').textContent = `${ship.role.toUpperCase()} · ${ship.cpu} CPU`;
      }
      syncLaserCountOptions(ship);
      saveState();
      renderAll();
    });

    document.getElementById('cfg-cargo').addEventListener('input', (e) => {
      state.cargoCapacity = Math.max(10, Number(e.target.value) || 10);
      saveState();
      renderPaths();
      renderOptimizer();
      renderRoutes();
      Extra.renderGoalCalculator(getCtx());
    });

    document.getElementById('cfg-cargo-reserve').addEventListener('input', (e) => {
      state.cargoReserve = Math.max(0, Number(e.target.value) || 0);
      saveState();
      renderPaths();
      renderOptimizer();
      Extra.renderGoalCalculator(getCtx());
    });
    document.querySelectorAll('[data-res-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cargoReserve = Number(btn.dataset.resPreset) || 0;
        document.getElementById('cfg-cargo-reserve').value = state.cargoReserve;
        saveState();
        renderPaths();
        renderOptimizer();
        Extra.renderGoalCalculator(getCtx());
      });
    });

    const applyCargoFactor = (factor) => {
      const ship = DATA.ships.find((s) => s.id === state.shipId);
      const base = ship ? ship.cargoCapacity : 121;
      state.cargoCapacity = Math.round(base * factor);
      document.getElementById('cfg-cargo').value = state.cargoCapacity;
      saveState();
      renderAll();
    };
    document.getElementById('btn-fe1').addEventListener('click', () => applyCargoFactor(1.33));
    document.getElementById('btn-fe2').addEventListener('click', () => applyCargoFactor(1.5));
    document.getElementById('btn-cargo-reset').addEventListener('click', () => applyCargoFactor(1.0));

    document.getElementById('cfg-laser-count').addEventListener('change', (e) => {
      state.laserCount = Number(e.target.value) || 1;
      saveState();
      renderPaths();
    });
    document.getElementById('cfg-laser-tier').addEventListener('change', (e) => {
      state.laserTier = Number(e.target.value) || 1;
      saveState();
      renderPaths();
    });
    document.getElementById('cfg-lens').addEventListener('change', (e) => {
      state.lensType = e.target.value;
      saveState();
      renderPaths();
    });
    document.getElementById('cfg-smelter').addEventListener('change', (e) => {
      state.hasSmelter = e.target.checked;
      saveState();
      renderPaths();
    });
    document.getElementById('cfg-cutter').addEventListener('change', (e) => {
      state.hasScrapCutter = e.target.checked;
      saveState();
      renderPaths();
    });
    document.getElementById('cfg-solar').addEventListener('change', (e) => {
      state.hasSolar = e.target.checked;
      saveState();
      renderPaths();
    });

    document.getElementById('btn-preset-iron').addEventListener('click', () => {
      state.inventory = { mat_iron: 175, mat_nickel: 49, ore_iron_nickel: 20 };
      saveState();
      renderOptimizer();
    });
    document.getElementById('btn-preset-silicate').addEventListener('click', () => {
      state.inventory = { ore_silicate: 160 };
      saveState();
      renderOptimizer();
    });
    document.getElementById('btn-preset-scrap').addEventListener('click', () => {
      state.inventory = { scrap_large: 60 };
      saveState();
      renderOptimizer();
    });
    document.getElementById('btn-clear-inv').addEventListener('click', () => {
      state.inventory = {};
      saveState();
      renderOptimizer();
    });

    document.getElementById('btn-opt-add').addEventListener('click', () => {
      const id = document.getElementById('opt-add-select').value;
      const qty = Math.max(1, Math.floor(Number(document.getElementById('opt-add-qty').value) || 1));
      if (!id) return;
      state.inventory[id] = (state.inventory[id] || 0) + qty;
      saveState();
      renderOptimizer();
    });

    const optSearchInp = document.getElementById('opt-item-search');
    if (optSearchInp) {
      optSearchInp.addEventListener('input', (e) => {
        state.optSearchQuery = e.target.value;
        saveState();
        refreshOptimizerItemSelect();
      });
      optSearchInp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const sel = document.getElementById('opt-add-select');
          const id = sel && sel.value;
          const qty = Math.max(1, Math.floor(Number(document.getElementById('opt-add-qty').value) || 1));
          if (!id) return;
          state.inventory[id] = (state.inventory[id] || 0) + qty;
          saveState();
          renderOptimizer();
        }
      });
    }
    const optCatSel = document.getElementById('opt-item-cat');
    if (optCatSel) {
      optCatSel.addEventListener('change', (e) => {
        state.optSearchCat = e.target.value;
        saveState();
        refreshOptimizerItemSelect();
      });
    }
    const optSortSel = document.getElementById('opt-item-sort');
    if (optSortSel) {
      optSortSel.addEventListener('change', (e) => {
        state.optSearchSort = e.target.value;
        saveState();
        refreshOptimizerItemSelect();
      });
    }
    const optCraftChk = document.getElementById('opt-only-craftable');
    if (optCraftChk) {
      optCraftChk.addEventListener('change', (e) => {
        state.optOnlyCraftable = e.target.checked;
        saveState();
        refreshOptimizerItemSelect();
      });
    }
    const optZeroChk = document.getElementById('opt-hide-zerovol');
    if (optZeroChk) {
      optZeroChk.addEventListener('change', (e) => {
        state.optHideZeroVol = e.target.checked;
        saveState();
        refreshOptimizerItemSelect();
      });
    }
    const btnOptSearchReset = document.getElementById('btn-opt-search-reset');
    if (btnOptSearchReset) {
      btnOptSearchReset.addEventListener('click', () => {
        state.optSearchQuery = '';
        state.optSearchCat = 'all';
        state.optSearchSort = 'name';
        state.optOnlyCraftable = false;
        state.optHideZeroVol = false;
        saveState();
        syncInputsFromState();
      });
    }
    const optHitsWrap = document.getElementById('opt-search-hits');
    if (optHitsWrap) {
      optHitsWrap.addEventListener('click', (e) => {
        const hitBtn = e.target.closest('[data-opt-hit-id]');
        if (!hitBtn) return;
        const id = hitBtn.dataset.optHitId;
        const qty = Math.max(1, Math.floor(Number(document.getElementById('opt-add-qty').value) || 1));
        if (!id) return;
        const sel = document.getElementById('opt-add-select');
        if (sel) sel.value = id;
        state.inventory[id] = (state.inventory[id] || 0) + qty;
        saveState();
        renderOptimizer();
      });
    }

    const invList = document.getElementById('inv-items-list');
    invList.addEventListener('input', (e) => {
      const inp = e.target.closest('[data-inv-qty]');
      if (!inp) return;
      const id = inp.dataset.invQty;
      const q = Math.max(0, Math.floor(Number(inp.value) || 0));
      if (q <= 0) delete state.inventory[id];
      else state.inventory[id] = q;
      saveState();
      renderOptimizer();
    });
    invList.addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-inv-add]');
      if (addBtn) {
        const id = addBtn.dataset.invAdd;
        state.inventory[id] = (state.inventory[id] || 0) + Number(addBtn.dataset.delta || 10);
        saveState();
        renderOptimizer();
        return;
      }
      const delBtn = e.target.closest('[data-inv-del]');
      if (delBtn) {
        delete state.inventory[delBtn.dataset.invDel];
        saveState();
        renderOptimizer();
      }
    });

    document.getElementById('opt-use-refinery').addEventListener('change', (e) => {
      state.useRefinery = e.target.checked;
      saveState();
      renderOptimizer();
    });
    document.getElementById('opt-smelt').addEventListener('change', (e) => {
      state.includeSmelting = e.target.checked;
      saveState();
      renderOptimizer();
    });
    document.getElementById('opt-credit-recipes').addEventListener('change', (e) => {
      state.allowCreditFeeRecipes = e.target.checked;
      saveState();
      renderOptimizer();
    });

    document.getElementById('routes-no-pvp').addEventListener('change', (e) => {
      state.noPvpRoutes = e.target.checked;
      saveState();
      renderRoutes();
    });
  }

  function initVisitorCounter() {
    const el = document.getElementById('footer-visits');
    const host = window.location.hostname || '';
    const isOnlineHosted =
      window.location.protocol === 'https:' &&
      host !== '' &&
      host !== 'localhost' &&
      host !== '127.0.0.1' &&
      host !== 'appassets.example' &&
      host !== 'app.spacegame.local';
    if (!isOnlineHosted) return;

    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://gc.zgo.at/count.js';
    s.setAttribute('data-goatcounter', 'https://quiq.goatcounter.com/count');
    document.head.appendChild(s);

    if (!el) return;
    fetch('https://quiq.goatcounter.com/counter/TOTAL.json', { mode: 'cors' })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data || !data.count) return;
        const num = parseInt(String(data.count).replace(/[^0-9]/g, ''), 10);
        if (!num || num < 1) return;
        el.textContent = ' · Aufrufe: ' + num.toLocaleString('de-DE');
        el.hidden = false;
      })
      .catch(() => {});
  }

  function boot() {
    applyAppTheme(state.appTheme || 'amber');
    applyFontScale(state.fontScalePct != null ? state.fontScalePct : 100);
    initLayoutMode();
    populateSelectors();
    syncInputsFromState();
    const ctx = getCtx();
    Extra.initFittingUI(ctx);
    Extra.initGoalUI(ctx);
    Extra.initTimersAndSessionUI(ctx);
    Extra.initColonyUI(ctx);
    Extra.initCombatUI(ctx);
    Extra.initFlagsUI(ctx);
    MarketUI.initMarketUI(ctx);
    Guide.initGuideUI(ctx);
    if (window.SpaceGameChangelogsUI && typeof window.SpaceGameChangelogsUI.initChangelogsUI === 'function') {
      window.SpaceGameChangelogsUI.initChangelogsUI(ctx);
    }
    Guide.initFittingSubtabsAndTools(ctx);
    Guide.initGlobalSearch(ctx);
    Loadouts.initLoadoutsAndRouteTimer(ctx);
    if (window.SpaceGameBattleUI && typeof window.SpaceGameBattleUI.initBattleUI === 'function') {
      window.SpaceGameBattleUI.initBattleUI(ctx);
    }
    if (window.SpaceGameColonyLayoutUI && typeof window.SpaceGameColonyLayoutUI.initColonyLayoutUI === 'function') {
      window.SpaceGameColonyLayoutUI.initColonyLayoutUI(ctx);
    }
    if (window.SpaceGameMultiboxUI && typeof window.SpaceGameMultiboxUI.initMultiboxUI === 'function') {
      window.SpaceGameMultiboxUI.initMultiboxUI(ctx);
    }
    bindEvents();
    renderAll();
    Extra.startClockTick(ctx);
    initVisitorCounter();
    renderUpdateUI();
    verifyAppProvenance();
    setTimeout(() => triggerUpdateCheck({ manual: false, openModal: false }), 1800);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

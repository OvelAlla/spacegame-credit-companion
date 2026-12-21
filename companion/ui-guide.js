// Einsteigerhilfe, Modulvergleich, Warp-Rechner & Globale Suche (Strg+K)
// Basierend auf Spieldaten (0.7.3-alpha) und Community-Wiki (spacegame-wiki.lomengrace.de)

(function (root) {
  'use strict';

  const DATA = root.SPACE_GAME_DATA;
  const Calc = root.SpaceGameCalc;

  const SLOT_LABELS = {
    high: 'High-Slot',
    mid: 'Mid-Slot',
    low: 'Low-Slot',
    drive: 'Antrieb',
    harness: 'Kabelbaum'
  };

  const WEASEL_STEPS = [
    { id: 's1', title: '1. Grundlagen sitzen', desc: 'Markt, Stationsinventar, direktes Tanken, Fliegen (Doppelklick), Warp, Aufschalten & Schmelze im Griff.' },
    { id: 's2', title: '2. Eigenen Treibstoff hergestellt', desc: 'Kohlenstoff + Sauerstoff an Bord oder in der Fabrik zu Treibstoff verarbeiten (spart Credits & sichert Reichweite).' },
    { id: 's3', title: '3. Strom im Griff', desc: 'Dynamo lädt nur bei Schub! Im Orbit mit Schub minen; Laser + Schmelze (150 kW) überlasten ohne Solar I die Batterie.' },
    { id: 's4', title: '4. Solarzelle I eingebaut', desc: 'Liefert konstant 120 kW (bei 1 AU) auch bei 0 Schub & Blackout. Benötigt 18 Photozellen, 30 Silizium, 12 Eisen.', action: 'goal_solar', actionLabel: 'Solarzelle I bauen →' },
    { id: 's5', title: '5. Frachtraumerweiterung I eingebaut', desc: '+33 % Frachtraum (160 m³ in Matsushima). Achtung: Zusammen mit Solarzelle I sind 37 / 38 CPU belegt!', action: 'goal_fe1', actionLabel: 'FE1 berechnen →' },
    { id: 's6', title: '6. Warp-Socket im Blick', desc: 'Jeder Warp verschleißt den Socket. Reparatur in der Werft tau Ceti kostet fest 130 Cr pro Prozent.', action: 'open_warp', actionLabel: 'Warp-Rechner →' },
    { id: 's7', title: '7. 500.000 Cr zusammen (+ Polster)', desc: 'Weasel kostet seit 0.7.1-alpha 500.000 Cr in der Werft (Tipp: Davor lohnen sich Tyr 65k, Maulwurf 73,8k oder Argonaut 100k als Zwischenschritt!). Reserve für Module (~142k) einplanen.', checkCredits: 500000 },
    { id: 's8', title: '8. Weasel in der Werft gekauft', desc: '250 m³ Basis-Frachtraum, 2/3/3 Slots (seit 0.7.3-alpha), Kabelbaum M, 114 CPU / 185 Netz — erstes Schiff mit Sprungantrieb-Fähigkeit.' },
    { id: 's9', title: '9. Im Hangar auf die Weasel umgestiegen', desc: 'Aktiv im Hangar wechseln (Achtung: Neue Schiffe legen ohne eingebauten Antrieb nicht ab!).', action: 'set_weasel', actionLabel: 'Weasel als Schiff setzen' }
  ];

  // ---------- 1. EINSTEIGER-GUIDE ----------

  function initGuideUI(ctx) {
    document.querySelectorAll('[data-guide-subtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ctx.switchGuideSubtab(btn.dataset.guideSubtab);
      });
    });
    ctx.switchGuideSubtab(ctx.state.activeGuideSubtab || 'weasel');
  }

  function renderWeaselSection(ctx) {
    const { state, fmtCr, esc } = ctx;
    const checks = state.weaselChecklist || {};
    const doneCount = WEASEL_STEPS.filter((s) => checks[s.id]).length;
    const pct = Math.round((doneCount / WEASEL_STEPS.length) * 100);
    const remCr = Math.max(0, 500000 - (state.credits || 0));

    const el = document.getElementById('guide-weasel-content');
    if (!el) return;

    el.innerHTML = `
      <div class="grid-2col">
        <div class="panel">
          <div class="panel-head">
            <h2>Road to Weasel (9-Schritte-Checkliste)</h2>
            <div class="btn-group">
              <span class="badge ${doneCount === 9 ? 'green' : ''}">${doneCount} / ${WEASEL_STEPS.length} erledigt</span>
              <button id="btn-weasel-reset" class="btn-mini danger">Reset</button>
            </div>
          </div>
          <div class="road-bar" style="margin-bottom:10px;"><div class="road-fill" style="width:${pct}%"></div></div>
          <div class="card-list">
            ${WEASEL_STEPS.map((s) => {
              const done = Boolean(checks[s.id]);
              const crInfo = s.checkCredits
                ? `<span class="tag ${remCr === 0 ? 'good' : 'warn'}">${remCr === 0 ? '500.000 Cr erreicht!' : `noch ${fmtCr(remCr)}`}</span>`
                : '';
              const actBtn = s.action
                ? `<button class="btn-mini accent-btn" data-weasel-act="${esc(s.action)}">${esc(s.actionLabel)}</button>`
                : '';
              return `
                <div class="weasel-step-card ${done ? 'done' : ''}">
                  <label class="weasel-step-label">
                    <input type="checkbox" data-weasel-chk="${esc(s.id)}" ${done ? 'checked' : ''} />
                    <div class="stepper-body">
                      <div class="stepper-title">${esc(s.title)} ${crInfo}</div>
                      <div class="stepper-desc">${esc(s.desc)}</div>
                    </div>
                  </label>
                  ${actBtn}
                </div>`;
            }).join('')}
          </div>
        </div>

        <div class="panel">
          <div class="panel-head">
            <h2>Zielschiff Weasel &amp; Kampf-Ausbau</h2>
            <span class="badge green">500.000 Cr · 250 m³</span>
          </div>
          ${ctx.getShipImageSrc && ctx.getShipImageSrc('hull_allrounder') ? `
          <div class="ship-banner">
            <img class="ship-portrait" src="${esc(ctx.getShipImageSrc('hull_allrounder'))}" alt="Weasel" loading="lazy" />
            <div class="ship-banner-body">
              <div class="ship-banner-title">
                <span>Weasel</span>
                <span class="tag good">Allrounder</span>
              </div>
              <div class="ship-banner-meta">Erstes Upgrade nach der Matsushima — ideal für Bergbau, Handel &amp; PvE-Kampf.</div>
            </div>
          </div>` : ''}
          <div class="hero-kpis">
            <div class="kpi-box">
              <div class="kpi-label">Slots (H/M/L)</div>
              <div class="kpi-val ice">3 / 3 / 3</div>
              <div class="muted">Kabelbaum M</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">CPU / Netz</div>
              <div class="kpi-val">114 / 175</div>
              <div class="muted">+40 % Dynamo</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">Struktur / Ablator</div>
              <div class="kpi-val amber">2.000 / 2.000</div>
              <div class="muted">150 E Tank</div>
            </div>
          </div>

          <div class="step-block">
            <h3>Empfohlenes Wiki-Kampf-Fitting (Weasel)</h3>
            <div class="step-line"><span>High-Slots:</span><strong>3× Ionenkanone I (je 30.000 Cr)</strong></div>
            <div class="step-line"><span>Mid-Slot:</span><strong>1× Deflektor-Modul I (52.000 Cr)</strong></div>
            <div class="step-line"><span>Belegung inkl. Antrieb I, Kabelbaum M, Akku I:</span><span class="pos">72 / 114 CPU · 154 / 175 Netz</span></div>
            <div class="step-line"><span>Modul-Grundpreis gesamt:</span><span class="amber">~142.000 Cr</span></div>
            <div class="muted" style="margin-top:6px;">
              Hinweis: Mit 3 Kanonen passt kein Bergbaulaser mehr rein — zum Farmen einfach kurz umrüsten. Vor Kämpfen immer Credits als Ersatzschiff-Polster zurückhalten!
            </div>
          </div>

          <div class="step-block">
            <h3>Direkt in der App laden</h3>
            <div class="btn-group">
              <button class="btn-primary" data-load-preset="weasel_combat_starter">Weasel Wiki-Kampf-Fit laden</button>
              <button class="btn-ghost" data-load-preset="matsushima_miner">Matsushima Dauer-Miner</button>
              <button class="btn-ghost" id="btn-guide-calc-weasel-combat">Alle 4 Kampf-Module berechnen →</button>
              <button class="btn-mini accent-btn" id="btn-guide-to-progression">Weasel erreicht? Weiter zu Sprungantrieb &amp; Schiffen →</button>
            </div>
          </div>
        </div>
      </div>
    `;

    el.querySelectorAll('[data-weasel-chk]').forEach((cb) => {
      cb.addEventListener('change', () => {
        if (!ctx.state.weaselChecklist) ctx.state.weaselChecklist = {};
        ctx.state.weaselChecklist[cb.dataset.weaselChk] = cb.checked;
        ctx.saveState();
        renderWeaselSection(ctx);
      });
    });

    const resetBtn = document.getElementById('btn-weasel-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        ctx.state.weaselChecklist = {};
        ctx.saveState();
        renderWeaselSection(ctx);
      });
    }

    el.querySelectorAll('[data-weasel-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const a = btn.dataset.weaselAct;
        if (a === 'goal_solar') ctx.openGoalItem('mod_solar_1', 1);
        else if (a === 'goal_fe1') ctx.openGoalItem('mod_cargo_expander_1', 1);
        else if (a === 'open_warp') {
          ctx.switchTab('fitting');
          ctx.switchFittingSubtab('warp');
        } else if (a === 'set_weasel') {
          ctx.state.shipId = 'hull_allrounder';
          ctx.state.cargoCapacity = 250;
          ctx.saveState();
          ctx.syncAndRenderAll();
          ctx.switchTab('paths');
        }
      });
    });

    el.querySelectorAll('[data-load-preset]').forEach((btn) => {
      btn.addEventListener('click', () => ctx.loadFittingPreset(btn.dataset.loadPreset));
    });

    const calcCombatBtn = document.getElementById('btn-guide-calc-weasel-combat');
    if (calcCombatBtn) {
      calcCombatBtn.addEventListener('click', () => {
        ctx.openGoalBatch([
          { itemId: 'mod_ion_cannon_1', qty: 3 },
          { itemId: 'mod_deflector', qty: 1 }
        ]);
      });
    }

    const toProgBtn = document.getElementById('btn-guide-to-progression');
    if (toProgBtn) {
      toProgBtn.addEventListener('click', () => ctx.switchGuideSubtab('progression'));
    }
  }

  function renderProgressionSection(ctx) {
    const { fmtCr, esc } = ctx;
    const el = document.getElementById('guide-progression-content');
    if (!el) return;

    const getImg = (id) => (ctx.getShipImageSrc ? ctx.getShipImageSrc(id) : '');
    const jumpCardData = [
      {
        shipId: 'hull_rts56',
        badge: 'S1 / Alpha Centauri · ohne Sprung',
        badgeCls: '',
        title: 'Sicrox Tyr — Leichter Jäger',
        meta: '65.000 Cr · 80 m³ Fracht · 2× Raketenwerfer · Deflektor +25 % · 98 CPU / 135 PG',
        desc: 'Günstiger Einstiegs-Jäger mit fest eingebautem Deflektor-Bonus und Täuschkörpern (kein Sprung-Slot).'
      },
      {
        shipId: 'hull_sr6',
        badge: 'S1 / Alpha Centauri · ohne Sprung',
        badgeCls: 'good',
        title: 'Vidar Cohort „Maulwurf“ — Bergbau',
        meta: '73.800 Cr · 200 m³ Fracht · +15 % Bergbau-Ertrag · Kabelbaum M · 80 CPU / 120 PG',
        desc: 'Starker Zwischenschritt vor der Weasel: Tarnfeld (V), M-Kabelbaum und 15 % Bonus auf Erze.'
      },
      {
        shipId: 'hull_rts42',
        badge: 'S1 / Alpha Centauri · ohne Sprung',
        badgeCls: 'good',
        title: 'HMV Argonaut — Frachter',
        meta: '100.000 Cr · 2.010 m³ (10 + 2.000 m³ Kiste) · -50 % Warp-Sprit/-Verschleiß · 75 CPU / 100 PG',
        desc: 'Riesige abkoppelbare Frachtkiste für Handel & Bergbau-Logistik im Startsystem.'
      },
      {
        shipId: 'hull_miner',
        badge: 'S2 / Sirius · 1 Sprung',
        badgeCls: 'good',
        title: 'Armadillo — Bergbau-Spezialist',
        meta: '1.475.300 Cr · 800 m³ Basis (bis 1.600 m³) · +25 % Bergbau-Ertrag · 3/3/2 (M) · 102 CPU / 172 PG',
        desc: 'Beste Wahl nach der Weasel, wenn du über Mining schnell Millionen verdienen willst.',
        presetId: 'armadillo_miner',
        presetLabel: 'Preset: Triple-Laser II'
      },
      {
        shipId: 'hull_hauler',
        badge: 'S2 / Sirius · 1 Sprung',
        badgeCls: 'good',
        title: 'GX3 — Schwerer Frachter',
        meta: '1.475.300 Cr · 3.000 m³ Basis (bis 9.000 m³) · 0/3/4 (L) · 95 CPU / 160 PG',
        desc: 'Ideal für Inter-System-Handel & Kolonie-Versorgung. Achtung: 0 High-Slots — kein Mining & keine Waffen!',
        presetId: 'gx3_hauler',
        presetLabel: 'Preset: Max-Hauler'
      },
      {
        shipId: 'hull_combat',
        badge: 'S3: Procyon · 2 Sprünge',
        badgeCls: 'warn',
        title: 'Moskva — Dediziertes Kampfschiff',
        meta: '1.475.300 Cr · 80 m³ Fracht · 4/3/3 (M) · 141 CPU / 238 PG · +80 % Dynamo',
        desc: '4 High-Slots & 100 % Deflektor-Faktor — Top-Schiff für PvE-Wellen, Kopfgeld & Bauplan-Loot.',
        presetId: 'moskva_pve',
        presetLabel: 'Preset: PvE Voll-Fit'
      },
      {
        shipId: 'hull_luxus',
        badge: 'nur Werft S3: Procyon · Bau',
        badgeCls: '',
        title: 'Märzbach — Endgame-Luxusschiff',
        meta: '~9.300.000 Cr Bauwert · 60 m³ Fracht · 2/3/3 (S) · 104 CPU / 166 PG',
        desc: 'Nicht kaufbar! Wird in der Werft Procyon aus dem Bauplan Märzbach + High-End-Komponenten gebaut (seit 0.7.0 teurer & seltener).',
        goalItemId: 'hull_luxus',
        goalLabel: 'Im Ziel-Rechner planen →'
      }
    ];

    el.innerHTML = `
      <div class="alert-banner">
        <strong>Warum du aus tau Ceti / Alpha Centauri raus musst:</strong> In den Startsystemen gibt es nur Schiffe ohne Sprungantrieb (<strong>Matsushima</strong>, <strong>Tyr</strong>, <strong>Maulwurf</strong>, <strong>Argonaut</strong>) sowie die <strong>Weasel</strong> (500.000 Cr). Erst ab der <strong>Weasel</strong> kannst du den <strong>Sprungantrieb I</strong> einbauen und per Stargate zu den großen Systemen reisen!
      </div>

      <div class="grid-2col">
        <div class="panel">
          <div class="panel-head">
            <h2>Sprungantrieb, Stargate &amp; Sprungtanks</h2>
            <span class="badge">Ab 114 CPU / 175 PG</span>
          </div>

          <div class="stepper-list">
            <div class="stepper-item">
              <span class="stepper-badge">1</span>
              <div class="stepper-body">
                <div class="stepper-title">Warum erst ab der Weasel? (CPU/PG-Limit)</div>
                <div class="stepper-desc"><strong>Sprungantrieb I</strong> belegt im Drive-Slot <strong>45 CPU / 90 PG</strong> (ersetzt Antrieb I/II, liefert dafür <strong>200 kW Dynamo</strong> &amp; 3 AU/s Warp). Die Matsushima hat nur 38 CPU / 78 PG — erst die <strong>Weasel (114 CPU / 175 PG)</strong> kann ihn einbauen.</div>
              </div>
            </div>
            <div class="stepper-item">
              <span class="stepper-badge">2</span>
              <div class="stepper-body">
                <div class="stepper-title">Sprungantrieb I beschaffen (130.000 Cr Kauf oder 14.900 Cr Baugebühr)</div>
                <div class="stepper-desc">Seit <strong>0.7.1-alpha</strong> kostet der Sprungantrieb I bei Kessler nur noch <strong>130.000 Cr</strong> (statt 200k; Nachschub ~25 Min.). Eigenbau in der Fabrik kostet <strong>14.900 Cr</strong> Gebühr + Komponenten und bleibt günstiger.</div>
              </div>
            </div>
            <div class="stepper-item">
              <span class="stepper-badge">3</span>
              <div class="stepper-body">
                <div class="stepper-title">Gefüllte Sprungtanks einpacken (1 Tank = 1 Sprung)</div>
                <div class="stepper-desc">Jeder einzelne Stargate-Sprung verbraucht <strong>1× „Sprungtank, gefüllt“</strong> (<code>3,3 m³</code> im Frachtraum, Festpreis <strong>18.880 Cr</strong> am Markt). Nach S2 = 1 Sprung (<strong>2 Tanks Hin+Rück</strong>); nach S3 oder S4 = 2 Sprünge über S2 (<strong>4 Tanks Hin+Rück</strong>!). Der leere Tank bleibt übrig und lässt sich in der Raffinerie mit <strong>4× Deuterium (S2) + 2× Helium-3 (S3)</strong> wieder füllen.</div>
              </div>
            </div>
            <div class="stepper-item">
              <span class="stepper-badge">4</span>
              <div class="stepper-body">
                <div class="stepper-title">Sprung-Verschleiß &amp; Kredit-Polster beachten</div>
                <div class="stepper-desc">Jeder Stargate-Sprung verursacht seit 0.7.0 nur noch <strong>10 % Verschleiß</strong> am Sprungantrieb (statt 20 %; reicht von Start bis Luytens Stern &amp; zurück). Wegen doppeltem Reparaturmaterial pro % kostet 1 Sprung inkl. Tank insgesamt ca. <strong>25.562 Cr</strong>.</div>
              </div>
            </div>
            <div class="stepper-item">
              <span class="stepper-badge">5</span>
              <div class="stepper-body">
                <div class="stepper-title">Schiffskauf im Zielsystem</div>
                <div class="stepper-desc">Nimm neben dem Rumpfpreis (<strong>1.475.300 Cr</strong> für Armadillo / GX3 / Moskva) direkt Credits für Module mit — ein neues Schiff legt ohne eingebauten Antrieb nicht ab!</div>
              </div>
            </div>
          </div>

          <div class="step-block">
            <h3>System-Verbindungen über das Stargate (0.7.x Sternenkarte)</h3>
            <div class="info-list">
              <div class="info-item">
                <div class="info-title">tau Ceti ↔ 40 Eridani B ↔ Sirius ↔ Alpha Centauri</div>
                <div class="info-desc"><strong>Sicher (PvE)</strong> · Kolonie-Systeme: <strong>40 Eridani B</strong> &amp; <strong>Sirius</strong> (inkl. Fabrik &amp; Deuterium)</div>
              </div>
              <div class="info-item">
                <div class="info-title">40 Eridani B / Sirius → Procyon → Austrini / Wolf 359</div>
                <div class="info-desc"><strong>Sicher (PvE)</strong> · Procyon: Helium-3, Moskva &amp; Märzbach-Bau (Kolonie nach Sirius umgezogen!) · Austrini &amp; Wolf 359: 3er-Dreadnought-Gebiete</div>
              </div>
              <div class="info-item">
                <div class="info-title">Austrini / Wolf 359 → epsilon Eridani → Luytens Stern</div>
                <div class="info-desc"><span class="neg"><strong>PvP-Zonen!</strong></span> Beide äußeren Systeme sind PvP-Gebiete (2× Kopfgeld, Hacking-Stationen &amp; High-End-Loot)</div>
              </div>
            </div>
            <div class="btn-group" style="margin-top:10px;">
              <button class="btn-mini accent-btn" id="btn-prog-goal-jump">Sprungantrieb I im Ziel-Rechner →</button>
              <button class="btn-mini" id="btn-prog-goal-tank">Sprungtank füllen berechnen →</button>
              <button class="btn-mini" id="btn-prog-open-warp">Warp &amp; Sprung-Rechner →</button>
              <button class="btn-mini" id="btn-prog-open-routes">Handelsrouten →</button>
            </div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-head">
            <h2>Welches Schiff nach der Weasel?</h2>
            <span class="badge green">S2 · S3 · Bau</span>
          </div>

          <div class="card-list">
            ${jumpCardData.map((c) => {
              const imgSrc = getImg(c.shipId);
              return `
                <div class="act-card">
                  <div class="ship-banner" style="margin-bottom:8px;">
                    ${imgSrc ? `<img class="ship-portrait" src="${esc(imgSrc)}" alt="${esc(c.title)}" loading="lazy" />` : ''}
                    <div class="ship-banner-body">
                      <div class="ship-banner-title">
                        <span>${esc(c.title)}</span>
                        <span class="tag ${c.badgeCls}">${esc(c.badge)}</span>
                      </div>
                      <div class="ship-banner-meta">${esc(c.meta)}</div>
                    </div>
                  </div>
                  <div class="muted">${esc(c.desc)}</div>
                  <div class="btn-group" style="margin-top:8px;">
                    <button class="btn-mini accent-btn" data-prog-ship="${esc(c.shipId)}">Fitting-Sim →</button>
                    ${c.presetId ? `<button class="btn-mini" data-prog-preset="${esc(c.presetId)}">${esc(c.presetLabel)}</button>` : ''}
                    ${c.goalItemId ? `<button class="btn-mini" id="btn-prog-goal-luxus">${esc(c.goalLabel)}</button>` : ''}
                  </div>
                </div>`;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    const btnJump = document.getElementById('btn-prog-goal-jump');
    if (btnJump) btnJump.addEventListener('click', () => ctx.openGoalItem('mod_jump_drive_1', 1));
    const btnTank = document.getElementById('btn-prog-goal-tank');
    if (btnTank) btnTank.addEventListener('click', () => ctx.openGoalItem('fuel_jump_tank', 1));
    const btnWarp = document.getElementById('btn-prog-open-warp');
    if (btnWarp) {
      btnWarp.addEventListener('click', () => {
        ctx.switchTab('fitting');
        ctx.switchFittingSubtab('warp');
      });
    }
    const btnRoutes = document.getElementById('btn-prog-open-routes');
    if (btnRoutes) {
      btnRoutes.addEventListener('click', () => {
        ctx.switchTab('market');
        if (ctx.switchMarketSubtab) ctx.switchMarketSubtab('routes');
      });
    }
    const btnLuxus = document.getElementById('btn-prog-goal-luxus');
    if (btnLuxus) btnLuxus.addEventListener('click', () => ctx.openGoalItem('hull_luxus', 1));

    el.querySelectorAll('[data-prog-ship]').forEach((btn) => {
      btn.addEventListener('click', () => ctx.openShipInFitting(btn.dataset.progShip));
    });
    el.querySelectorAll('[data-prog-preset]').forEach((btn) => {
      btn.addEventListener('click', () => ctx.loadFittingPreset(btn.dataset.progPreset));
    });
  }

  function renderAppHelpSection(ctx) {
    const el = document.getElementById('guide-apphelp-content');
    if (!el) return;

    const modeBanner = ctx.isNativeOverlay
      ? `<div class="alert-banner">
          <strong>Aktiver Modus: Windows-Overlay-App</strong> — Globale Hotkeys (<code>Alt+F8</code> Ein/Aus, <code>Alt+F9</code> Transparenz, <code>Alt+F10</code> Immer im Vordergrund) sowie der Live-Deckkraft-Slider (40–100 %) in der Statusleiste sind aktiv. Wichtig: Stelle in <em>SPACE GAME</em> unter Grafik <strong>Vollbild (randlos)</strong> oder <strong>Fenstermodus</strong> ein, damit Windows das Overlay über dem Spiel anzeigen kann!
        </div>`
      : `<div class="alert-banner">
          <strong>Aktiver Modus: Online-WebApp (optional, Browser)</strong> — Im normalen Browser können Tasten wie <code>Alt+F8</code> technisch <strong>nicht</strong> systemweit über dem Spiel abgefangen werden. Für das schwebende Overlay mit globalen Hotkeys &amp; Live-Deckkraft lade dir auf GitHub die eigenständige Windows-App <strong><code>SpaceGameCompanion.exe</code></strong> unter <em>Releases</em> herunter (keine Installation nötig).
        </div>`;

    el.innerHTML = `
      ${modeBanner}
      <div class="grid-2col">
        <div class="panel">
          <div class="panel-head">
            <h2>Overlay-App (.exe) vs. Online-WebApp</h2>
            <span class="badge">${ctx.isNativeOverlay ? 'Overlay aktiv' : 'WebApp aktiv'}</span>
          </div>

          <div class="table-wrap" style="max-height:none;">
            <table>
              <thead>
                <tr>
                  <th>Funktion</th>
                  <th>Windows-Overlay (<code>.exe</code>)</th>
                  <th>Online-WebApp (optional)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Start &amp; Voraussetzungen</strong></td>
                  <td class="pos"><code>SpaceGameCompanion.exe</code> (portabel, ohne Installer &amp; ohne .NET)</td>
                  <td>Sofort im Browser / Zweitmonitor / Handy</td>
                </tr>
                <tr>
                  <td><strong>Immer im Vordergrund (<code>Alt+F10</code>)</strong></td>
                  <td class="pos">Ja — schwebt über dem Spiel</td>
                  <td>Nein (Browser-Tab)</td>
                </tr>
                <tr>
                  <td><strong>Ein-/Ausblenden (<code>Alt+F8</code>)</strong></td>
                  <td class="pos">Ja — global auch im Spiel</td>
                  <td class="muted">Nein (Browser blockiert Hotkey)</td>
                </tr>
                <tr>
                  <td><strong>Transparenz (<code>Alt+F9</code>)</strong></td>
                  <td class="pos">Ja (Live-Slider 40–100 % &amp; <code>Alt+F9</code>)</td>
                  <td class="muted">Nein</td>
                </tr>
                <tr>
                  <td><strong>Schnellsuche (<code>Strg+K</code>)</strong></td>
                  <td>Ja (im Overlay-Fenster)</td>
                  <td>Ja (im Browser-Tab)</td>
                </tr>
                <tr>
                  <td><strong>Datenspeicherung</strong></td>
                  <td>Lokal in der Overlay-App</td>
                  <td>Lokal im Browser</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="step-block">
            <h3>Overlay-App einrichten &amp; wenn <code>Alt+F8</code> nicht reagiert</h3>
            <div class="stepper-list">
              <div class="stepper-item">
                <span class="stepper-badge">1</span>
                <div class="stepper-body">
                  <div class="stepper-title">Spiel auf „Vollbild (randlos)“ oder „Fenster“ stellen</div>
                  <div class="stepper-desc">In <em>SPACE GAME</em> unter Grafik <strong>kein</strong> exklusives Vollbild nutzen — exklusives Vollbild verdeckt jedes Windows-Overlay und fängt <code>Alt+F8</code> ab.</div>
                </div>
              </div>
              <div class="stepper-item">
                <span class="stepper-badge">2</span>
                <div class="stepper-body">
                  <div class="stepper-title"><code>SpaceGameCompanion.exe</code> herunterladen &amp; starten</div>
                  <div class="stepper-desc">Unter GitHub <strong>Releases</strong> laden und direkt per Doppelklick starten (kein .NET-Install, kein Entpacken, kein <code>cmd.exe</code> nötig). Falls Windows SmartScreen warnt: <em>„Weitere Informationen → Trotzdem ausführen“</em> (Open-Source-Fan-Tool ohne kostenpflichtige Signatur).</div>
                </div>
              </div>
              <div class="stepper-item">
                <span class="stepper-badge">3</span>
                <div class="stepper-body">
                  <div class="stepper-title">Tray-Icon &amp; Hotkey-Konflikte prüfen</div>
                  <div class="stepper-desc">Unten rechts in der Windows-Taskleiste erscheint das gelbe Companion-Symbol (Rechtsklick-Menü steuert <code>Alt+F8</code>, <code>Alt+F9</code>, <code>Alt+F10</code> &amp; Deckkraft auch ohne Hotkey). Belegt NVIDIA/AMD/Discord <code>Alt+F8</code> oder läuft das Spiel als Admin, <code>SpaceGameCompanion.exe</code> ebenfalls als Admin starten.</div>
                </div>
              </div>
            </div>
            <div class="btn-group" style="margin-top:10px;">
              <a class="btn-mini accent-btn" style="text-decoration:none;border-radius:6px;display:inline-flex;align-items:center;" href="https://github.com/OvelAlla/spacegame-credit-companion/releases/latest" target="_blank" rel="noopener noreferrer">Windows-Overlay (.exe) laden ↗</a>
              <a class="btn-mini" style="text-decoration:none;border-radius:6px;display:inline-flex;align-items:center;" href="https://github.com/OvelAlla/spacegame-credit-companion/discussions" target="_blank" rel="noopener noreferrer">Community-Loadouts (Forum) ↗</a>
            </div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-head">
            <h2>Wie funktioniert der Credit Companion?</h2>
            <span class="badge">Bedienung</span>
          </div>

          <div class="stepper-list">
            <div class="stepper-item">
              <span class="stepper-badge">1</span>
              <div class="stepper-body">
                <div class="stepper-title">Status-Leiste oben (einklappbar)</div>
                <div class="stepper-desc">Klick auf <code>S1: tau Ceti | ... Cr | Lager: 100 %</code> öffnet System, Credits, Marktlager-Stand und den Live-<strong>Overlay-Deckkraft-Slider (40 % – 100 %)</strong> — alle Rechner aktualisieren sich sofort live.</div>
              </div>
            </div>
            <div class="stepper-item">
              <span class="stepper-badge">2</span>
              <div class="stepper-body">
                <div class="stepper-title">Beste Wege &amp; Chargen-Check</div>
                <div class="stepper-desc">Wähle dein Schiff, die Anzahl Laser (bis zu allen High-Slots, z. B. 4× bei der Moskva) und Reserve-m³ — die App warnt vor halben Abbau-Zyklen und Restplatz.</div>
              </div>
            </div>
            <div class="stepper-item">
              <span class="stepper-badge">3</span>
              <div class="stepper-body">
                <div class="stepper-title">Fitting-Sim, Loadouts &amp; Route-Timer</div>
                <div class="stepper-desc">Stelle im <em>Fitting-Sim</em> CPU/Powergrid/Strom-stabile Schiffe zusammen, speichere sie lokal (inkl. JSON-Export/-Import) und miss über die Stoppuhr im Header deine echten <code>Cr/h</code> je Loadout.</div>
              </div>
            </div>
            <div class="stepper-item">
              <span class="stepper-badge">4</span>
              <div class="stepper-body">
                <div class="stepper-title">Alle 9 Module &amp; Schnellsuche (<code>Strg+K</code>)</div>
                <div class="stepper-desc">Einsteiger · Beste Wege · Optimierer · Markt &amp; Routen · Fitting-Sim · Ziel-Rechner · Timer &amp; OBS · Kolonie · PvE-Kampf. Mit <code>Strg+K</code> springst du zu jedem Item, Modul oder Schiff.</div>
              </div>
            </div>
          </div>

          <div class="step-block">
            <h3>Direkt loslegen</h3>
            <div class="btn-group">
              <button class="btn-mini accent-btn" data-apphelp-tab="paths">Beste Wege →</button>
              <button class="btn-mini" data-apphelp-tab="fitting">Fitting-Sim →</button>
              <button class="btn-mini" data-apphelp-tab="market">Markt &amp; Routen →</button>
              <button class="btn-mini" data-apphelp-tab="timers">Timer &amp; OBS →</button>
            </div>
            <div class="muted" style="margin-top:8px;">
              Alle Spieldaten, Checklisten, Loadouts und Timer bleiben komplett lokal bei dir gespeichert — kein Eingriff in den Spielclient.
            </div>
          </div>
        </div>
      </div>
    `;

    el.querySelectorAll('[data-apphelp-tab]').forEach((btn) => {
      btn.addEventListener('click', () => ctx.switchTab(btn.dataset.apphelpTab));
    });
  }

  function renderBasicsSection(ctx) {
    const { fmtCr, esc } = ctx;
    const el = document.getElementById('guide-basics-content');
    if (!el) return;

    const lenses = ['part_focus_lens', 'part_focus_lens_hard', 'part_focus_lens_precision']
      .map((id) => DATA.items[id])
      .filter(Boolean);

    const startSteps = [
      { n: 1, title: 'Start', desc: 'Matsushima bei Händler <strong>Kessler</strong> (tau Ceti) kaufen' },
      { n: 2, title: 'Tanken', desc: 'Sprit kaufen &amp; direkt aus dem Stationsinventar <strong>TANKEN</strong> (+ Reserve in Fracht)' },
      { n: 3, title: 'Silikat', desc: 'Zum Silikatgürtel warpen → abbauen → Bordschmelze (Silizium, O₂, Alu)' },
      { n: 4, title: 'Treibstoff', desc: 'Kohlenstoffgürtel → aus Kohlenstoff + Sauerstoff eigenen Sprit bauen; Schlacke per Rechtsklick abwerfen' },
      { n: 5, title: 'Solarzelle I', desc: 'Oberste Priorität: 18 Photozellen, 30 Silizium, 12 Eisen' },
      { n: 6, title: 'Fracht +33 %', desc: 'FE1 (13.500 Cr). <strong>CPU-Limit:</strong> Mit Solar I + FE1 sind <strong>37 / 38 CPU</strong> voll!' },
      { n: 7, title: 'Upgrade', desc: 'Zwischenschritt <strong>Tyr (65k) / Maulwurf (73,8k) / Argonaut (100k)</strong> oder direkt auf die <strong>Weasel (500.000 Cr)</strong> sparen' }
    ];

    el.innerHTML = `
      <div class="grid-2col">
        <div class="panel">
          <div class="panel-head">
            <h2>Erste Schritte (tau Ceti)</h2>
            <span class="badge">Startguide</span>
          </div>
          <div class="step-block no-divider">
            <h3>Empfohlener Ablauf der ersten Stunden</h3>
            <div class="stepper-list">
              ${startSteps.map((st) => `
                <div class="stepper-item">
                  <span class="stepper-badge">${st.n}</span>
                  <div class="stepper-body">
                    <div class="stepper-title">${st.title}</div>
                    <div class="stepper-desc">${st.desc}</div>
                  </div>
                </div>`).join('')}
            </div>
          </div>

          <div class="step-block">
            <h3>Typische Anfänger-Fallen &amp; Schiffsverlust</h3>
            <div class="cargo-warn-box">
              <strong>Strom-Falle beim Abbau:</strong> Bergbaulaser I (90 kW) + Schmelze an Bord I (60 kW) = <strong>150 kW</strong>. Antrieb I liefert bei Vollschub nur <strong>120 kW</strong> → Batterie läuft im Stillstand oder Dauerbetrieb leer! Lösung: Im Orbit mit Schub minen &amp; schnellstmöglich Solarzelle I bauen.
            </div>
            <div class="info-list" style="margin-top:8px;">
              <div class="info-item">
                <div class="info-title">Bei Zerstörung</div>
                <div class="info-desc">Schiff, eingebaute Module &amp; Fracht sind weg — Stationsinventar bleibt erhalten!</div>
              </div>
              <div class="info-item">
                <div class="info-title">Nach Respawn</div>
                <div class="info-desc">Wachst im Klonpod auf → kostenloses Space-Taxi bringt dich zur Hauptstation</div>
              </div>
              <div class="info-item">
                <div class="info-title">Notgroschen-Job</div>
                <div class="info-desc">In der <strong>Waschanlage</strong> (Hauptstation) Schiffe putzen = <strong>50 Cr/Schiff</strong> (Tageslimit)</div>
              </div>
            </div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-head">
            <h2>Steuerung, Hotkeys &amp; Fokuslinsen</h2>
            <span class="badge">Praxis</span>
          </div>
          <div class="step-block no-divider">
            <h3>Flug, Übersicht &amp; Abbau</h3>
            <div class="info-list">
              <div class="info-item">
                <div class="info-title">Freier Raum</div>
                <div class="info-desc"><strong>Doppelklick</strong> fliegt in diese Richtung</div>
              </div>
              <div class="info-item">
                <div class="info-title">Schub (unten Mitte)</div>
                <div class="info-desc"><code>−</code> / <code>+</code> regeln Tempo · <strong>STOPP</strong> bremst ab</div>
              </div>
              <div class="info-item">
                <div class="info-title">Übersicht-Reiter</div>
                <div class="info-desc"><code>ORTE</code> · <code>ASTEROIDEN</code> · <code>BAUWERKE</code> · <code>KISTEN</code></div>
              </div>
              <div class="info-item">
                <div class="info-title">Asteroid minen</div>
                <div class="info-desc"><strong>AUFSCHALTEN</strong> → <code>9.000 m</code> (Laser I: 10 km) → <strong>ORBIT</strong> oder <strong>ABSTAND</strong></div>
              </div>
              <div class="info-item">
                <div class="info-title">Waffengruppe 1</div>
                <div class="info-desc"><code>F1</code> aktiviert Laser/Waffe · Status &amp; Linsen im Waffen-Fenster</div>
              </div>
              <div class="info-item">
                <div class="info-title">Auto-Stopp (0.6.1)</div>
                <div class="info-desc">Verschwindet ein Asteroid beim Orbit/Abbau, stoppt das Schiff automatisch</div>
              </div>
              <div class="info-item">
                <div class="info-title">Schrottschneider</div>
                <div class="info-desc">Leuchtende Nähte mit <strong>gehaltener linker Maustaste</strong> abfahren → Lootkiste in der Mitte!</div>
              </div>
            </div>
          </div>

          <div class="step-block">
            <h3>Fokuslinsen-Vergleich (immer Ersatz mitnehmen!)</h3>
            ${lenses.map((l) => `
              <div class="step-line">
                <span><strong>${esc(l.name)}</strong></span>
                <span>${l.lensCycles} Zyklen · Ertrag <strong>${l.lensYield}×</strong> · ${fmtCr(l.basePrice)}</span>
              </div>`).join('')}
            <div class="muted" style="margin-top:6px;">
              Jeder Zyklus (30 s) verbraucht 1 Ladung. Ist die Linse leer, lädt der Laser automatisch aus dem Frachtraum nach — ohne Ersatz kein Abbau!
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderEnergySection(ctx) {
    const { fmtCr, esc } = ctx;
    const el = document.getElementById('guide-energy-content');
    if (!el) return;

    const harnesses = Object.values(DATA.modules)
      .filter((m) => m.slot === 'harness')
      .sort((a, b) => (a.attributes?.harness_throughput || 0) - (b.attributes?.harness_throughput || 0));

    const consumers = [
      { name: 'Bordsysteme Grundlast (Matsushima / Weasel / GX3)', kw: '8 / 12 / 18 kW (immer an)' },
      { name: 'Bergbaulaser I / II', kw: `${DATA.modules.mod_mining_laser_1?.attributes?.mining_laser_draw || 90} / ${DATA.modules.mod_mining_laser_2?.attributes?.mining_laser_draw || 140} kW` },
      { name: 'Schmelze an Bord I / Schrottschneider', kw: '60 / 100 kW (+25 % beim Schneiden)' },
      { name: 'Ionenkanone I / II / Langrohr', kw: `${DATA.modules.mod_ion_cannon_1?.weapon?.power_draw || 60} / ${DATA.modules.mod_ion_cannon_2?.weapon?.power_draw || 75} / ${DATA.modules.mod_ion_cannon_long?.weapon?.power_draw || 110} kW` },
      { name: 'Deflektor-Härter / Nachbrenner', kw: `${DATA.modules.mod_deflector_hardener?.active?.draw_kw || 60} / ${DATA.modules.mod_afterburner?.active?.draw_kw || 80} kW` },
      { name: 'Nanitenreparatur / Deflektor-Nachlader (Puls)', kw: `${DATA.modules.mod_nanite_repair?.active?.draw_kw || 150} / ${DATA.modules.mod_deflector_recharger?.active?.draw_kw || 250} kW` }
    ];

    el.innerHTML = `
      <div class="emergency-grid">
        <div class="emergency-card warn">
          <h3>NOTFALL 1: Kessler rufen (Tank/Akku leer)</h3>
          <p>Erste <strong>3 Besuche kostenlos</strong>, danach Gebühr. <strong>WICHTIG: Kessler kommt NUR in tau Ceti!</strong> Vor Verlassen des Startsystems unbedingt Solarzelle I &amp; Reservesprit einpacken.</p>
        </div>
        <div class="emergency-card red">
          <h3>NOTFALL 2: Warp-Socket auf 0 %</h3>
          <p>Du kannst nicht mehr warpen? <strong>Im All abmelden</strong> und mindestens <strong>5 Minuten</strong> warten → dein Schiff wird automatisch zur <strong>nächsten Werft</strong> geschleppt (Stand 0.6.1-alpha).</p>
        </div>
        <div class="emergency-card ice">
          <h3>NOTFALL 3: Blackout (0 % Batterie)</h3>
          <p>Helfer zapft im Fenster <em>Energie &amp; Treibstoff</em> <code>1 kWh</code> ab (mind. 1/5 bleibt im eigenen Akku), übergibt via <em>Fracht geben</em> → Empfänger klickt <strong>⚡ LADEN</strong>.</p>
        </div>
        <div class="emergency-card">
          <h3>HILFE &amp; NEUE MECHANIKEN (0.7.3-alpha)</h3>
          <p><strong>WASD-Kurssteuerung:</strong> <code>W/S/A/D</code> verschiebt die Kursmarke (<code>Alt</code> = 3× schneller). <strong>Warp-Notsignal:</strong> Bei 0 % Warp-Socket Notsignal in den Lokal-Chat senden; Helfer reparieren mit Warp-Reparaturmodul auf 15 %.</p>
        </div>
      </div>

      <div class="grid-2col" style="margin-top:12px;">
        <div class="panel">
          <div class="panel-head">
            <h2>4-Komponenten-Strommodell &amp; Formel</h2>
            <span class="badge">Technik</span>
          </div>
          <div class="step-block no-divider">
            <h3>Quellen &amp; Speicher</h3>
            <div class="info-list">
              <div class="info-item">
                <div class="info-title">Dynamo (nur bei Schub)</div>
                <div class="info-desc"><strong>120 / 180 / 200 kW</strong> (Antrieb I / II / Sprung)</div>
              </div>
              <div class="info-item">
                <div class="info-title">Schiffs-Dynamo-Bonus</div>
                <div class="info-desc">Weasel <strong>+40 %</strong> (168 kW mit AN1) · Moskva <strong>+80 %</strong></div>
              </div>
              <div class="info-item">
                <div class="info-title">Dynamo-Regler (Low-Slot)</div>
                <div class="info-desc">+15 % Dynamo-Leistung · Andocken lädt Batterie</div>
              </div>
              <div class="info-item">
                <div class="info-title">Solarzelle I</div>
                <div class="info-desc"><strong>120 kW @ 1 AU</strong> (auch bei 0 Schub &amp; Blackout; sinkt bei größerer AU!)</div>
              </div>
              <div class="info-item">
                <div class="info-title">Batterie I / Batterie II</div>
                <div class="info-desc"><strong>3 kWh / 8 kWh</strong> (Prognose im ENERGIE-Fenster)</div>
              </div>
            </div>
          </div>

          <div class="step-block">
            <h3>Kabelbaum-Formel (Gleichzeitiger Betrieb)</h3>
            <div class="muted" style="margin-bottom:6px;">
              Der Kabelbaum erzeugt keinen Strom, sondern begrenzt den max. gleichzeitigen Verbrauch:
            </div>
            <code>(Grundlast + laufende Verbraucher) × (1 + Verlust) ≤ Durchsatz</code>
            <div class="step-line" style="margin-top:8px;"><span>Matsushima-Beispiel (S I: 175 kW, 8 %):</span><span class="pos">(8 + 90 + 60) × 1,08 ≈ 171 kW ✓</span></div>
            <div class="muted" style="margin-top:6px;">
              <strong>Wichtig:</strong> CPU &amp; Netzleistung legen fest, was <em>eingebaut</em> werden darf · Kabelbaum &amp; Batterie bestimmen, was <em>gleichzeitig an</em> sein darf!
            </div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-head">
            <h2>Kabelbäume &amp; Verbraucher (kW)</h2>
            <button class="btn-mini accent-btn" id="btn-energy-open-fit">Im Fitting-Sim testen →</button>
          </div>
          <div class="step-block no-divider">
            <h3>Alle Kabelbäume (Energieverstärker: +25 % Durchsatz)</h3>
            ${harnesses.map((h) => `
              <div class="step-line">
                <span><strong>${esc(h.name)}</strong> (${h.cpu} CPU / ${h.powergrid} PG)</span>
                <span><strong>${h.attributes.harness_throughput} kW</strong> · ${Math.round(h.attributes.harness_loss * 100)} % Verlust · ${fmtCr(DATA.items[h.id]?.basePrice || 0)}</span>
              </div>`).join('')}
          </div>
          <div class="step-block">
            <h3>Wichtigste Verbraucher im Überblick</h3>
            ${consumers.map((c) => `
              <div class="step-line"><span>${esc(c.name)}</span><strong>${esc(c.kw)}</strong></div>`).join('')}
          </div>
        </div>
      </div>
    `;

    const openFitBtn = document.getElementById('btn-energy-open-fit');
    if (openFitBtn) {
      openFitBtn.addEventListener('click', () => {
        ctx.switchTab('fitting');
        ctx.switchFittingSubtab('config');
      });
    }
  }

  function renderAtlasSection(ctx) {
    const { fmtCr, esc } = ctx;
    const el = document.getElementById('guide-atlas-content');
    if (!el) return;

    const systemsList = Object.values(DATA.systems || {});
    const exclusiveBySys = {};
    for (const r of DATA.recipes || []) {
      if (Array.isArray(r.systems)) {
        for (const sId of r.systems) {
          if (!exclusiveBySys[sId]) exclusiveBySys[sId] = [];
          exclusiveBySys[sId].push(r);
        }
      }
    }

    el.innerHTML = `
      <div class="atlas-grid">
        ${systemsList.map((s, idx) => {
          const soldShips = DATA.ships.filter((sh) => Calc.isItemSoldAtSystem(sh.id, s.id));
          const ores = (s.oreSites || []).map((o) => o.oreName);
          const uniqueOres = [...new Set(ores)];
          const excl = exclusiveBySys[s.id] || [];
          const colonyCount = excl.filter((r) => r.id.startsWith('build_bld_')).length;
          const otherExcl = excl.filter((r) => !r.id.startsWith('build_bld_')).map((r) => r.name);
          if (colonyCount > 0) otherExcl.push(`${colonyCount} Kolonie-Bausätze (Fabrik)`);

          return `
            <div class="act-card ${s.pvp ? 'card-pvp' : ''}">
              <div class="act-top">
                <div class="act-title">S${idx + 1}: ${esc(s.name)}</div>
                <span class="badge ${s.pvp ? 'red' : 'green'}">${s.pvp ? 'PvP + 2× Kopfgeld' : 'Sicher (PvE)'}</span>
              </div>
              <div class="step-line"><span>Erzvorkommen:</span><span>${esc(uniqueOres.join(', ') || 'Keine')}</span></div>
              <div class="step-line"><span>Schrottfelder:</span><span>${s.scrapFieldsCount || 0} Feld(er) · Warp-Rep.: ${s.warpRepairPerPercent || 130} Cr/%</span></div>
              <div class="step-line"><span>Schiffe in Werft:</span><strong>${esc(soldShips.map((sh) => sh.name).join(', ') || 'Nur Bauplan/Märzbach')}</strong></div>
              ${otherExcl.length > 0 ? `<div class="step-line"><span>Exklusive Rezepte:</span><span class="pos">${esc(otherExcl.join(', '))}</span></div>` : ''}
            </div>`;
        }).join('')}
      </div>

      <div class="panel" style="margin-top:12px;">
        <div class="panel-head">
          <h2>Alle 6 Schiffe im Direktvergleich</h2>
          <span class="muted">inkl. versteckter Dynamo-Faktoren &amp; Grundlast</span>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Schiff (Rolle)</th>
                <th class="num">Werftpreis</th>
                <th class="num">Fracht</th>
                <th class="num">Tank</th>
                <th>Slots H/M/L</th>
                <th class="num">CPU / PG</th>
                <th class="num">Dynamo / Grundl.</th>
                <th>Aktion</th>
              </tr>
            </thead>
            <tbody>
              ${DATA.ships.map((s) => {
                const sl = s.slots || {};
                const hml = `${(sl.high || []).length}/${(sl.mid || []).length}/${(sl.low || []).length} (${sl.harness || 'S'})`;
                const dynPct = Math.round(((s.dynamoHullFactor || 1) - 1) * 100);
                const imgSrc = ctx.getShipImageSrc ? ctx.getShipImageSrc(s.id) : '';
                return `
                  <tr>
                    <td>
                      <div class="ship-cell">
                        ${imgSrc ? `<img class="ship-thumb" src="${esc(imgSrc)}" alt="${esc(s.name)}" loading="lazy" />` : ''}
                        <div><strong>${esc(s.name)}</strong><br><span class="muted">${esc(s.role)}</span></div>
                      </div>
                    </td>
                    <td class="num">${fmtCr(s.price)}</td>
                    <td class="num"><strong>${s.cargoCapacity.toLocaleString('de-DE')} m³</strong></td>
                    <td class="num">${s.fuelCapacity || 0} E</td>
                    <td>${esc(hml)}</td>
                    <td class="num">${s.cpu} / ${s.powergrid}</td>
                    <td class="num">${dynPct > 0 ? `+${dynPct} %` : '100 %'} · ${s.idleDraw || 8} kW</td>
                    <td><button class="btn-mini accent-btn" data-open-ship="${esc(s.id)}">Fitting-Sim →</button></td>
                  </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    el.querySelectorAll('[data-open-ship]').forEach((btn) => {
      btn.addEventListener('click', () => ctx.openShipInFitting(btn.dataset.openShip));
    });
  }

  function renderGuide(ctx) {
    renderWeaselSection(ctx);
    renderProgressionSection(ctx);
    renderAppHelpSection(ctx);
    renderBasicsSection(ctx);
    renderEnergySection(ctx);
    renderAtlasSection(ctx);
  }

  // ---------- 2. FITTING SUBTABS: MODULVERGLEICH & WARP-RECHNER ----------

  function initFittingSubtabsAndTools(ctx) {
    const { state, saveState, esc } = ctx;

    document.querySelectorAll('[data-fit-subtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ctx.switchFittingSubtab(btn.dataset.fitSubtab);
      });
    });
    ctx.switchFittingSubtab(state.activeFittingSubtab || 'config');

    // Module comparison controls
    const modSearch = document.getElementById('mod-comp-search');
    const modSlot = document.getElementById('mod-comp-slot');
    if (modSearch) {
      modSearch.value = state.modCompSearch || '';
      modSearch.addEventListener('input', (e) => {
        state.modCompSearch = e.target.value;
        saveState();
        renderModuleComparison(ctx);
      });
    }
    if (modSlot) {
      modSlot.value = state.modCompSlot || 'all';
      modSlot.addEventListener('change', (e) => {
        state.modCompSlot = e.target.value;
        saveState();
        renderModuleComparison(ctx);
      });
    }

    // Warp calculator controls
    const warpShipSel = document.getElementById('warp-ship');
    if (warpShipSel) {
      warpShipSel.innerHTML = DATA.ships.map((s) => `<option value="${esc(s.id)}">${esc(s.name)} (${s.fuelCapacity} E Tank)</option>`).join('');
      warpShipSel.value = state.warpShipId || state.shipId || 'hull_starter_utility';
      warpShipSel.addEventListener('change', (e) => {
        state.warpShipId = e.target.value;
        saveState();
        renderWarpCalculator(ctx);
      });
    }

    const warpDistInp = document.getElementById('warp-dist-au');
    if (warpDistInp) {
      warpDistInp.value = String(state.warpDistAu || 2.5);
      warpDistInp.addEventListener('input', (e) => {
        state.warpDistAu = Number(e.target.value) || 2.5;
        saveState();
        renderWarpCalculator(ctx);
      });
    }

    document.querySelectorAll('[data-warp-au]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.warpDistAu = Number(btn.dataset.warpAu) || 2.5;
        if (warpDistInp) warpDistInp.value = String(state.warpDistAu);
        saveState();
        renderWarpCalculator(ctx);
      });
    });

    const warpRtCb = document.getElementById('warp-roundtrip');
    if (warpRtCb) {
      warpRtCb.checked = state.warpRoundTrip !== false;
      warpRtCb.addEventListener('change', (e) => {
        state.warpRoundTrip = e.target.checked;
        saveState();
        renderWarpCalculator(ctx);
      });
    }

    const warpJumpsInp = document.getElementById('warp-jumps');
    if (warpJumpsInp) {
      warpJumpsInp.value = String(state.warpJumps || 0);
      warpJumpsInp.addEventListener('input', (e) => {
        state.warpJumps = Math.max(0, Math.min(10, Math.floor(Number(e.target.value) || 0)));
        saveState();
        renderWarpCalculator(ctx);
      });
    }
  }

  function renderModuleComparison(ctx) {
    const { state, fmtCr, esc } = ctx;
    const wrap = document.getElementById('mod-comp-table-wrap');
    if (!wrap) return;

    const slot = state.modCompSlot || 'all';
    const q = (state.modCompSearch || '').trim().toLowerCase();
    const list = Calc.getModuleComparisonList(slot).filter((m) => {
      if (!q) return true;
      const en = Calc.getEnglishItemName(m.id);
      return `${m.name} ${en} ${m.short} ${m.summary} ${SLOT_LABELS[m.slot] || m.slot}`.toLowerCase().includes(q);
    });

    wrap.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>Modul</th>
            <th>Slot / Gr.</th>
            <th class="num">CPU / PG</th>
            <th class="num">kW / DPS</th>
            <th>Effekt &amp; Kennwerte</th>
            <th class="num">Grundpreis</th>
            <th>Bauen</th>
          </tr>
        </thead>
        <tbody>
          ${list.map((m) => `
            <tr>
              <td><strong>${esc(m.name)}</strong> <span class="muted">(${esc(m.short)})</span></td>
              <td>${esc(SLOT_LABELS[m.slot] || m.slot)} (${esc(m.size)})</td>
              <td class="num">${m.cpu} / ${m.powergrid}</td>
              <td class="num">${m.powerDrawKw ? `${m.powerDrawKw} kW` : '0 kW'}${m.dps ? `<br><span class="pos">${m.dps} DPS</span>` : ''}</td>
              <td>${esc(m.summary)}</td>
              <td class="num">${m.basePrice > 0 ? fmtCr(m.basePrice) : '—'}</td>
              <td><button class="btn-mini accent-btn" data-mod-goal="${esc(m.id)}">Bauen →</button></td>
            </tr>`).join('')}
        </tbody>
      </table>
    `;

    wrap.querySelectorAll('[data-mod-goal]').forEach((btn) => {
      btn.addEventListener('click', () => ctx.openGoalItem(btn.dataset.modGoal, 1));
    });
  }

  function renderWarpCalculator(ctx) {
    const { state, fmtCr, esc } = ctx;
    const lblDist = document.getElementById('lbl-warp-dist');
    const dist = Math.max(0.1, Number(state.warpDistAu || 2.5));
    if (lblDist) lblDist.textContent = dist.toFixed(1).replace('.', ',') + ' AU';

    const grid = document.getElementById('warp-compare-grid');
    if (!grid) return;

    const shipId = state.warpShipId || state.shipId || 'hull_starter_utility';
    const res = Calc.calculateWarpAndJump({
      shipId,
      systemId: state.systemId,
      distAu: dist,
      roundTrip: state.warpRoundTrip !== false,
      jumps: state.warpJumps || 0,
      stockRatio: state.stockRatio
    });

    grid.innerHTML = res.drives.map((d) => `
      <div class="act-card ${d.fitsShip ? 'card-fit-ok' : 'card-fit-bad'}">
        <div class="act-top">
          <div class="act-title">${esc(d.name)}</div>
          <span class="badge ${d.fitsShip ? 'green' : 'red'}">${d.fitsShip ? `Passt in ${esc(res.shipName)}` : 'Zu groß!'}</span>
        </div>
        ${d.fitNote ? `<div class="cargo-warn-box" style="margin-bottom:6px;">${esc(d.fitNote)}</div>` : ''}
        <div class="step-line"><span>Flug / Dynamo / Warp:</span><strong>${d.maxVelocity} m/s · ${d.dynamoEffectiveKw} kW · ${d.warpSpeedAu} AU/s</strong></div>
        <div class="step-line"><span>Warp-Dauer (einfach):</span><span>${d.warpTimeOneWaySec} s (${d.warpCalcSec} s Berechnung)</span></div>
        <div class="step-line"><span>Treibstoffbedarf:</span><strong class="${d.fitsInTank ? 'pos' : 'neg'}">${d.warpFuel} / ${res.fuelCapacity} E ${d.fitsInTank ? '✓' : '(Tank reicht nicht!)'}</strong></div>
        <div class="step-line"><span>Max. Reichweite je Tank (einfach):</span><span>~${d.maxOneWayAuPerTank} AU</span></div>
        <div class="step-line"><span>Warp-Socket-Verschleiß:</span><span class="amber">${d.warpWearPct} % (${fmtCr(d.repairCostCr)} @ ${res.repairPerPct} Cr/%)</span></div>
        ${d.isJumpDrive ? `
          <div class="step-line"><span>Interstellare Sprünge (${res.jumps}×):</span><span>${d.jumpWearPct} % Sprung-Verschl. · ${d.jumpTanksNeeded} Sprungtank(s)</span></div>
          <div class="step-line"><span>Sprungkosten (Tank + Rep.):</span><span class="amber">${fmtCr(d.jumpCostCr)}</span></div>
        ` : ''}
        <div class="step-line" style="margin-top:4px;border-top:1px solid var(--border);padding-top:4px;">
          <span>Gesamtkosten (${res.roundTrip ? 'Hin+Rück' : 'Einfach'}):</span>
          <strong class="ice">${fmtCr(d.totalTripCostCr)}</strong>
        </div>
      </div>
    `).join('');
  }

  // ---------- 3. GLOBALE SCHNELLSUCHE (STRG+K) ----------

  function buildSearchIndex() {
    const entries = [
      { kind: 'App-Hilfe', label: 'WebApp vs. Download-Overlay (Alt+F8, Vollbild randlos, Anleitung)', keywords: 'overlay webapp alt f8 f9 f10 hotkey vollbild randlos fenster download anleitung hilfe funktioniert nicht', action: { type: 'guide', sub: 'apphelp' } },
      { kind: 'Guide', label: 'Road to Weasel (9-Schritte-Checkliste & Kampf-Fit)', keywords: 'road to weasel einsteiger checkliste kampf fit anfaenger', action: { type: 'guide', sub: 'weasel' } },
      { kind: 'Guide', label: 'Nach der Weasel: Sprungantrieb, Stargate & nächste Schiffe', keywords: 'nach der weasel sprungantrieb sprungtank stargate sprung armadillo gx3 moskva märzbach kaufen procyon eridani weiter', action: { type: 'guide', sub: 'progression' } },
      { kind: 'Guide', label: 'Notfall: Kessler rufen (nur tau Ceti!)', keywords: 'notfall kessler rufen treibstoff tank leer rettung hilfe', action: { type: 'guide', sub: 'energy' } },
      { kind: 'Guide', label: 'Notfall: Blackout / Batterie leer / ⚡ LADEN', keywords: 'blackout batterie leer energie abzapfen strom notfall', action: { type: 'guide', sub: 'energy' } },
      { kind: 'Guide', label: 'Notfall: Warp-Socket auf 0 % (5 Min. Logout-Schlepp)', keywords: 'warp socket 0 prozent abschleppen werft ausloggen', action: { type: 'guide', sub: 'energy' } },
      { kind: 'Guide', label: 'Erste Schritte, Steuerung & Hotkeys (F1, Doppelklick, Orbit)', keywords: 'erste schritte steuerung hotkey f1 orbit abstand aufschalten schrottschneider', action: { type: 'guide', sub: 'basics' } },
      { kind: 'Guide', label: 'Waschanlage Nebenjob (50 Cr/Schiff)', keywords: 'waschanlage putzen nebenjob notgroschen credits', action: { type: 'guide', sub: 'basics' } },
      { kind: 'Guide', label: 'Kabelbaum-Formel & Strom-Falle', keywords: 'kabelbaum stromfalle durchsatz verlust dynamo solar', action: { type: 'guide', sub: 'energy' } },
      { kind: 'Guide', label: 'Fokuslinsen Vergleich (Normal / Hart / Präzision)', keywords: 'fokuslinse harte präzisionslinse linsen zyklen abbau', action: { type: 'guide', sub: 'basics' } },
      { kind: 'Guide', label: 'System-Atlas (tau Ceti, 40 Eridani B, Procyon, epsilon Eridani)', keywords: 'systeme atlas erz werft deuterium kolonie pvp märzbach', action: { type: 'guide', sub: 'atlas' } },
      { kind: 'Rechner', label: 'Warp & Sprungantrieb-Rechner', keywords: 'warp sprungantrieb tank treibstoff verschleiss reparatur au', action: { type: 'fit_sub', sub: 'warp' } },
      { kind: 'Rechner', label: 'Zeit-Planer: Was schaffe ich in X Minuten?', keywords: 'zeit planer x minuten produktionsplaner hangar beschaffen zeitfenster', action: { type: 'goal_sub', sub: 'time' } },
      { kind: 'Minigame', label: 'Pocket Battle: Pixel-Schiffskampf & Win Streak', keywords: 'pocket battle minigame spiel pokemon kampf streak top list pixel schiff', action: { type: 'tab', tab: 'battle' } },
      { kind: 'Einstellung', label: 'App-Theme Farbauswahl (Gelb / Lila / Blau / Rot)', keywords: 'theme farbe gelb lila verse blau mechanic rot medic design', action: { type: 'open_theme' } },
      { kind: 'Planer', label: 'Kolonie Layout-Builder (Gangknoten, Gangstücke, Idee: Robnex)', keywords: 'kolonie layout builder gangknoten gangstueck gangnetz robnex 35 solar', action: { type: 'col_sub', sub: 'layout' } }
    ];

    for (const s of DATA.ships || []) {
      const enShip = Calc.getEnglishItemName(s.id);
      entries.push({
        kind: 'Schiff',
        label: `${s.name} (${s.cargoCapacity} m³, ${s.cpu} CPU)`,
        keywords: `schiff ship ${s.name} ${enShip} ${s.role} ${s.id}`.toLowerCase(),
        action: { type: 'ship', id: s.id }
      });
    }

    for (const m of Object.values(DATA.modules || {})) {
      const enMod = Calc.getEnglishItemName(m.id);
      const enLabel = enMod && enMod.toLowerCase() !== m.name.toLowerCase() ? ` · ${enMod}` : '';
      entries.push({
        kind: 'Modul',
        label: `${m.name}${enLabel} (${SLOT_LABELS[m.slot] || m.slot}, ${m.cpu} CPU)`,
        keywords: `modul module ${m.name} ${enMod} ${m.short} ${m.slot} ${m.id}`.toLowerCase(),
        action: { type: 'module', name: m.name }
      });
    }

    for (const it of Object.values(DATA.items || {})) {
      if (!it || it.id === 'credits' || it.id === 'energy' || it.group.startsWith('Schiffe') || DATA.modules[it.id]) continue;
      const enIt = Calc.getEnglishItemName(it.id);
      const enLabel = enIt && enIt.toLowerCase() !== it.name.toLowerCase() ? ` · ${enIt}` : '';
      entries.push({
        kind: 'Item',
        label: `${it.name}${enLabel} (${it.group})`,
        keywords: `item ${it.name} ${enIt} ${it.group} ${it.id}`.toLowerCase(),
        action: { type: 'item', id: it.id }
      });
    }

    for (const r of DATA.recipes || []) {
      const biParts = [...Object.keys(r.inputs || {}), ...Object.keys(r.outputs || {})]
        .filter((k) => k !== 'credits')
        .map((k) => `${DATA.items[k]?.name || ''} ${Calc.getEnglishItemName(k)}`);
      entries.push({
        kind: 'Rezept',
        label: r.name,
        keywords: `rezept recipe crafting ${r.name} ${biParts.join(' ')} ${r.id}`.toLowerCase(),
        action: { type: 'recipe', name: r.name }
      });
    }

    for (const c of DATA.combatSites || []) {
      entries.push({
        kind: 'PvE/PvP',
        label: `${c.name} (${c.systemName})`,
        keywords: `kampf pve pvp wellen ${c.name} ${c.systemName}`.toLowerCase(),
        action: { type: 'combat', id: c.id }
      });
    }

    return entries;
  }

  function initGlobalSearch(ctx) {
    const modal = document.getElementById('global-search-modal');
    const inp = document.getElementById('global-search-input');
    const resultsEl = document.getElementById('global-search-results');
    const btnOpen = document.getElementById('btn-global-search');
    const btnClose = document.getElementById('btn-global-search-close');
    if (!modal || !inp || !resultsEl) return;

    const index = buildSearchIndex();
    let currentMatches = [];

    const closeModal = () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    };

    const runAction = (entry) => {
      if (!entry) return;
      closeModal();
      const a = entry.action;
      if (a.type === 'guide') {
        ctx.switchTab('guide');
        ctx.switchGuideSubtab(a.sub);
      } else if (a.type === 'fit_sub') {
        ctx.switchTab('fitting');
        ctx.switchFittingSubtab(a.sub);
      } else if (a.type === 'goal_sub') {
        ctx.switchTab('goal');
        if (typeof ctx.switchGoalSubtab === 'function') ctx.switchGoalSubtab(a.sub);
      } else if (a.type === 'tab') {
        ctx.switchTab(a.tab);
      } else if (a.type === 'open_theme') {
        const tb = document.getElementById('btn-theme-picker');
        if (tb) tb.click();
      } else if (a.type === 'col_sub') {
        ctx.switchTab('colony');
        if (typeof ctx.switchColonySubtab === 'function') ctx.switchColonySubtab(a.sub);
      } else if (a.type === 'ship') {
        ctx.openShipInFitting(a.id);
      } else if (a.type === 'module') {
        ctx.state.modCompSlot = 'all';
        ctx.state.modCompSearch = a.name;
        const slotSel = document.getElementById('mod-comp-slot');
        const searchInp = document.getElementById('mod-comp-search');
        if (slotSel) slotSel.value = 'all';
        if (searchInp) searchInp.value = a.name;
        ctx.saveState();
        ctx.switchTab('fitting');
        ctx.switchFittingSubtab('modules');
        renderModuleComparison(ctx);
      } else if (a.type === 'item') {
        ctx.openMarketItem(a.id);
      } else if (a.type === 'recipe') {
        ctx.openRecipeSearch(a.name);
      } else if (a.type === 'combat') {
        ctx.openCombatSite(a.id);
      }
    };

    const renderMatches = (query) => {
      const q = (query || '').trim().toLowerCase();
      currentMatches = (q
        ? index.filter((e) => e.label.toLowerCase().includes(q) || e.keywords.includes(q))
        : index.slice(0, 12)
      ).slice(0, 16);

      if (currentMatches.length === 0) {
        resultsEl.innerHTML = '<div class="muted" style="padding:10px;">Keine Treffer gefunden.</div>';
        return;
      }

      resultsEl.innerHTML = currentMatches.map((m, i) => `
        <button class="search-result-row" data-sr-idx="${i}">
          <span class="tag">${ctx.esc(m.kind)}</span>
          <span class="search-res-label">${ctx.esc(m.label)}</span>
        </button>`).join('');

      resultsEl.querySelectorAll('[data-sr-idx]').forEach((btn) => {
        btn.addEventListener('click', () => runAction(currentMatches[Number(btn.dataset.srIdx)]));
      });
    };

    const openModal = () => {
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      inp.value = '';
      renderMatches('');
      setTimeout(() => inp.focus(), 10);
    };

    if (btnOpen) btnOpen.addEventListener('click', openModal);
    if (btnClose) btnClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    inp.addEventListener('input', (e) => renderMatches(e.target.value));
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && currentMatches.length > 0) {
        e.preventDefault();
        runAction(currentMatches[0]);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (modal.classList.contains('open')) closeModal();
        else openModal();
      } else if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeModal();
      }
    });
  }

  root.SpaceGameGuideUI = {
    initGuideUI,
    renderGuide,
    initFittingSubtabsAndTools,
    renderModuleComparison,
    renderWarpCalculator,
    initGlobalSearch
  };
})(window);

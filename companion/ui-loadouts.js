// Gespeicherte Fitting-Loadouts (lokal), Header Route-Timer & Loadout-Statistiken
// Zukunftssicheres Schema vorbereitet fuer spaeteren Export/Online-Loadout-Abgleich.

(function (root) {
  'use strict';

  const DATA = root.SPACE_GAME_DATA;
  const Calc = root.SpaceGameCalc;

  const ROLE_LABELS = {
    mining: 'Bergbau',
    scrap: 'Schrott',
    trade: 'Handel',
    combat: 'Kampf',
    allround: 'Allround'
  };

  function fmtStopwatch(ms) {
    const totalSec = Math.max(0, Math.floor((ms || 0) / 1000));
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    const mmss = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    return h > 0 ? `${h}:${mmss}` : mmss;
  }

  function getElapsedMs(timer) {
    if (!timer || !timer.running) return 0;
    const base = Number(timer.accumulatedMs || 0);
    if (timer.paused || !timer.startedAt) return base;
    return base + Math.max(0, Date.now() - Number(timer.startedAt));
  }

  function downloadJson(filename, payload) {
    const sig = (Calc && typeof Calc.getProvenanceSignature === 'function') ? Calc.getProvenanceSignature() : null;
    const stamped = (payload && typeof payload === 'object' && !Array.isArray(payload))
      ? {
          generator: 'SPACE GAME Credit Companion by ' + (sig?.author || 'Quiq Aerospace'),
          buildId: sig?.build || 'QA-SG-0612-7F3A91',
          ...payload
        }
      : payload;
    const blob = new Blob([JSON.stringify(stamped, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function getAllLoadoutChoices(state) {
    const userList = (Array.isArray(state.savedLoadouts) ? state.savedLoadouts : []).map((lo) => ({
      ...lo,
      isPreset: false
    }));
    const presets = (Calc.getFittingPresets() || []).map((p) => ({
      schemaVersion: 1,
      id: 'preset_' + p.id,
      name: `${p.name} (Vorlage)`,
      roleTag: p.id.includes('combat') || p.id.includes('pve') ? 'combat' : (p.id.includes('scrap') ? 'scrap' : (p.id.includes('hauler') ? 'trade' : 'mining')),
      shipId: p.shipId,
      fitting: p.fitting,
      source: 'preset',
      verified: true,
      isPreset: true
    }));
    return [...userList, ...presets];
  }

  function resolveLoadout(state, loadoutId) {
    const all = getAllLoadoutChoices(state);
    return all.find((x) => x.id === loadoutId) || all[0] || {
      id: 'fallback_matsushima',
      name: 'Matsushima (Aktuell)',
      roleTag: 'allround',
      shipId: state.fitShipId || state.shipId || 'hull_starter_utility',
      fitting: state.fitting || {}
    };
  }

  function openQuickRouteBar() {
    const bar = document.getElementById('quick-route-bar');
    const btn = document.getElementById('btn-header-timer');
    if (bar) {
      bar.classList.add('open');
      bar.setAttribute('aria-hidden', 'false');
    }
    if (btn) btn.setAttribute('aria-expanded', 'true');
  }

  function toggleQuickRouteBar() {
    const bar = document.getElementById('quick-route-bar');
    const btn = document.getElementById('btn-header-timer');
    if (!bar) return;
    const isOpen = bar.classList.toggle('open');
    bar.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    if (btn) btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }

  // ---------- 1. INIT & EVENTS ----------

  function initLoadoutsAndRouteTimer(ctx) {
    const { state, saveState } = ctx;

    // Timer subtabs inside #tab-timers
    document.querySelectorAll('[data-timer-subtab]').forEach((btn) => {
      btn.addEventListener('click', () => ctx.switchTimerSubtab(btn.dataset.timerSubtab));
    });
    ctx.switchTimerSubtab(state.activeTimerSubtab || 'routes');

    // Header Timer Button
    const btnHeaderTimer = document.getElementById('btn-header-timer');
    if (btnHeaderTimer) {
      btnHeaderTimer.addEventListener('click', () => {
        toggleQuickRouteBar();
        renderRouteTimerUI(ctx);
      });
    }

    const btnOpenStats = document.getElementById('btn-rt-open-stats');
    if (btnOpenStats) {
      btnOpenStats.addEventListener('click', () => {
        ctx.switchTab('timers');
        ctx.switchTimerSubtab('routes');
      });
    }

    const btnNewLoadout = document.getElementById('btn-rt-new-loadout');
    if (btnNewLoadout) {
      btnNewLoadout.addEventListener('click', () => {
        ctx.switchTab('fitting');
        ctx.switchFittingSubtab('config');
        const nameInp = document.getElementById('fit-loadout-name');
        if (nameInp) setTimeout(() => nameInp.focus(), 20);
      });
    }

    // Fitting-Sim: Save / Export / Import Loadouts
    const btnSaveLo = document.getElementById('btn-fit-save-loadout');
    if (btnSaveLo) {
      btnSaveLo.addEventListener('click', () => {
        const nameInp = document.getElementById('fit-loadout-name');
        const roleSel = document.getElementById('fit-loadout-role');
        const ship = DATA.ships.find((s) => s.id === state.fitShipId) || DATA.ships[0];
        const roleTag = roleSel ? roleSel.value : 'mining';
        const rawName = (nameInp ? nameInp.value : '').trim();
        const name = rawName || `${ship.name} (${ROLE_LABELS[roleTag] || roleTag})`;
        const nowIso = new Date().toISOString();

        if (!Array.isArray(state.savedLoadouts)) state.savedLoadouts = [];
        const existing = state.savedLoadouts.find((x) => x.name.toLowerCase() === name.toLowerCase());
        let savedObj;
        if (existing) {
          existing.roleTag = roleTag;
          existing.shipId = state.fitShipId;
          existing.fitting = JSON.parse(JSON.stringify(state.fitting || {}));
          existing.gameVersion = DATA.meta?.gameVersion || '0.6.1-alpha';
          existing.updatedAt = nowIso;
          savedObj = existing;
        } else {
          savedObj = {
            schemaVersion: 1,
            id: 'lo_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
            name,
            roleTag,
            shipId: state.fitShipId,
            fitting: JSON.parse(JSON.stringify(state.fitting || {})),
            source: 'local',
            verified: false,
            gameVersion: DATA.meta?.gameVersion || '0.6.1-alpha',
            createdAt: nowIso,
            updatedAt: nowIso
          };
          state.savedLoadouts.unshift(savedObj);
        }

        if (nameInp) nameInp.value = savedObj.name;
        state.activeLoadoutId = savedObj.id;
        saveState();
        renderSavedLoadouts(ctx);
        renderRouteTimerUI(ctx);
        renderRouteStats(ctx);
      });
    }

    const btnExportLo = document.getElementById('btn-fit-export-loadouts');
    if (btnExportLo) {
      btnExportLo.addEventListener('click', () => {
        downloadJson('spacegame-loadouts.json', {
          schemaVersion: 1,
          gameVersion: DATA.meta?.gameVersion || '0.6.1-alpha',
          exportedAt: new Date().toISOString(),
          loadouts: state.savedLoadouts || []
        });
      });
    }

    const btnImportLo = document.getElementById('btn-fit-import-loadouts');
    const fileImpLo = document.getElementById('fit-import-file');
    if (btnImportLo && fileImpLo) {
      btnImportLo.addEventListener('click', () => fileImpLo.click());
      fileImpLo.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || '{}'));
            const list = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.loadouts) ? parsed.loadouts : []);
            if (!Array.isArray(state.savedLoadouts)) state.savedLoadouts = [];
            for (const lo of list) {
              if (!lo || !lo.shipId || !lo.fitting || !DATA.ships.some((s) => s.id === lo.shipId)) continue;
              const dup = state.savedLoadouts.find((x) => x.id === lo.id);
              const entry = {
                schemaVersion: 1,
                id: dup ? ('lo_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6)) : (lo.id || 'lo_' + Date.now()),
                name: String(lo.name || 'Importiertes Loadout').slice(0, 60),
                roleTag: ROLE_LABELS[lo.roleTag] ? lo.roleTag : 'allround',
                shipId: lo.shipId,
                fitting: lo.fitting,
                source: lo.source === 'verified' ? 'verified' : 'imported',
                verified: Boolean(lo.verified),
                gameVersion: lo.gameVersion || DATA.meta?.gameVersion || '0.6.1-alpha',
                createdAt: lo.createdAt || new Date().toISOString(),
                updatedAt: new Date().toISOString()
              };
              state.savedLoadouts.unshift(entry);
            }
            saveState();
            ctx.renderAll();
          } catch {}
          fileImpLo.value = '';
        };
        reader.readAsText(file);
      });
    }

    // Route Timer Controls
    const rtLoadoutSel = document.getElementById('rt-loadout-select');
    if (rtLoadoutSel) {
      rtLoadoutSel.addEventListener('change', (e) => {
        state.activeLoadoutId = e.target.value;
        if (state.activeRouteTimer) {
          state.activeRouteTimer.loadoutId = state.activeLoadoutId;
        }
        saveState();
      });
    }

    const rtRouteInp = document.getElementById('rt-route-name');
    if (rtRouteInp) {
      rtRouteInp.addEventListener('input', (e) => {
        if (state.activeRouteTimer) {
          state.activeRouteTimer.routeName = e.target.value;
          saveState();
        }
      });
    }

    const btnRtStart = document.getElementById('btn-rt-start');
    if (btnRtStart) {
      btnRtStart.addEventListener('click', () => {
        const routeName = rtRouteInp ? rtRouteInp.value.trim() : '';
        state.activeRouteTimer = {
          running: true,
          paused: false,
          finishing: false,
          startedAt: Date.now(),
          accumulatedMs: 0,
          loadoutId: (rtLoadoutSel && rtLoadoutSel.value) || state.activeLoadoutId || 'preset_matsushima_miner',
          routeName,
          systemId: state.systemId,
          startCredits: Number(state.credits || 0)
        };
        saveState();
        renderRouteTimerUI(ctx);
        tickRouteTimer(ctx);
      });
    }

    const btnRtPause = document.getElementById('btn-rt-pause');
    if (btnRtPause) {
      btnRtPause.addEventListener('click', () => {
        const t = state.activeRouteTimer;
        if (!t || !t.running) return;
        if (!t.paused) {
          t.accumulatedMs = getElapsedMs(t);
          t.paused = true;
          t.startedAt = null;
        } else {
          t.startedAt = Date.now();
          t.paused = false;
        }
        saveState();
        renderRouteTimerUI(ctx);
        tickRouteTimer(ctx);
      });
    }

    const btnRtFinish = document.getElementById('btn-rt-finish');
    const earnedInp = document.getElementById('rt-earned-credits');
    const addCreditsCb = document.getElementById('rt-add-to-credits');
    if (btnRtFinish) {
      btnRtFinish.addEventListener('click', () => {
        const t = state.activeRouteTimer;
        if (!t || !t.running) return;
        if (!t.paused) {
          t.accumulatedMs = getElapsedMs(t);
          t.paused = true;
          t.startedAt = null;
        }
        t.finishing = true;
        saveState();

        const diff = Math.max(0, Number(state.credits || 0) - Number(t.startCredits || 0));
        if (earnedInp) earnedInp.value = String(diff > 0 ? diff : 0);
        if (addCreditsCb) addCreditsCb.checked = diff === 0;

        renderRouteTimerUI(ctx);
        tickRouteTimer(ctx);
        if (earnedInp) setTimeout(() => earnedInp.focus(), 10);
      });
    }

    const btnRtCancel = document.getElementById('btn-rt-cancel');
    if (btnRtCancel) {
      btnRtCancel.addEventListener('click', () => {
        state.activeRouteTimer = null;
        saveState();
        renderRouteTimerUI(ctx);
        tickRouteTimer(ctx);
      });
    }

    const btnRtCalcDelta = document.getElementById('btn-rt-calc-delta');
    if (btnRtCalcDelta) {
      btnRtCalcDelta.addEventListener('click', () => {
        const t = state.activeRouteTimer;
        const diff = t ? Math.max(0, Number(state.credits || 0) - Number(t.startCredits || 0)) : 0;
        if (earnedInp) earnedInp.value = String(diff);
        if (addCreditsCb) addCreditsCb.checked = false;
        tickRouteTimer(ctx);
      });
    }

    if (earnedInp) {
      earnedInp.addEventListener('input', () => tickRouteTimer(ctx));
    }

    const btnRtResumeEdit = document.getElementById('btn-rt-resume-edit');
    if (btnRtResumeEdit) {
      btnRtResumeEdit.addEventListener('click', () => {
        const t = state.activeRouteTimer;
        if (!t || !t.running) return;
        t.finishing = false;
        t.paused = false;
        t.startedAt = Date.now();
        saveState();
        renderRouteTimerUI(ctx);
        tickRouteTimer(ctx);
      });
    }

    const btnRtSaveRun = document.getElementById('btn-rt-save-run');
    if (btnRtSaveRun) {
      btnRtSaveRun.addEventListener('click', () => {
        const t = state.activeRouteTimer;
        if (!t || !t.running) return;

        const durationSec = Math.max(1, Math.round(getElapsedMs(t) / 1000));
        const earnedCredits = Math.max(0, Math.round(Number(earnedInp ? earnedInp.value : 0) || 0));
        const crPerHour = Math.round((earnedCredits / durationSec) * 3600);
        const lo = resolveLoadout(state, t.loadoutId || state.activeLoadoutId);
        const ship = DATA.ships.find((s) => s.id === lo.shipId);
        const routeName = ((rtRouteInp ? rtRouteInp.value : '') || t.routeName || '').trim() || 'Freie Tour';

        if (!Array.isArray(state.routeRuns)) state.routeRuns = [];
        state.routeRuns.unshift({
          schemaVersion: 1,
          id: 'run_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
          loadoutId: lo.id,
          loadoutName: lo.name,
          shipId: lo.shipId,
          shipName: ship ? ship.name : lo.shipId,
          roleTag: lo.roleTag || 'allround',
          routeName,
          systemId: t.systemId || state.systemId,
          durationSec,
          earnedCredits,
          crPerHour,
          finishedAt: new Date().toISOString()
        });

        if (addCreditsCb && addCreditsCb.checked && earnedCredits > 0) {
          state.credits = Math.max(0, Number(state.credits || 0) + earnedCredits);
          const cfgCr = document.getElementById('cfg-credits');
          if (cfgCr) cfgCr.value = state.credits;
        }

        state.obsRate = crPerHour;
        state.activeRouteTimer = null;
        saveState();
        ctx.renderAll();
        tickRouteTimer(ctx);
      });
    }

    // Route Stats Filter / Export / Clear
    const statsFilter = document.getElementById('rt-stats-filter');
    if (statsFilter) {
      statsFilter.addEventListener('change', (e) => {
        state.statsFilterLoadoutId = e.target.value || 'all';
        saveState();
        renderRouteStats(ctx);
      });
    }

    const btnExportRuns = document.getElementById('btn-rt-export-runs');
    if (btnExportRuns) {
      btnExportRuns.addEventListener('click', () => {
        downloadJson('spacegame-route-runs.json', {
          schemaVersion: 1,
          gameVersion: DATA.meta?.gameVersion || '0.6.1-alpha',
          exportedAt: new Date().toISOString(),
          runs: state.routeRuns || []
        });
      });
    }

    const btnClearRuns = document.getElementById('btn-rt-clear-runs');
    if (btnClearRuns) {
      btnClearRuns.addEventListener('click', () => {
        state.routeRuns = [];
        saveState();
        renderSavedLoadouts(ctx);
        renderRouteStats(ctx);
      });
    }
  }

  // ---------- 2. SAVED LOADOUTS IN FITTING-SIM ----------

  function renderSavedLoadouts(ctx) {
    const { state, saveState, fmtDur, esc } = ctx;
    const container = document.getElementById('fit-saved-loadouts');
    if (!container) return;

    const list = Array.isArray(state.savedLoadouts) ? state.savedLoadouts : [];
    if (list.length === 0) {
      container.innerHTML = '<div class="muted">Noch keine eigenen Loadouts gespeichert. Stelle unten ein Fitting zusammen, vergib oben einen Namen und klicke „Speichern“.</div>';
      return;
    }

    const stats = Calc.computeLoadoutStats(state.routeRuns || [], list, DATA);
    const statMap = {};
    for (const s of stats.byLoadout) statMap[s.loadoutId] = s;

    container.innerHTML = list.map((lo) => {
      const ship = DATA.ships.find((s) => s.id === lo.shipId);
      const st = statMap[lo.id];
      const evalRes = Calc.evaluateFitting(lo.shipId, lo.fitting, { auDistance: state.fitAu || 1.5 }, DATA);
      const isSelectedForTimer = state.activeLoadoutId === lo.id;
      const runInfo = st && st.runCount > 0
        ? `<span class="pos">${st.runCount} Run(s) · Ø ${st.avgCrPerHour.toLocaleString('de-DE')} Cr/h</span>`
        : '<span class="muted">0 Runs gemessen</span>';

      const shipImg = ctx.getShipImageSrc ? ctx.getShipImageSrc(lo.shipId) : '';
      return `
        <div class="act-card ${isSelectedForTimer ? 'best' : ''}">
          <div class="act-top">
            <div class="road-title-wrap">
              ${shipImg ? `<img class="ship-thumb sm" src="${esc(shipImg)}" alt="" aria-hidden="true" loading="lazy" />` : ''}
              <div class="act-title">${esc(lo.name)}</div>
            </div>
            <span class="tag ${lo.verified ? 'good' : 'warn'}">${esc(ROLE_LABELS[lo.roleTag] || lo.roleTag)}</span>
          </div>
          <div class="act-sub">${esc(ship?.name || lo.shipId)} · ${evalRes.cargoCapacity} m³ · ${evalRes.totalDps} DPS · ${runInfo}</div>
          <div class="btn-group" style="margin-top:6px;">
            <button class="btn-mini" data-lo-load="${esc(lo.id)}">Laden</button>
            <button class="btn-mini accent-btn" data-lo-paths="${esc(lo.id)}">→ Beste Wege</button>
            <button class="btn-mini accent-btn" data-lo-timer="${esc(lo.id)}">▶ Timer</button>
            <button class="btn-mini danger" data-lo-del="${esc(lo.id)}" title="Loadout löschen">×</button>
          </div>
        </div>
      `;
    }).join('');

    container.querySelectorAll('[data-lo-load]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lo = (state.savedLoadouts || []).find((x) => x.id === btn.dataset.loLoad);
        if (!lo) return;
        state.fitShipId = lo.shipId;
        state.fitting = JSON.parse(JSON.stringify(lo.fitting || {}));
        const shipSel = document.getElementById('fit-ship');
        const nameInp = document.getElementById('fit-loadout-name');
        const roleSel = document.getElementById('fit-loadout-role');
        if (shipSel) shipSel.value = lo.shipId;
        if (nameInp) nameInp.value = lo.name;
        if (roleSel && lo.roleTag) roleSel.value = lo.roleTag;
        saveState();
        if (root.SpaceGameExtraUI) root.SpaceGameExtraUI.renderFitting(ctx);
      });
    });

    container.querySelectorAll('[data-lo-paths]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lo = (state.savedLoadouts || []).find((x) => x.id === btn.dataset.loPaths);
        if (lo) ctx.applyLoadoutToBestPaths(lo.shipId, lo.fitting);
      });
    });

    container.querySelectorAll('[data-lo-timer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeLoadoutId = btn.dataset.loTimer;
        saveState();
        renderSavedLoadouts(ctx);
        renderRouteTimerUI(ctx);
        openQuickRouteBar();
        const routeInp = document.getElementById('rt-route-name');
        if (routeInp) setTimeout(() => routeInp.focus(), 20);
      });
    });

    container.querySelectorAll('[data-lo-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.loDel;
        state.savedLoadouts = (state.savedLoadouts || []).filter((x) => x.id !== id);
        if (state.activeLoadoutId === id) state.activeLoadoutId = 'preset_matsushima_miner';
        saveState();
        ctx.renderAll();
      });
    });
  }

  // ---------- 3. ROUTE TIMER BAR & LIVE TICK ----------

  function populateRouteSuggestions(state) {
    const dl = document.getElementById('rt-route-suggestions');
    if (!dl) return;
    const sys = DATA.systems[state.systemId] || DATA.systems.system_1;
    const suggestions = [];
    for (const o of sys.oreSites || []) {
      suggestions.push(`${o.oreName} → Raffinerie`);
      suggestions.push(`${o.oreName} (Bord-Schmelze)`);
    }
    if ((sys.scrapFieldsCount || 0) > 0) {
      suggestions.push('Schrottfeld (Großteile + Loot)');
      suggestions.push('Rohschrott einsaugen');
    }
    suggestions.push('Handelsroute (Systemsprung)', 'PvE-Kampfgebiet');

    dl.innerHTML = [...new Set(suggestions)].map((s) => `<option value="${s.replace(/"/g, '&quot;')}"></option>`).join('');
  }

  function renderRouteTimerUI(ctx) {
    const { state, esc } = ctx;
    const sel = document.getElementById('rt-loadout-select');
    const choices = getAllLoadoutChoices(state);

    if (sel) {
      const targetId = state.activeRouteTimer?.loadoutId || state.activeLoadoutId || (choices[0] && choices[0].id) || '';
      sel.innerHTML = choices.map((c) => {
        const ship = DATA.ships.find((s) => s.id === c.shipId);
        return `<option value="${esc(c.id)}">${esc(c.name)} [${esc(ship?.name || c.shipId)}]</option>`;
      }).join('');
      if (choices.some((c) => c.id === targetId)) {
        sel.value = targetId;
        state.activeLoadoutId = targetId;
      }
    }

    populateRouteSuggestions(state);

    const t = state.activeRouteTimer;
    const routeInp = document.getElementById('rt-route-name');
    if (routeInp && t && t.routeName && document.activeElement !== routeInp) {
      routeInp.value = t.routeName;
    }

    const isRunning = Boolean(t && t.running);
    const isPaused = Boolean(t && t.paused);
    const isFinishing = Boolean(t && t.finishing);

    const btnStart = document.getElementById('btn-rt-start');
    const btnPause = document.getElementById('btn-rt-pause');
    const btnFinish = document.getElementById('btn-rt-finish');
    const btnCancel = document.getElementById('btn-rt-cancel');
    const finishBox = document.getElementById('rt-finish-box');

    if (btnStart) btnStart.style.display = isRunning ? 'none' : '';
    if (btnPause) {
      btnPause.style.display = isRunning && !isFinishing ? '' : 'none';
      btnPause.textContent = isPaused ? '▶ Weiter' : '❚❚ Pause';
    }
    if (btnFinish) btnFinish.style.display = isRunning && !isFinishing ? '' : 'none';
    if (btnCancel) btnCancel.style.display = isRunning ? '' : 'none';
    if (finishBox) finishBox.style.display = isFinishing ? 'block' : 'none';

    tickRouteTimer(ctx);
  }

  function tickRouteTimer(ctx) {
    const state = ctx.state;
    const t = state.activeRouteTimer;
    const isRunning = Boolean(t && t.running);
    const isPaused = Boolean(t && t.paused);
    const elapsedMs = getElapsedMs(t);
    const clockStr = fmtStopwatch(elapsedMs);

    const btnHeader = document.getElementById('btn-header-timer');
    const badge = document.getElementById('header-timer-badge');
    const bar = document.getElementById('quick-route-bar');
    const rtClock = document.getElementById('rt-clock');

    if (rtClock) rtClock.textContent = clockStr;
    if (btnHeader) {
      btnHeader.classList.toggle('is-running', isRunning && !isPaused);
      btnHeader.classList.toggle('is-paused', isRunning && isPaused);
    }
    if (badge) {
      badge.textContent = isRunning ? (isPaused ? `${clockStr} ❚❚` : clockStr) : '';
    }
    if (bar) {
      bar.classList.toggle('is-running', isRunning);
    }

    if (t && t.finishing) {
      const preview = document.getElementById('rt-finish-preview');
      const earnedInp = document.getElementById('rt-earned-credits');
      if (preview && earnedInp) {
        const sec = Math.max(1, Math.round(elapsedMs / 1000));
        const cr = Math.max(0, Math.round(Number(earnedInp.value) || 0));
        const rate = Math.round((cr / sec) * 3600);
        preview.textContent = `Dauer: ${ctx.fmtDur(sec)} → ${rate.toLocaleString('de-DE')} Cr/h`;
      }
    }
  }

  // ---------- 4. ROUTE & LOADOUT STATISTICS TAB ----------

  function renderRouteStats(ctx) {
    const { state, saveState, fmtCr, fmtDur, esc } = ctx;
    const statsEl = document.getElementById('rt-loadout-stats-panel');
    const filterEl = document.getElementById('rt-stats-filter');
    const historyEl = document.getElementById('rt-runs-history');
    if (!statsEl || !historyEl) return;

    const runs = Array.isArray(state.routeRuns) ? state.routeRuns : [];
    const allLoadouts = getAllLoadoutChoices(state);
    const stats = Calc.computeLoadoutStats(runs, state.savedLoadouts || [], DATA);

    const kpiHtml = `
      <div class="hero-kpis" style="margin-top:0;">
        <div class="kpi-box">
          <div class="kpi-label">Aufgezeichnete Runs</div>
          <div class="kpi-val">${stats.totalRuns}</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">Erspielt gesamt</div>
          <div class="kpi-val ice">${fmtCr(stats.totalCredits)}</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">Gesamtschnitt</div>
          <div class="kpi-val amber">${stats.overallCrPerHour.toLocaleString('de-DE')} Cr/h</div>
        </div>
      </div>
    `;

    const activeStats = stats.byLoadout.filter((b) => b.runCount > 0 || (state.savedLoadouts || []).some((l) => l.id === b.loadoutId));
    const cardsHtml = activeStats.length > 0
      ? `<div class="card-list">${activeStats.map((b, idx) => `
          <div class="act-card ${idx === 0 && b.runCount > 0 ? 'best' : ''}">
            <div class="act-top">
              <div class="act-title">${esc(b.loadoutName)} <span class="muted">(${esc(b.shipName)})</span></div>
              <div class="act-rate">${b.avgCrPerHour.toLocaleString('de-DE')} Cr/h</div>
            </div>
            <div class="act-sub">
              ${b.runCount} Run(s) · Gesamt: ${fmtCr(b.totalCredits)} · Bestwert: ${b.bestCrPerHour.toLocaleString('de-DE')} Cr/h · Ø Dauer: ${fmtDur(b.avgDurationSec)}
            </div>
            ${b.routes.length > 0 ? `
              <div class="step-block" style="margin-top:6px;padding-top:6px;">
                ${b.routes.slice(0, 4).map((rt) => `
                  <div class="step-line">
                    <span>${esc(rt.routeName)} (${rt.runCount}×)</span>
                    <span class="pos">${rt.avgCrPerHour.toLocaleString('de-DE')} Cr/h</span>
                  </div>`).join('')}
              </div>` : ''}
            <div class="btn-group" style="margin-top:8px;">
              <button class="btn-mini accent-btn" data-stat-timer="${esc(b.loadoutId)}">▶ Timer mit Loadout</button>
            </div>
          </div>
        `).join('')}</div>`
      : '<div class="muted">Noch keine gespeicherten Loadouts oder Runs. Starte oben rechts den Route-Timer oder speichere ein Loadout im Fitting-Sim!</div>';

    statsEl.innerHTML = kpiHtml + cardsHtml;

    statsEl.querySelectorAll('[data-stat-timer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeLoadoutId = btn.dataset.statTimer;
        saveState();
        renderRouteTimerUI(ctx);
        openQuickRouteBar();
      });
    });

    if (filterEl) {
      const seenIds = new Set();
      const opts = [{ id: 'all', label: `Alle Loadouts (${runs.length} Runs)` }];
      for (const b of stats.byLoadout) {
        if (!seenIds.has(b.loadoutId) && (b.runCount > 0 || allLoadouts.some((l) => l.id === b.loadoutId))) {
          seenIds.add(b.loadoutId);
          opts.push({ id: b.loadoutId, label: `${b.loadoutName} (${b.runCount})` });
        }
      }
      filterEl.innerHTML = opts.map((o) => `<option value="${esc(o.id)}">${esc(o.label)}</option>`).join('');
      const chosenFilter = state.statsFilterLoadoutId || 'all';
      filterEl.value = seenIds.has(chosenFilter) ? chosenFilter : 'all';
    }

    const activeFilter = filterEl ? filterEl.value : 'all';
    const filteredRuns = activeFilter === 'all' ? runs : runs.filter((r) => r.loadoutId === activeFilter);

    if (filteredRuns.length === 0) {
      historyEl.innerHTML = '<div class="muted">Noch keine Routen-Runs für diesen Filter aufgezeichnet.</div>';
    } else {
      historyEl.innerHTML = filteredRuns.slice(0, 40).map((r) => {
        const dt = r.finishedAt ? new Date(r.finishedAt) : null;
        const dateStr = dt && !isNaN(dt.getTime())
          ? `${String(dt.getDate()).padStart(2, '0')}.${String(dt.getMonth() + 1).padStart(2, '0')}. ${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`
          : '';
        const sysName = DATA.systems[r.systemId]?.name || r.systemId || '';
        return `
          <div class="act-card">
            <div class="act-top">
              <div class="act-title">${esc(r.routeName)}</div>
              <div class="act-rate">${Number(r.crPerHour || 0).toLocaleString('de-DE')} Cr/h</div>
            </div>
            <div class="act-sub">
              ${esc(r.loadoutName)} (${esc(r.shipName)}) · ${esc(sysName)} · ${fmtDur(r.durationSec)} · +${fmtCr(r.earnedCredits)}${dateStr ? ' · ' + esc(dateStr) : ''}
            </div>
            <div class="btn-group">
              <button class="btn-mini danger" data-del-run="${esc(r.id)}">Eintrag löschen</button>
            </div>
          </div>
        `;
      }).join('');

      historyEl.querySelectorAll('[data-del-run]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.routeRuns = (state.routeRuns || []).filter((r) => r.id !== btn.dataset.delRun);
          saveState();
          renderSavedLoadouts(ctx);
          renderRouteStats(ctx);
        });
      });
    }
  }

  root.SpaceGameLoadoutsUI = {
    initLoadoutsAndRouteTimer,
    renderSavedLoadouts,
    renderRouteTimerUI,
    renderRouteStats,
    tickRouteTimer
  };
})(window);

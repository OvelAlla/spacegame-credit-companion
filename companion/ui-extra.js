// Extended UI modules for SPACE GAME Credit Companion:
// Fitting-Sim, Ziel-Rechner, Timer/Session/OBS, Kolonie, PvE-Kampf, Marktlage-Flags & Countdowns.

(function (root) {
  'use strict';

  const DATA = root.SPACE_GAME_DATA;
  const Calc = root.SpaceGameCalc;

  let audioCtx = null;
  function ensureAudio() {
    try {
      const AC = root.AudioContext || root.webkitAudioContext;
      if (!AC) return null;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch {
      return null;
    }
  }

  function playChime() {
    const ctx = ensureAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const tones = [660, 880, 1100];
      tones.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.11);
        gain.gain.setValueAtTime(0.001, now + i * 0.11);
        gain.gain.exponentialRampToValueAtTime(0.11, now + i * 0.11 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.11 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.11);
        osc.stop(now + i * 0.11 + 0.36);
      });
    } catch {}
  }

  function fmtCountdown(ms) {
    if (ms <= 0) return 'Aktiv!';
    const totalSec = Math.floor(ms / 1000);
    const d = Math.floor(totalSec / 86400);
    const h = Math.floor((totalSec % 86400) / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    const hms = `${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
    return d > 0 ? `${d}T ${hms}` : hms;
  }

  function getNextWeeklyResetMs(nowDate) {
    const now = nowDate || new Date();
    const target = new Date(now.getTime());
    // Tuesday = 2
    const day = target.getDay();
    let addDays = (2 - day + 7) % 7;
    target.setDate(target.getDate() + addDays);
    target.setHours(11, 0, 0, 0);
    if (target.getTime() <= now.getTime()) {
      target.setDate(target.getDate() + 7);
    }
    return target.getTime() - now.getTime();
  }

  // ---------- 1. FITTING SIMULATOR ----------

  function applyDefaultFittingToState(shipId, state) {
    const ship = DATA.ships.find((s) => s.id === shipId);
    if (!ship) return;
    const sl = ship.slots || {};
    state.fitting = {
      drive: 'mod_drive_1',
      harness: sl.harness === 'L' ? 'mod_harness_l1' : (sl.harness === 'M' ? 'mod_harness_m1' : 'mod_harness_1'),
      high: new Array((sl.high || []).length).fill(null),
      mid: new Array((sl.mid || []).length).fill(null),
      low: new Array((sl.low || []).length).fill(null)
    };
    (ship.defaultFitting || []).forEach((mId) => {
      const m = DATA.modules[mId];
      if (!m) return;
      if (m.slot === 'drive') state.fitting.drive = mId;
      else if (m.slot === 'harness') state.fitting.harness = mId;
      else if (['high', 'mid', 'low'].includes(m.slot)) {
        const idx = state.fitting[m.slot].indexOf(null);
        if (idx >= 0) state.fitting[m.slot][idx] = mId;
      }
    });
  }

  function initFittingUI(ctx) {
    const { state, saveState, switchTab, esc } = ctx;

    const shipSel = document.getElementById('fit-ship');
    shipSel.innerHTML = DATA.ships.map((s) => `<option value="${esc(s.id)}">${esc(s.name)} (${s.cpu} CPU / ${s.powergrid} PG)</option>`).join('');
    shipSel.value = state.fitShipId;

    const presetsWrap = document.getElementById('fit-presets-wrap');
    const presets = Calc.getFittingPresets();
    presetsWrap.innerHTML = presets.map((p) => `<button class="item-chip" data-fit-preset="${esc(p.id)}" title="${esc(p.desc)}">${esc(p.name)}</button>`).join('');

    presetsWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-fit-preset]');
      if (!btn) return;
      ctx.loadFittingPreset(btn.dataset.fitPreset);
    });

    shipSel.addEventListener('change', (e) => {
      state.fitShipId = e.target.value;
      applyDefaultFittingToState(state.fitShipId, state);
      saveState();
      renderFitting(ctx);
    });

    const btnTiles = document.getElementById('btn-fit-mode-tiles');
    const btnSelect = document.getElementById('btn-fit-mode-select');
    if (btnTiles) {
      btnTiles.addEventListener('click', () => {
        state.fitLayoutMode = 'tiles';
        saveState();
        renderFitting(ctx);
      });
    }
    if (btnSelect) {
      btnSelect.addEventListener('click', () => {
        state.fitLayoutMode = 'select';
        saveState();
        renderFitting(ctx);
      });
    }

    const btnFactory = document.getElementById('btn-fit-factory');
    if (btnFactory) {
      btnFactory.addEventListener('click', () => {
        applyDefaultFittingToState(state.fitShipId, state);
        saveState();
        renderFitting(ctx);
      });
    }

    const btnClear = document.getElementById('btn-fit-clear');
    if (btnClear) {
      btnClear.addEventListener('click', () => {
        const ship = DATA.ships.find((s) => s.id === state.fitShipId);
        const sl = ship?.slots || {};
        state.fitting = {
          drive: state.fitting?.drive || 'mod_drive_1',
          harness: state.fitting?.harness || (sl.harness === 'L' ? 'mod_harness_l1' : (sl.harness === 'M' ? 'mod_harness_m1' : 'mod_harness_1')),
          high: new Array((sl.high || []).length).fill(null),
          mid: new Array((sl.mid || []).length).fill(null),
          low: new Array((sl.low || []).length).fill(null)
        };
        saveState();
        renderFitting(ctx);
      });
    }

    const auInput = document.getElementById('fit-au');
    auInput.value = String(state.fitAu || 1.5);
    document.getElementById('lbl-fit-au').textContent = (state.fitAu || 1.5).toFixed(1).replace('.', ',') + ' AU';
    auInput.addEventListener('input', (e) => {
      state.fitAu = Number(e.target.value) || 1.5;
      document.getElementById('lbl-fit-au').textContent = state.fitAu.toFixed(1).replace('.', ',') + ' AU';
      saveState();
      renderFittingStatsOnly(ctx);
    });

    document.getElementById('btn-fit-to-goal').addEventListener('click', () => {
      const res = Calc.evaluateFitting(state.fitShipId, state.fitting, {
        systemId: state.systemId,
        stockRatio: state.stockRatio,
        auDistance: state.fitAu
      });
      const targets = Object.entries(res.extraCounts || {}).map(([itemId, qty]) => ({ itemId, qty }));
      state.goalBatchTargets = targets.length > 0 ? targets : null;
      if (targets.length > 0) {
        state.goalItemId = targets[0].itemId;
        state.goalQty = targets[0].qty;
      }
      saveState();
      renderGoalCalculator(ctx);
      switchTab('goal');
    });

    const discordBtn = document.getElementById('btn-fit-discord-copy');
    if (discordBtn) {
      discordBtn.addEventListener('click', () => {
        const res = Calc.evaluateFitting(state.fitShipId, state.fitting, {
          systemId: state.systemId,
          stockRatio: state.stockRatio,
          auDistance: state.fitAu
        });
        const f = state.fitting || {};
        const modName = (id) => (id && DATA.modules[id] ? DATA.modules[id].name : '—');
        const listMods = (arr) => (Array.isArray(arr) && arr.length ? arr.map(modName).join(' · ') : '—');
        const loadName = (document.getElementById('fit-loadout-name')?.value || '').trim();
        const title = loadName ? `${res.shipName} — ${loadName}` : res.shipName;
        const lines = [
          `**🚀 ${title}** *(SPACE GAME Fitting)*`,
          `• **Antrieb:** ${modName(f.drive)} | **Kabelbaum:** ${modName(f.harness)}`,
          `• **High:** ${listMods(f.high)}`,
          `• **Mid:** ${listMods(f.mid)}`,
          `• **Low:** ${listMods(f.low)}`,
          `• **CPU / PG:** ${res.cpuUsed}/${res.cpuMax} CPU · ${res.pgUsed}/${res.pgMax} PG`,
          `• **Strom:** ${res.powerStableMoving ? '✅ Stabil' : '⚠️ Batterie-Puffer'} (${res.netPowerMovingKw >= 0 ? '+' : ''}${res.netPowerMovingKw} kW) · **Batterie:** ${res.batteryKwh} kWh`,
          `• **Stats:** ${res.cargoCapacity.toLocaleString('de-DE')} m³ Fracht · ${res.totalDps} DPS · ${res.totalHp.toLocaleString('de-DE')} EHP`
        ];
        const md = lines.join('\n');
        const doneFeedback = () => {
          const orig = discordBtn.textContent;
          discordBtn.textContent = '✓ Kopiert!';
          setTimeout(() => { discordBtn.textContent = orig; }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(md).then(doneFeedback).catch(() => {});
        } else {
          const ta = document.createElement('textarea');
          ta.value = md;
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); doneFeedback(); } catch {}
          document.body.removeChild(ta);
        }
      });
    }
  }

  let selectedFitSlot = { type: 'high', idx: 0 };

  function ensureValidSelectedSlot(ship) {
    const sl = (ship && ship.slots) || { high: [], mid: [], low: [] };
    const t = selectedFitSlot.type;
    if (t === 'drive' || t === 'harness') {
      selectedFitSlot.idx = 0;
      return;
    }
    const arr = sl[t] || [];
    if (arr.length > 0) {
      selectedFitSlot.idx = Math.max(0, Math.min(arr.length - 1, selectedFitSlot.idx || 0));
      return;
    }
    if ((sl.high || []).length > 0) selectedFitSlot = { type: 'high', idx: 0 };
    else if ((sl.mid || []).length > 0) selectedFitSlot = { type: 'mid', idx: 0 };
    else if ((sl.low || []).length > 0) selectedFitSlot = { type: 'low', idx: 0 };
    else selectedFitSlot = { type: 'drive', idx: 0 };
  }

  function matchesFitModRole(mod, filter) {
    if (!filter || filter === 'all') return true;
    const id = mod.id || '';
    const sum = (mod.summary || '').toLowerCase();
    if (filter === 'mining') {
      return id.includes('mining') || id.includes('scrap') || id.includes('cargo') || id.includes('collector') || id.includes('smelter');
    }
    if (filter === 'combat') {
      return Boolean(mod.dps > 0) || id.includes('deflector') || id.includes('armor') || id.includes('resist') || id.includes('nanite_repair') || id.includes('structure') || id.includes('weapon') || id.includes('rail') || id.includes('ion') || id.includes('missile') || id.includes('heat_sink') || id.includes('tracking') || id.includes('targeting') || id.includes('warp_disruptor') || id.includes('stasis') || id.includes('target_painter');
    }
    if (filter === 'power') {
      return id.includes('solar') || id.includes('battery') || id.includes('dynamo') || id.includes('power') || id.includes('afterburner') || id.includes('overdrive') || id.includes('nanofiber') || id.includes('alignment') || id.includes('warp_stabilizer') || sum.includes('solar') || sum.includes('tempo');
    }
    return true;
  }

  function getSlotDisplayLabel(slotType, idx, size) {
    if (slotType === 'drive') return 'Antrieb';
    if (slotType === 'harness') return `Kabelbaum (${size || 'S'})`;
    if (slotType === 'high') return `High ${idx + 1}`;
    if (slotType === 'mid') return `Mid ${idx + 1}`;
    return `Low ${idx + 1}`;
  }

  function buildModuleOptions(slotType, sizeFilter, selectedId, esc) {
    const mods = Object.values(DATA.modules)
      .filter((m) => m.slot === slotType && (!sizeFilter || m.size === sizeFilter))
      .sort((a, b) => a.name.localeCompare(b.name, 'de'));
    const emptyOpt = (slotType === 'drive' || slotType === 'harness') ? '' : '<option value="">— Leer —</option>';
    return emptyOpt + mods.map((m) => {
      const sel = m.id === selectedId ? 'selected' : '';
      return `<option value="${esc(m.id)}" ${sel}>${esc(m.name)} (${m.cpu} CPU / ${m.powergrid} PG)</option>`;
    }).join('');
  }

  function renderFittingPaletteGrid(ctx, evalRes) {
    const { state, saveState, esc } = ctx;
    const gridEl = document.getElementById('fit-palette-grid');
    if (!gridEl) return;

    const ship = DATA.ships.find((s) => s.id === state.fitShipId) || DATA.ships[0];
    const slots = ship.slots || { high: [], mid: [], low: [], harness: 'S', drive: 'S' };
    const f = state.fitting || {};
    const slotType = selectedFitSlot.type;
    const slotIdx = selectedFitSlot.idx || 0;

    const currentModId = (slotType === 'drive' || slotType === 'harness')
      ? (f[slotType] || null)
      : ((f[slotType] || [])[slotIdx] || null);
    const curMod = currentModId ? DATA.modules[currentModId] : null;
    const freeCpu = (evalRes.cpuMax - evalRes.cpuUsed) + (curMod ? (curMod.cpu || 0) : 0);
    const freePg = (evalRes.pgMax - evalRes.pgUsed) + (curMod ? (curMod.powergrid || 0) : 0);

    const q = String(state.fitModSearch || '').trim().toLowerCase();
    const roleFilter = (slotType === 'drive' || slotType === 'harness') ? 'all' : (state.fitModFilter || 'all');

    let mods = Calc.getModuleComparisonList(slotType);
    if (slotType === 'harness') {
      const reqSize = slots.harness || 'S';
      mods = mods.filter((m) => m.size === reqSize);
    }
    mods = mods.filter((m) => {
      if (!matchesFitModRole(m, roleFilter)) return false;
      if (!q) return true;
      const en = Calc.getEnglishItemName ? Calc.getEnglishItemName(m.id) : '';
      return `${m.name} ${en} ${m.short} ${m.summary}`.toLowerCase().includes(q);
    });

    if (mods.length === 0) {
      gridEl.innerHTML = '<div class="muted" style="grid-column:1/-1;padding:6px 0;">Keine passenden Module für diesen Filter gefunden.</div>';
      return;
    }

    gridEl.innerHTML = mods.map((m) => {
      const isEquipped = m.id === currentModId;
      const fitsBudget = m.cpu <= freeCpu && m.powergrid <= freePg;
      const budgetTag = !fitsBudget ? '<span class="tag bad">CPU/PG!</span>' : '';
      return `
        <button type="button" class="fit-mod-card ${isEquipped ? 'is-equipped' : ''} ${!fitsBudget ? 'over-budget' : ''}" data-fit-pick-mod="${esc(m.id)}" title="${esc(m.name)}: ${esc(m.summary)}">
          <div class="fit-mod-top">
            <strong>${esc(m.name)}</strong>
            ${budgetTag}
          </div>
          <div class="fit-mod-desc muted">${esc(m.summary)}</div>
          <div class="fit-mod-meta">
            <span>${m.cpu} CPU · ${m.powergrid} PG</span>
            ${m.dps ? `<span class="pos">${m.dps} DPS</span>` : (m.powerDrawKw ? `<span>${m.powerDrawKw} kW</span>` : '')}
          </div>
        </button>`;
    }).join('');

    gridEl.querySelectorAll('[data-fit-pick-mod]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const modId = btn.dataset.fitPickMod;
        if (slotType === 'drive' || slotType === 'harness') {
          state.fitting[slotType] = modId;
        } else {
          if (!Array.isArray(state.fitting[slotType])) state.fitting[slotType] = [];
          state.fitting[slotType][slotIdx] = modId;
          const slotCount = (slots[slotType] || []).length;
          let nextEmpty = -1;
          for (let offset = 1; offset < slotCount; offset++) {
            const candidate = (slotIdx + offset) % slotCount;
            if (!state.fitting[slotType][candidate]) {
              nextEmpty = candidate;
              break;
            }
          }
          if (nextEmpty >= 0) selectedFitSlot.idx = nextEmpty;
        }
        saveState();
        renderFitting(ctx);
      });
    });
  }

  function renderFitting(ctx) {
    const { state, saveState, esc } = ctx;
    const ship = DATA.ships.find((s) => s.id === state.fitShipId) || DATA.ships[0];
    const slots = ship.slots || { high: [], mid: [], low: [], harness: 'S', drive: 'S' };
    const f = state.fitting || {};
    const layoutMode = state.fitLayoutMode === 'select' ? 'select' : 'tiles';

    const btnTiles = document.getElementById('btn-fit-mode-tiles');
    const btnSelect = document.getElementById('btn-fit-mode-select');
    if (btnTiles) btnTiles.classList.toggle('active', layoutMode === 'tiles');
    if (btnSelect) btnSelect.classList.toggle('active', layoutMode === 'select');

    const container = document.getElementById('fit-slots-container');

    if (layoutMode === 'select') {
      const makeSlotRow = (slotName, idx, currentId, size) => `
        <select data-fit-slot="${esc(slotName)}" data-fit-idx="${idx}">
          ${buildModuleOptions(slotName, size, currentId, esc)}
        </select>`;

      container.innerHTML = `
        <div class="slot-group">
          <div class="slot-group-title">Kern-Slots (Antrieb &amp; Kabelbaum ${esc(slots.harness || 'S')})</div>
          <div class="slot-selects">
            ${makeSlotRow('drive', 0, f.drive || 'mod_drive_1', null)}
            ${makeSlotRow('harness', 0, f.harness || 'mod_harness_1', slots.harness || 'S')}
          </div>
        </div>
        <div class="slot-group">
          <div class="slot-group-title">High-Slots (${(slots.high || []).length})</div>
          <div class="slot-selects">
            ${(slots.high || []).length > 0
              ? (slots.high || []).map((sz, idx) => makeSlotRow('high', idx, (f.high || [])[idx] || '', sz)).join('')
              : '<div class="muted">Keine High-Slots</div>'}
          </div>
        </div>
        <div class="slot-group">
          <div class="slot-group-title">Mid-Slots (${(slots.mid || []).length})</div>
          <div class="slot-selects">
            ${(slots.mid || []).map((sz, idx) => makeSlotRow('mid', idx, (f.mid || [])[idx] || '', sz)).join('')}
          </div>
        </div>
        <div class="slot-group">
          <div class="slot-group-title">Low-Slots (${(slots.low || []).length})</div>
          <div class="slot-selects">
            ${(slots.low || []).map((sz, idx) => makeSlotRow('low', idx, (f.low || [])[idx] || '', sz)).join('')}
          </div>
        </div>
      `;

      container.querySelectorAll('[data-fit-slot]').forEach((sel) => {
        sel.addEventListener('change', (e) => {
          const slot = e.target.dataset.fitSlot;
          const idx = Number(e.target.dataset.fitIdx);
          const val = e.target.value || null;
          if (slot === 'drive' || slot === 'harness') {
            state.fitting[slot] = val;
          } else {
            if (!Array.isArray(state.fitting[slot])) state.fitting[slot] = [];
            state.fitting[slot][idx] = val;
          }
          saveState();
          renderFittingStatsOnly(ctx);
        });
      });

      renderFittingStatsOnly(ctx);
      return;
    }

    // Tile-based Fitting Mode (clickable slots + module palette, no dropdowns)
    ensureValidSelectedSlot(ship);
    const evalRes = Calc.evaluateFitting(state.fitShipId, state.fitting, {
      systemId: state.systemId,
      stockRatio: state.stockRatio,
      auDistance: state.fitAu || 1.5
    });

    const makeTile = (slotType, idx, currentId, badgeLabel) => {
      const mod = currentId ? DATA.modules[currentId] : null;
      const isSelected = selectedFitSlot.type === slotType && (selectedFitSlot.idx || 0) === idx;
      const canClear = slotType !== 'drive' && slotType !== 'harness' && Boolean(mod);
      return `
        <div class="fit-slot-tile ${isSelected ? 'active-slot' : ''} ${mod ? 'filled' : 'empty'}" role="button" tabindex="0" data-tile-slot="${esc(slotType)}" data-tile-idx="${idx}">
          <div class="fit-tile-top">
            <span class="fit-tile-label">${esc(badgeLabel)}</span>
            ${canClear ? `<button type="button" class="fit-tile-clear" data-tile-clear="${esc(slotType)}" data-tile-cidx="${idx}" title="Slot leeren">×</button>` : ''}
          </div>
          <div class="fit-tile-name">${mod ? esc(mod.name) : '<span class="muted">+ Modul wählen</span>'}</div>
          <div class="fit-tile-meta muted">${mod ? `${mod.cpu} CPU · ${mod.powergrid} PG` : 'Leer'}</div>
        </div>`;
    };

    const curType = selectedFitSlot.type;
    const curIdx = selectedFitSlot.idx || 0;
    const curLabel = getSlotDisplayLabel(curType, curIdx, slots.harness || 'S');
    const isOptionalSlot = curType !== 'drive' && curType !== 'harness';
    const curFitted = isOptionalSlot ? ((f[curType] || [])[curIdx] || null) : (f[curType] || null);
    const roleFilter = state.fitModFilter || 'all';

    container.innerHTML = `
      <div class="fit-slot-sections">
        <div class="fit-slot-row-group">
          <div class="slot-group-title">Kern &amp; High-Slots</div>
          <div class="fit-slot-grid">
            ${makeTile('drive', 0, f.drive || 'mod_drive_1', 'Antrieb')}
            ${makeTile('harness', 0, f.harness || 'mod_harness_1', `Kabelbaum ${slots.harness || 'S'}`)}
            ${(slots.high || []).map((sz, idx) => makeTile('high', idx, (f.high || [])[idx] || null, `High ${idx + 1}`)).join('')}
          </div>
        </div>
        <div class="fit-slot-row-group">
          <div class="slot-group-title">Mid- &amp; Low-Slots</div>
          <div class="fit-slot-grid">
            ${(slots.mid || []).map((sz, idx) => makeTile('mid', idx, (f.mid || [])[idx] || null, `Mid ${idx + 1}`)).join('')}
            ${(slots.low || []).map((sz, idx) => makeTile('low', idx, (f.low || [])[idx] || null, `Low ${idx + 1}`)).join('')}
          </div>
        </div>
      </div>

      <div class="fit-palette-box">
        <div class="panel-head" style="margin-bottom:6px;">
          <span class="fit-palette-title">Modul für <strong>${esc(curLabel)}</strong> wählen</span>
          ${isOptionalSlot && curFitted ? `<button type="button" id="btn-fit-clear-active" class="btn-mini danger">Slot leeren</button>` : ''}
        </div>
        <div class="fit-palette-filters">
          <input id="fit-mod-search" type="search" placeholder="Modul suchen (DE / EN, z. B. Laser, Schild, Expander)..." value="${esc(state.fitModSearch || '')}" />
          ${isOptionalSlot ? `
            <div class="btn-group">
              <button type="button" class="btn-mini ${roleFilter === 'all' ? 'accent-btn' : ''}" data-fit-role="all">Alle</button>
              <button type="button" class="btn-mini ${roleFilter === 'mining' ? 'accent-btn' : ''}" data-fit-role="mining">Bergbau &amp; Fracht</button>
              <button type="button" class="btn-mini ${roleFilter === 'combat' ? 'accent-btn' : ''}" data-fit-role="combat">Kampf &amp; Tank</button>
              <button type="button" class="btn-mini ${roleFilter === 'power' ? 'accent-btn' : ''}" data-fit-role="power">Energie &amp; Speed</button>
            </div>` : ''}
        </div>
        <div id="fit-palette-grid" class="fit-mod-grid"></div>
      </div>
    `;

    container.querySelectorAll('[data-tile-slot]').forEach((tile) => {
      const activate = () => {
        selectedFitSlot = { type: tile.dataset.tileSlot, idx: Number(tile.dataset.tileIdx) || 0 };
        renderFitting(ctx);
      };
      tile.addEventListener('click', (e) => {
        if (e.target.closest('[data-tile-clear]')) return;
        activate();
      });
      tile.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      });
    });

    container.querySelectorAll('[data-tile-clear]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const sType = btn.dataset.tileClear;
        const sIdx = Number(btn.dataset.tileCidx) || 0;
        if (!Array.isArray(state.fitting[sType])) state.fitting[sType] = [];
        state.fitting[sType][sIdx] = null;
        selectedFitSlot = { type: sType, idx: sIdx };
        saveState();
        renderFitting(ctx);
      });
    });

    const btnClearActive = document.getElementById('btn-fit-clear-active');
    if (btnClearActive) {
      btnClearActive.addEventListener('click', () => {
        if (!Array.isArray(state.fitting[curType])) state.fitting[curType] = [];
        state.fitting[curType][curIdx] = null;
        saveState();
        renderFitting(ctx);
      });
    }

    const modSearchInp = document.getElementById('fit-mod-search');
    if (modSearchInp) {
      modSearchInp.addEventListener('input', (e) => {
        state.fitModSearch = e.target.value;
        saveState();
        renderFittingPaletteGrid(ctx, evalRes);
      });
    }

    container.querySelectorAll('[data-fit-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.fitModFilter = btn.dataset.fitRole;
        saveState();
        renderFitting(ctx);
      });
    });

    renderFittingPaletteGrid(ctx, evalRes);
    renderFittingStatsOnly(ctx);
  }

  function renderFittingStatsOnly(ctx) {
    const { state, fmtCr, esc } = ctx;
    const res = Calc.evaluateFitting(state.fitShipId, state.fitting, {
      systemId: state.systemId,
      stockRatio: state.stockRatio,
      auDistance: state.fitAu || 1.5
    });

    const ship = DATA.ships.find((s) => s.id === state.fitShipId) || DATA.ships[0];
    const sl = ship ? (ship.slots || {}) : {};
    const hml = `${(sl.high || []).length}/${(sl.mid || []).length}/${(sl.low || []).length} (${sl.harness || 'S'})`;
    const imgSrc = (ctx.getShipImageSrc && ship) ? ctx.getShipImageSrc(ship.id) : '';
    const pwrBadge = res.batteryKwh <= 0
      ? '<span class="tag bad">Keine Batterie (Abdocken gesperrt!)</span>'
      : (!res.harnessOk
        ? '<span class="tag bad">Kabelbaum überlastet</span>'
        : (res.powerStableMoving
          ? '<span class="tag good">Strom stabil</span>'
          : '<span class="tag warn">Batterie-Check</span>'));

    const cpuPct = Math.min(100, Math.round((res.cpuUsed / Math.max(1, res.cpuMax)) * 100));
    const pgPct = Math.min(100, Math.round((res.pgUsed / Math.max(1, res.pgMax)) * 100));
    const harPct = Math.min(100, Math.round((res.peakDrawWithLossKw / Math.max(1, res.harnessThroughput)) * 100));

    const batMove = res.batteryMovingMin === Infinity ? 'Stabil (∞)' : `${res.batteryMovingMin} Min.`;
    const batIdle = res.batteryIdleMin === Infinity ? 'Stabil (∞)' : `${res.batteryIdleMin} Min.`;

    const statsEl = document.getElementById('fit-stats-panel');
    statsEl.innerHTML = `
      ${ship ? `
      <div class="ship-banner">
        ${imgSrc ? `<img class="ship-portrait lg" src="${esc(imgSrc)}" alt="${esc(ship.name)}" loading="lazy" />` : ''}
        <div class="ship-banner-body">
          <div class="ship-banner-title">
            <span>${esc(ship.name)}</span>
            <span class="tag">${esc(ship.role.toUpperCase())}</span>
            ${pwrBadge}
          </div>
          <div class="ship-banner-meta">
            Werft: <strong>${fmtCr(ship.price)}</strong> · Slots H/M/L: <strong>${esc(hml)}</strong> · ${res.cpuMax} CPU / ${res.pgMax} PG
          </div>
        </div>
      </div>` : ''}

      <div class="road-item" style="margin-bottom:8px;">
        <div class="road-top"><span>CPU-Auslastung</span><span class="${res.fitsCpu ? 'pos' : 'neg'}">${res.cpuUsed} / ${res.cpuMax}</span></div>
        <div class="road-bar"><div class="road-fill ${res.fitsCpu ? '' : 'warn'}" style="width:${cpuPct}%"></div></div>
        <div class="road-top"><span>Powergrid (PG)</span><span class="${res.fitsPg ? 'pos' : 'neg'}">${res.pgUsed} / ${res.pgMax}</span></div>
        <div class="road-bar"><div class="road-fill ${res.fitsPg ? '' : 'warn'}" style="width:${pgPct}%"></div></div>
        <div class="road-top"><span>Kabelbaum: Alles an (inkl. ${res.harnessLossPct}% Verlust)</span><span class="${res.harnessOk ? 'pos' : 'neg'}">${res.peakDrawWithLossKw} / ${res.harnessThroughput} kW</span></div>
        <div class="road-bar"><div class="road-fill ${res.harnessOk ? '' : 'warn'}" style="width:${harPct}%"></div></div>
        <div class="muted" style="margin-top:3px;">Grundlast am Kabelbaum: ${res.idleDrawWithLossKw} / ${res.harnessThroughput} kW · Erzeugung: ${res.dynamoGenKw} kW Dynamo + ${res.solarGenKw} kW Solar</div>
      </div>

      <div class="hero-kpis">
        <div class="kpi-box">
          <div class="kpi-label">Schub-Bilanz (${state.fitAu} AU)</div>
          <div class="kpi-val ${res.powerStableMoving ? '' : 'amber'}">${res.netPowerMovingKw >= 0 ? '+' : ''}${res.netPowerMovingKw} kW</div>
          <div class="muted">${batMove}</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">Nur Solar (Im Stand)</div>
          <div class="kpi-val ${res.powerStableSolarOnly ? '' : 'amber'}">${res.netPowerIdleKw >= 0 ? '+' : ''}${res.netPowerIdleKw} kW</div>
          <div class="muted">${batIdle}</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">Waffen-DPS</div>
          <div class="kpi-val ice">${res.totalDps} /s</div>
          <div class="muted">I:${Math.round(res.dpsByType.ion)} B:${Math.round(res.dpsByType.ballistic)} A:${Math.round(res.dpsByType.antimatter)}</div>
        </div>
      </div>

      <div class="step-block">
        <h3>Schiffsdaten</h3>
        <div class="step-line"><span>Schutz (Schild / Ablator / Rumpf):</span><strong>${res.deflectorCapacity} / ${res.ablatorCapacity} / ${res.structureCapacity} (${res.totalHp} HP)</strong></div>
        <div class="step-line"><span>Frachtraum / Mining-Rate:</span><strong>${res.cargoCapacity} m³ · ${res.miningYieldM3PerMin} m³/min</strong></div>
        <div class="step-line"><span>Tank / Sensor / Wendigkeit:</span><strong>${res.fuelCapacity} E · ${res.sensorRangeKm} km · ${res.turnRate} °/s</strong></div>
        <div class="step-line"><span>Tempo / Sammler / Sprungantrieb:</span><strong>${res.maxVelocity} m/s · ${res.collectorRange} m · ${res.canJump ? 'Sprungfähig' : 'Kein Sprung'}</strong></div>
      </div>

      <div class="step-block">
        <h3>Zusatzmodule: Kaufen vs. Selbst bauen</h3>
        <div class="step-line"><span>Rumpfpreis (Werft):</span><span>${fmtCr(res.hullPrice)}</span></div>
        <div class="step-line"><span>Module kaufen (Markt):</span><span>${fmtCr(res.modulesBuyCost)}</span></div>
        <div class="step-line"><span>Module bauen (Rohstoffe + Gebühr):</span><span class="pos">${fmtCr(res.modulesCraftCost)}</span></div>
        <div class="step-line"><span>Ersparnis durch Eigenbau:</span><span class="${res.craftSavings >= 0 ? 'pos' : 'neg'}">${res.craftSavings >= 0 ? '+' : ''}${fmtCr(res.craftSavings)}</span></div>
      </div>
    `;

    const toBuilderBtn = document.getElementById('btn-col-to-builder');
    if (toBuilderBtn) {
      toBuilderBtn.addEventListener('click', () => {
        if (root.SpaceGameColonyLayoutUI && typeof root.SpaceGameColonyLayoutUI.importFromCalculator === 'function') {
          root.SpaceGameColonyLayoutUI.importFromCalculator();
        }
        if (typeof ctx.switchColonySubtab === 'function') ctx.switchColonySubtab('layout');
      });
    }

    if (root.SpaceGameColonyExtraUI && typeof root.SpaceGameColonyExtraUI.renderColonyExtras === 'function') {
      root.SpaceGameColonyExtraUI.renderColonyExtras({ ...ctx, renderColony });
    }
  }

  // ---------- 2. BACKWARD CRAFTING TREE (ZIEL-RECHNER) ----------

  function initGoalUI(ctx) {
    const { state, saveState, esc } = ctx;

    const quickIds = [
      'mod_solar_1', 'mod_cargo_expander_1', 'mod_drive_2', 'mod_jump_drive_1',
      'mod_mining_laser_2', 'mod_ion_cannon_2', 'mod_cargo_expander_2', 'bld_clone_center', 'hull_luxus'
    ];
    const quickWrap = document.getElementById('goal-quick-chips');
    quickWrap.innerHTML = quickIds
      .filter((id) => DATA.items[id])
      .map((id) => `<button class="item-chip" data-goal-id="${esc(id)}">${esc(DATA.items[id].name)}</button>`)
      .join('');

    quickWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-goal-id]');
      if (!btn) return;
      state.goalBatchTargets = null;
      state.goalItemId = btn.dataset.goalId;
      state.goalQty = 1;
      document.getElementById('goal-item-select').value = state.goalItemId;
      document.getElementById('goal-qty').value = '1';
      saveState();
      renderGoalCalculator(ctx);
    });

    const craftableIds = new Set();
    for (const r of DATA.recipes) {
      for (const o of Object.keys(r.outputs || {})) craftableIds.add(o);
    }
    const sel = document.getElementById('goal-item-select');
    const items = Array.from(craftableIds)
      .map((id) => DATA.items[id])
      .filter(Boolean)
      .sort((a, b) => a.name.localeCompare(b.name, 'de'));
    sel.innerHTML = items.map((it) => `<option value="${esc(it.id)}">${esc(it.name)}</option>`).join('');
    sel.value = state.goalItemId;

    sel.addEventListener('change', (e) => {
      state.goalBatchTargets = null;
      state.goalItemId = e.target.value;
      saveState();
      renderGoalCalculator(ctx);
    });

    const qtyInp = document.getElementById('goal-qty');
    qtyInp.value = String(state.goalQty || 1);
    qtyInp.addEventListener('input', (e) => {
      state.goalBatchTargets = null;
      state.goalQty = Math.max(1, Math.floor(Number(e.target.value) || 1));
      saveState();
      renderGoalCalculator(ctx);
    });

    const btnAddBatch = document.getElementById('btn-goal-add-batch');
    if (btnAddBatch) {
      btnAddBatch.addEventListener('click', () => {
        const itemId = sel.value;
        const qty = Math.max(1, Math.floor(Number(qtyInp.value) || 1));
        if (!itemId) return;
        if (!Array.isArray(state.goalBatchTargets)) state.goalBatchTargets = [];
        const existing = state.goalBatchTargets.find((t) => t.itemId === itemId);
        if (existing) existing.qty += qty;
        else state.goalBatchTargets.push({ itemId, qty });
        saveState();
        renderGoalCalculator(ctx);
      });
    }

    const bindCheck = (elId, key) => {
      const el = document.getElementById(elId);
      el.checked = Boolean(state[key]);
      el.addEventListener('change', (e) => {
        state[key] = e.target.checked;
        saveState();
        renderGoalCalculator(ctx);
      });
    };
    bindCheck('goal-use-refinery', 'goalUseRefinery');
    bindCheck('goal-alu-cond', 'goalAluCond');
    bindCheck('goal-hemp-plates', 'goalHempPlates');

    document.getElementById('btn-goal-clear-checks').addEventListener('click', () => {
      state.goalChecks = {};
      saveState();
      renderGoalCalculator(ctx);
    });

    document.querySelectorAll('[data-goal-subtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (typeof ctx.switchGoalSubtab === 'function') ctx.switchGoalSubtab(btn.dataset.goalSubtab);
      });
    });

    const tpMinInp = document.getElementById('tp-minutes');
    if (tpMinInp) {
      tpMinInp.value = String(state.timePlanMinutes || 45);
      tpMinInp.addEventListener('input', (e) => {
        state.timePlanMinutes = Math.max(5, Math.min(480, Math.floor(Number(e.target.value) || 45)));
        saveState();
        renderTimePlanner(ctx);
      });
    }

    document.querySelectorAll('[data-tp-min]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mins = Math.max(5, Math.min(480, Number(btn.dataset.tpMin) || 45));
        state.timePlanMinutes = mins;
        if (tpMinInp) tpMinInp.value = String(mins);
        saveState();
        renderTimePlanner(ctx);
      });
    });

    const tpModeSel = document.getElementById('tp-mode');
    if (tpModeSel) {
      tpModeSel.value = state.timePlanMode || 'mine';
      tpModeSel.addEventListener('change', (e) => {
        state.timePlanMode = e.target.value || 'mine';
        saveState();
        renderTimePlanner(ctx);
      });
    }

    const tpSearchInp = document.getElementById('tp-search');
    if (tpSearchInp) {
      tpSearchInp.value = state.timePlanSearch || '';
      tpSearchInp.addEventListener('input', (e) => {
        state.timePlanSearch = e.target.value || '';
        saveState();
        renderTimePlanner(ctx);
      });
    }
  }

  function renderGoalCalculator(ctx) {
    const { state, saveState, fmtCr, fmtDur, esc } = ctx;
    const targets = state.goalBatchTargets && state.goalBatchTargets.length > 0
      ? state.goalBatchTargets
      : [{ itemId: state.goalItemId, qty: state.goalQty || 1 }];

    const netCargo = Math.max(10, Number(state.cargoCapacity || 160) - Number(state.cargoReserve || 0));
    const tree = Calc.calculateCraftingTree(targets, {
      systemId: state.systemId,
      stockRatio: state.stockRatio,
      smeltFacility: state.goalUseRefinery ? 'refinery' : 'ship_smelter',
      useAluConductors: state.goalAluCond,
      useHempPlates: state.goalHempPlates,
      cargoCapacity: netCargo
    });

    const batchListEl = document.getElementById('goal-batch-list');
    if (batchListEl) {
      const bt = Array.isArray(state.goalBatchTargets) ? state.goalBatchTargets : [];
      if (bt.length > 0) {
        batchListEl.innerHTML = bt.map((t, i) => `
          <span class="tag good" style="display:inline-flex;align-items:center;gap:4px;">
            ${t.qty}× ${esc(DATA.items[t.itemId]?.name || t.itemId)}
            <button class="btn-mini danger" data-goal-batch-del="${i}" style="padding:0 4px;">×</button>
          </span>`).join('') + `<button class="btn-mini danger" id="btn-goal-batch-clear">Liste leeren</button>`;

        batchListEl.querySelectorAll('[data-goal-batch-del]').forEach((b) => {
          b.addEventListener('click', () => {
            state.goalBatchTargets.splice(Number(b.dataset.goalBatchDel), 1);
            if (state.goalBatchTargets.length === 0) state.goalBatchTargets = null;
            saveState();
            renderGoalCalculator(ctx);
          });
        });
        const clrBtn = document.getElementById('btn-goal-batch-clear');
        if (clrBtn) {
          clrBtn.addEventListener('click', () => {
            state.goalBatchTargets = null;
            saveState();
            renderGoalCalculator(ctx);
          });
        }
      } else {
        batchListEl.innerHTML = '';
      }
    }

    document.getElementById('goal-trips-badge').textContent = `${tree.totalTrips} Flüge (${tree.totalRawVolume} m³)`;

    const summaryEl = document.getElementById('goal-summary-boxes');
    const outPocket = tree.totalCreditFees + tree.totalRefineryFees;
    const targetNames = tree.targets.map((t) => `${t.qty}× ${t.name}`).join(', ');
    summaryEl.innerHTML = `
      <div class="muted" style="margin-bottom:6px;">Ziel: <strong>${esc(targetNames)}</strong></div>
      <div class="hero-kpis">
        <div class="kpi-box">
          <div class="kpi-label">Gebühren (Selberfarmen)</div>
          <div class="kpi-val ice">${fmtCr(outPocket)}</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">Fertigkauf am Markt</div>
          <div class="kpi-val amber">${tree.directBuyTotal > 0 ? fmtCr(tree.directBuyTotal) : 'Nur Eigenbau'}</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">Bauzeit (1 / 3 Straßen)</div>
          <div class="kpi-val">${fmtDur(tree.parallelDurationSec)}</div>
          <div class="muted">1 Str.: ${fmtDur(tree.singleDurationSec)}</div>
        </div>
      </div>
    `;

    const checks = state.goalChecks || {};
    const makeCheckRow = (item) => {
      const key = 'raw_' + item.id;
      const done = Boolean(checks[key]);
      const src = item.sourceSystems && item.sourceSystems.length > 0 ? ` · Fundort: ${item.sourceSystems.join(', ')}` : '';
      return `
        <div class="check-line ${done ? 'done' : ''}">
          <label style="display:flex;align-items:center;gap:6px;cursor:pointer;">
            <input type="checkbox" data-goal-chk="${esc(key)}" ${done ? 'checked' : ''} />
            <span class="chk-text"><strong>${item.qty.toLocaleString('de-DE')}×</strong> ${esc(item.name)}</span>
          </label>
          <span class="muted">${item.volume} m³${item.trips > 0 ? ` (${item.trips} Flug)` : ''}${esc(src)}${item.note ? ' · ' + esc(item.note) : ''}</span>
        </div>`;
    };

    const oreHtml = tree.rawOres.length > 0
      ? tree.rawOres.map(makeCheckRow).join('')
      : '<div class="muted">Keine Erze oder Schrott nötig.</div>';

    const otherHtml = tree.otherRaw.length > 0
      ? tree.otherRaw.map(makeCheckRow).join('')
      : '';

    const chrono = Array.isArray(tree.chronologicalSteps) ? tree.chronologicalSteps : [];
    const phases = [];
    for (const st of chrono) {
      const last = phases[phases.length - 1];
      if (!last || last.facilityId !== st.facilityId) {
        phases.push({ facilityId: st.facilityId, facilityLabel: st.facilityLabel || st.facilityName, steps: [st] });
      } else {
        last.steps.push(st);
      }
    }

    const FAC_WHERE_HINT = {
      refinery: 'Station: Raffinerie (alle Erze/Zwischenprodukte auf einmal)',
      ship_smelter: 'Im Schiff: Bordschmelze',
      factory: 'Station: Fabrik (erst Grundteile, dann Endprodukt)',
      lab: 'Kolonie-Lift: Labor (40 Eridani B / Sirius)',
      shipyard: 'Station: Werft-Fertigung'
    };

    const stepsHtml = phases.length > 0
      ? phases.map((ph, pIdx) => `
        <div class="step-block">
          <h3>Phase ${pIdx + 1}: ${esc(ph.facilityLabel)} <span class="muted" style="font-weight:400;font-size:0.85em;">— ${esc(FAC_WHERE_HINT[ph.facilityId] || '')}</span></h3>
          ${ph.steps.map((s) => {
            const stepKey = 'step_' + s.recipeId + '_' + s.facilityId;
            const done = Boolean(checks[stepKey]);
            const inText = Object.entries(s.inputs || {}).map(([id, q]) => `${q.toLocaleString('de-DE')} ${esc(DATA.items[id]?.name || id)}`).join(', ');
            const outText = Object.entries(s.outputs || {}).map(([id, q]) => `${q.toLocaleString('de-DE')} ${esc(DATA.items[id]?.name || id)}`).join(', ');
            return `
              <div class="check-line ${done ? 'done' : ''}" style="align-items:flex-start;">
                <label style="display:flex;align-items:flex-start;gap:6px;cursor:pointer;">
                  <input type="checkbox" data-goal-chk="${esc(stepKey)}" ${done ? 'checked' : ''} style="margin-top:3px;" />
                  <div>
                    <div class="chk-text">
                      <span class="tag" style="margin-right:4px;">#${s.stepNo}</span>
                      <strong>${s.batches}×</strong> ${esc(s.name)}
                      <span class="tag" style="margin-left:4px;">${esc(s.facilityLabel)}</span>
                    </div>
                    ${inText ? `<div class="muted" style="font-size:0.86em;margin-top:2px;">Benötigt: ${inText}</div>` : ''}
                  </div>
                </label>
                <span class="muted" style="white-space:nowrap;">→ ${outText}</span>
              </div>`;
          }).join('')}
        </div>`).join('')
      : '';

    const surplusHtml = tree.surplusList.length > 0
      ? `<div class="step-block">
          <h3>Übrige Nebenprodukte (Bonus zum Verkaufen)</h3>
          ${tree.surplusList.slice(0, 8).map((s) => `<div class="step-line"><span>${s.qty}× ${esc(s.name)}</span><span class="pos">+${fmtCr(s.sellVal)}</span></div>`).join('')}
        </div>`
      : '';

    const outEl = document.getElementById('goal-tree-output');
    outEl.innerHTML = `
      <div class="step-block">
        <h3>Benötigte Roherze &amp; Schrott</h3>
        ${oreHtml}
      </div>
      ${otherHtml ? `<div class="step-block"><h3>Benötigte Baupläne / Alien-Loot / Bio</h3>${otherHtml}</div>` : ''}
      ${stepsHtml}
      ${surplusHtml}
    `;

    outEl.querySelectorAll('[data-goal-chk]').forEach((cb) => {
      cb.addEventListener('change', (e) => {
        if (!state.goalChecks) state.goalChecks = {};
        state.goalChecks[e.target.dataset.goalChk] = e.target.checked;
        saveState();
        renderGoalCalculator(ctx);
      });
    });
  }

  function renderTimePlanner(ctx) {
    const listEl = document.getElementById('tp-results-list');
    if (!listEl || typeof Calc.planProductionForTimeWindow !== 'function') return;
    const { state, fmtCr, fmtDur, esc } = ctx;

    const plan = Calc.planProductionForTimeWindow({
      minutes: state.timePlanMinutes || 45,
      mode: state.timePlanMode || 'mine',
      systemId: state.systemId,
      inventory: state.inventory || {},
      shipId: state.shipId,
      laserCount: state.laserCount,
      laserTier: state.laserTier,
      lensType: state.lensType,
      useRefinery: state.useRefinery !== false,
      allowS2: state.recipeAllowS2 !== false,
      stockRatio: state.stockRatio,
      itemStockRatios: state.itemStockRatios,
      search: state.timePlanSearch || ''
    });

    const badge = document.getElementById('tp-summary-badge');
    if (badge) {
      badge.textContent = `${plan.minutes} Min. · ${plan.shipName} (${Math.round(plan.m3PerHour)} m³/h) · ${plan.results.length} Treffer`;
    }

    if (!plan.results.length) {
      listEl.innerHTML = `<div class="muted" style="padding:10px;">Keine passenden Produktionswege im gewählten Zeitfenster (${esc(String(plan.minutes))} Min.) gefunden. Tipp: Modus auf „Selbst abbauen + produzieren“ oder „Fehlende Zutaten zukaufen“ stellen oder Zeitfenster erhöhen.</div>`;
      return;
    }

    listEl.innerHTML = plan.results.map((r, idx) => {
      const outSummary = r.outputList.map((o) => `${o.totalQty != null ? o.totalQty : (o.qty || 1)}× ${o.name}`).join(', ');
      const chips = (r.stockStatus || []).map((st) => {
        if (st.missing <= 0) {
          return `<span class="badge green">✓ ${esc(st.name)}: ${st.inHangar}/${st.needed} im Hangar</span>`;
        }
        const extra = st.mineSec > 0
          ? ` (${fmtDur(st.mineSec)})`
          : st.buyCostCr > 0
            ? ` (~${fmtCr(st.buyCostCr)})`
            : '';
        if (st.inHangar > 0) {
          return `<span class="badge accent">${esc(st.name)}: ${st.inHangar}/${st.needed} im Hangar · fehlt ${st.missing}${extra}</span>`;
        }
        return `<span class="badge">${esc(st.name)}: fehlt ${st.missing}${extra}</span>`;
      }).join('');

      const metaParts = [
        `${r.batches}× Chargen → ${outSummary}`,
        `Zeit: ${fmtDur(r.usedSec)} / ${fmtDur(plan.budgetSec)} (${r.utilizationPct} %)`
      ];
      if (r.mineSec > 0) metaParts.push(`Abbau: ${fmtDur(r.mineSec)}`);
      if (r.missingBuyCostCr > 0) metaParts.push(`Zukauf: −${fmtCr(r.missingBuyCostCr)}`);

      return `
        <div class="time-plan-card${idx === 0 ? ' best' : ''}">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap;">
            <div>
              <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                <span class="badge ${idx === 0 ? 'accent' : ''}">#${idx + 1}</span>
                <span class="badge">T${esc(String(r.tier))}</span>
                <strong>${esc(r.name)}</strong>
                <span class="muted">(${esc(r.facilityName)}${r.lines > 1 ? ` · ${r.lines}× Queue` : ''})</span>
              </div>
              <div class="muted" style="margin-top:4px;">${esc(metaParts.join(' · '))}</div>
            </div>
            <div style="text-align:right;">
              <div class="kpi-value" style="color:var(--green);">+${fmtCr(r.netProfit)}</div>
              <div class="muted">${fmtCr(r.effectiveCrPerHour)}/h</div>
            </div>
          </div>
          ${chips ? `<div class="time-plan-ing-grid">${chips}</div>` : ''}
          <div class="btn-row" style="margin-top:8px;">
            <button type="button" class="btn-mini" data-tp-open-goal="${esc(r.primaryOutputId)}" data-tp-open-qty="${r.primaryOutputQty}">Im Bauplan öffnen →</button>
            <button type="button" class="btn-mini" data-tp-open-mkt="${esc(r.primaryOutputId)}">Im Börsen-Chart →</button>
          </div>
        </div>
      `;
    }).join('');

    listEl.querySelectorAll('[data-tp-open-goal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (typeof ctx.openGoalItem === 'function') {
          ctx.openGoalItem(btn.dataset.tpOpenGoal, Number(btn.dataset.tpOpenQty) || 1);
        }
      });
    });

    listEl.querySelectorAll('[data-tp-open-mkt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (typeof ctx.openMarketItem === 'function') {
          ctx.openMarketItem(btn.dataset.tpOpenMkt);
        }
      });
    });
  }

  // ---------- 3. TIMERS, SESSION TRACKER & OBS WIDGET ----------

  function initTimersAndSessionUI(ctx) {
    const { state, saveState } = ctx;

    const soundCb = document.getElementById('timer-sound');
    soundCb.checked = state.timerSound !== false;
    soundCb.addEventListener('change', (e) => {
      state.timerSound = e.target.checked;
      if (state.timerSound) ensureAudio();
      saveState();
    });

    const addTimer = (label, minutes) => {
      ensureAudio();
      const ms = Math.max(5000, Math.round(minutes * 60000));
      state.timers.push({
        id: 't_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        label: label || 'Timer',
        endAt: Date.now() + ms,
        pinged: false
      });
      saveState();
      renderTimersList(ctx);
    };

    document.querySelectorAll('[data-timer-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        addTimer(btn.dataset.timerPreset, Number(btn.dataset.timerMin));
      });
    });

    document.getElementById('btn-timer-add').addEventListener('click', () => {
      const name = document.getElementById('timer-custom-name').value.trim() || 'Produktions-Timer';
      const min = Number(document.getElementById('timer-custom-min').value) || 5;
      addTimer(name, min);
      document.getElementById('timer-custom-name').value = '';
    });

    document.getElementById('btn-sess-start').addEventListener('click', () => {
      state.session = {
        startedAt: Date.now(),
        startCredits: state.credits,
        loggedTotal: 0,
        entries: []
      };
      saveState();
      renderSessionPanel(ctx);
    });

    document.getElementById('btn-sess-reset').addEventListener('click', () => {
      state.session = { startedAt: null, startCredits: state.credits, loggedTotal: 0, entries: [] };
      state.obsRate = 0;
      saveState();
      renderSessionPanel(ctx);
    });

    // OBS Widget controls
    const obsTitleInp = document.getElementById('obs-title');
    const obsTargetInp = document.getElementById('obs-target');
    obsTitleInp.value = state.obsTitle || 'ROAD TO WEASEL';
    obsTargetInp.value = state.obsTarget || 120000;

    obsTitleInp.addEventListener('input', (e) => {
      state.obsTitle = e.target.value;
      saveState();
    });
    obsTargetInp.addEventListener('input', (e) => {
      state.obsTarget = Math.max(1000, Number(e.target.value) || 120000);
      saveState();
    });

    const getObsUrl = () => {
      const base = window.location.href.split('?')[0].replace(/index\.html$/i, 'obs-widget.html');
      const p = new URLSearchParams({
        title: state.obsTitle || 'ROAD TO WEASEL',
        current: String(state.credits || 0),
        target: String(state.obsTarget || 120000),
        rate: String(state.obsRate || 0)
      });
      return `${base}?${p.toString()}`;
    };

    document.getElementById('btn-obs-open').addEventListener('click', () => {
      window.open(getObsUrl(), '_blank', 'width=470,height=160');
    });

    document.getElementById('btn-obs-copy').addEventListener('click', () => {
      const url = getObsUrl();
      const status = document.getElementById('obs-copy-status');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => {
          status.textContent = 'URL kopiert! In OBS als Browser-Quelle (Breite 460, Höhe 140) einfügen.';
        }).catch(() => {
          status.textContent = url;
        });
      } else {
        status.textContent = url;
      }
    });
  }

  function renderTimersList(ctx) {
    const { state, saveState, esc } = ctx;
    const el = document.getElementById('timers-list');
    const now = Date.now();

    if (!state.timers || state.timers.length === 0) {
      el.innerHTML = '<div class="muted">Keine aktiven Timer. Starte oben einen 1-Klick-Timer!</div>';
      return;
    }

    el.innerHTML = state.timers.map((t) => {
      const remMs = Math.max(0, t.endAt - now);
      const finished = remMs === 0;
      const totalSec = Math.ceil(remMs / 1000);
      const mm = String(Math.floor(totalSec / 60)).padStart(2, '0');
      const ss = String(totalSec % 60).padStart(2, '0');
      return `
        <div class="timer-card ${finished ? 'finished' : ''}">
          <div>
            <strong>${esc(t.label)}</strong>
            <div class="muted">${finished ? 'Fertig!' : 'Läuft...'}</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="timer-clock">${finished ? '00:00' : `${mm}:${ss}`}</span>
            <button class="btn-mini danger" data-del-timer="${esc(t.id)}">×</button>
          </div>
        </div>
      `;
    }).join('');

    el.querySelectorAll('[data-del-timer]').forEach((b) => {
      b.addEventListener('click', () => {
        state.timers = state.timers.filter((t) => t.id !== b.dataset.delTimer);
        saveState();
        renderTimersList(ctx);
      });
    });
  }

  function renderSessionPanel(ctx) {
    const { state, saveState, fmtCr, esc } = ctx;
    const sess = state.session || { startedAt: null, startCredits: state.credits, loggedTotal: 0, entries: [] };
    const panel = document.getElementById('session-tracker-panel');

    const elapsedMs = sess.startedAt ? Math.max(60000, Date.now() - sess.startedAt) : 0;
    const elapsedMin = Math.floor(elapsedMs / 60000);
    const creditDelta = Math.max(0, (state.credits || 0) - (sess.startCredits || 0));
    const earned = Math.max(creditDelta, sess.loggedTotal || 0);
    const rate = elapsedMs > 0 ? Math.round((earned / elapsedMs) * 3600000) : 0;
    state.obsRate = rate;

    panel.innerHTML = `
      <div class="hero-kpis">
        <div class="kpi-box">
          <div class="kpi-label">Session-Verdienst</div>
          <div class="kpi-val">${fmtCr(earned)}</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">Dein echter Schnitt</div>
          <div class="kpi-val ice">${rate.toLocaleString('de-DE')} Cr/h</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">Laufzeit</div>
          <div class="kpi-val amber">${sess.startedAt ? `${elapsedMin} Min.` : 'Bereit'}</div>
        </div>
      </div>

      <div class="add-custom-row" style="margin-top:8px;">
        <input id="sess-log-note" type="text" placeholder="Notiz (z. B. Silikat-Tour)" />
        <input id="sess-log-cr" type="number" min="100" step="500" value="25000" />
        <button id="btn-sess-log" class="btn-primary">+ Tour loggen</button>
      </div>
      <div class="muted" style="margin-bottom:6px;">
        Start-Credits: ${fmtCr(sess.startCredits)} · Klicke „+ Tour loggen“ oder aktualisiere deine Credits oben.
      </div>
      <div class="inv-list" style="max-height:130px;">
        ${(sess.entries || []).slice(0, 8).map((e) => `
          <div class="step-line">
            <span>${esc(e.time)} · ${esc(e.note)}</span>
            <span class="pos">+${fmtCr(e.amount)}</span>
          </div>
        `).join('')}
      </div>
    `;

    document.getElementById('btn-sess-log').addEventListener('click', () => {
      if (!state.session.startedAt) {
        state.session.startedAt = Date.now();
        state.session.startCredits = state.credits;
      }
      const amt = Math.max(0, Math.round(Number(document.getElementById('sess-log-cr').value) || 0));
      const note = document.getElementById('sess-log-note').value.trim() || 'Tour';
      const now = new Date();
      const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      state.session.loggedTotal = (state.session.loggedTotal || 0) + amt;
      state.session.entries.unshift({ time, note, amount: amt });
      state.credits = (state.credits || 0) + amt;
      document.getElementById('cfg-credits').value = state.credits;
      saveState();
      ctx.renderAll();
    });
  }

  function startClockTick(ctx) {
    const tick = () => {
      const now = new Date();
      const wMs = getNextWeeklyResetMs(now);
      const wEl = document.getElementById('cd-weekly');
      const s2El = document.getElementById('cd-season2');
      if (wEl) wEl.textContent = 'Marktwechsel: ' + fmtCountdown(wMs);
      if (s2El) s2El.textContent = 'Staffel 2: AKTIV (After Wipe)';

      // Timers check
      const timers = ctx.state.timers || [];
      let changed = false;
      for (const t of timers) {
        if (!t.pinged && t.endAt <= now.getTime()) {
          t.pinged = true;
          changed = true;
          if (ctx.state.timerSound !== false) playChime();
        }
      }
      if (changed) ctx.saveState();
      const timersPanel = document.getElementById('tab-timers');
      if (timersPanel && timersPanel.classList.contains('active')) {
        renderTimersList(ctx);
      }
      if (root.SpaceGameLoadoutsUI) {
        root.SpaceGameLoadoutsUI.tickRouteTimer(ctx);
      }
    };
    tick();
    setInterval(tick, 1000);
  }

  // ---------- 4. AGRARKOLONIE PLANER ----------

  const COLONY_UI_FIELDS = [
    { key: 'admin', label: 'Verwaltungszentrum', info: '-8 kW' },
    { key: 'bluedome', label: 'Luftkuppel', info: '-2 kW' },
    { key: 'clonecenter', label: 'Klonzentrum', info: '-10 kW (30 Lager)' },
    { key: 'clonepod', label: 'Klonkammer', info: '-6 kW (+3,9 Klone/h)' },
    { key: 'solar', label: 'Solarfeld', info: '+135 kW' },
    { key: 'greenhouse_herb', label: 'Gewächshaus: Heilkraut', info: '-25 kW (12 Slots)' },
    { key: 'greenhouse_wheat', label: 'Gewächshaus: Weizen', info: '-25 kW (12 Slots)' },
    { key: 'greenhouse_hemp', label: 'Gewächshaus: Hanf', info: '-25 kW (12 Slots)' },
    { key: 'insects', label: 'Insektenfarm', info: '-12 kW (6 Slots)' },
    { key: 'pump', label: 'Wasserpumpe', info: '-15 kW (8 Slots)' },
    { key: 'mixer', label: 'Mischanlage (Dünger)', info: '-18 kW (4 Slots)' },
    { key: 'mixer_slag', label: 'Mischanlage (Schlacke)', info: '-18 kW (4 Slots)' },
    { key: 'mill', label: 'Mühle', info: '-10 kW (3 Slots)' },
    { key: 'excavator', label: 'Abbau-Fahrzeug', info: '-20 kW (2 Slots)' },
    { key: 'research', label: 'Forschungsstation', info: '-20 kW (8 Slots)' },
    { key: 'hub', label: 'Gangknoten', info: '0 kW' },
    { key: 'corridor', label: 'Gangstück', info: '0 kW' }
  ];

  const COLONY_PRESETS = {
    booster: { admin: 1, bluedome: 2, clonecenter: 1, clonepod: 5, solar: 2, greenhouse_herb: 3, insects: 1, pump: 1, mixer: 1, excavator: 1, hub: 2, corridor: 6 },
    whisky: { admin: 1, bluedome: 2, clonecenter: 1, clonepod: 5, solar: 2, greenhouse_wheat: 2, mill: 1, insects: 1, pump: 1, mixer: 1, excavator: 1, hub: 2, corridor: 6 },
    hemp: { admin: 1, bluedome: 2, clonecenter: 1, clonepod: 5, solar: 2, greenhouse_hemp: 2, insects: 1, pump: 1, mixer: 1, excavator: 1, hub: 2, corridor: 6 },
    clear: {}
  };

  function initColonyUI(ctx) {
    const { state, saveState } = ctx;
    const sysSel = document.getElementById('col-system');
    sysSel.value = state.colonySystem || 'system_1';
    sysSel.addEventListener('change', (e) => {
      state.colonySystem = e.target.value;
      saveState();
      renderColony(ctx);
    });

    const boostCb = document.getElementById('col-boost');
    boostCb.checked = Boolean(state.colonyBoost);
    boostCb.addEventListener('change', (e) => {
      state.colonyBoost = e.target.checked;
      saveState();
      renderColony(ctx);
    });

    document.querySelectorAll('[data-col-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.colonyCounts = { ...(COLONY_PRESETS[btn.dataset.colPreset] || {}) };
        saveState();
        renderColony(ctx);
      });
    });
  }

  function renderColony(ctx) {
    const { state, saveState, fmtCr, esc } = ctx;
    const counts = state.colonyCounts || {};
    const grid = document.getElementById('col-buildings-grid');

    grid.innerHTML = COLONY_UI_FIELDS.map((f) => {
      const cnt = counts[f.key] || 0;
      return `
        <div class="col-card" data-col-tip-kind="building" data-col-tip-id="${esc(f.key)}">
          <div class="col-card-info">
            <strong>${esc(f.label)}</strong>
            <div class="muted">${esc(f.info)}</div>
          </div>
          <div class="col-counter">
            <button class="btn-mini" data-col-dec="${esc(f.key)}">−</button>
            <span class="col-count-val">${cnt}</span>
            <button class="btn-mini" data-col-inc="${esc(f.key)}">+</button>
          </div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('[data-col-inc]').forEach((b) => {
      b.addEventListener('click', () => {
        const k = b.dataset.colInc;
        state.colonyCounts[k] = (state.colonyCounts[k] || 0) + 1;
        saveState();
        renderColony(ctx);
      });
    });
    grid.querySelectorAll('[data-col-dec]').forEach((b) => {
      b.addEventListener('click', () => {
        const k = b.dataset.colDec;
        state.colonyCounts[k] = Math.max(0, (state.colonyCounts[k] || 0) - 1);
        saveState();
        renderColony(ctx);
      });
    });

    const sim = Calc.simulateColony(counts, {
      systemId: state.colonySystem || 'system_1',
      boostActive: Boolean(state.colonyBoost),
      stockRatio: state.stockRatio,
      occupancy: state.colonyOccupancy
    });

    const limBadge = document.getElementById('col-limit-badge');
    limBadge.textContent = `${sim.totalBuildings} / ${sim.maxBuildings} Gebäude (ohne Gänge)`;
    limBadge.className = 'badge ' + (sim.totalBuildings <= sim.maxBuildings ? 'green' : 'red');

    const effBadge = document.getElementById('col-eff-badge');
    effBadge.textContent = `${sim.effectivePct} % Leistung`;
    effBadge.className = 'badge ' + (sim.warnings.length === 0 ? 'green' : 'amber');

    const warnHtml = sim.warnings.length > 0
      ? `<div class="alert-banner">${sim.warnings.map((w) => `<div>• ${esc(w)}</div>`).join('')}</div>`
      : '';

    const balItems = [
      ['bio_raw_soil', 'Rohboden'],
      ['mat_water', 'Wasser'],
      ['bio_fertilizer', 'Dünger'],
      ['bio_humus', 'Fruchtbare Erde'],
      ['bio_plant_waste', 'Pflanzenreste'],
      ['bio_protein', 'Protein'],
      ['bio_herb', 'Heilkraut'],
      ['bio_wheat', 'Weizen'],
      ['bio_wheat_grist', 'Weizenschrot'],
      ['bio_hemp', 'Hanf']
    ];

    document.getElementById('col-output').innerHTML = `
      ${warnHtml}
      <div class="hero-kpis">
        <div class="kpi-box">
          <div class="kpi-label">Strom-Bilanz</div>
          <div class="kpi-val ${sim.powerNetKw >= 0 ? '' : 'red'}">${sim.powerNetKw >= 0 ? '+' : ''}${sim.powerNetKw} kW</div>
          <div class="muted">${sim.powerGenKw} / ${sim.powerUseKw} kW</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">Klone / Stunde</div>
          <div class="kpi-val ice">${sim.clonesProducedPerHr} / ${sim.clonesNeededPerHr}</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">Ertrag (Veredelt)</div>
          <div class="kpi-val">${fmtCr(sim.refinedHourly)} /h</div>
          <div class="muted">${fmtCr(sim.refinedHourly * 24)} / Tag</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">Gebäude-Kaufpreis</div>
          <div class="kpi-val amber">${fmtCr(sim.totalBuildingBuyCost || 0)}</div>
          <div class="muted">Marktpreis-Schätzung</div>
        </div>
      </div>
      <div class="btn-row" style="margin-top:8px;">
        <button id="btn-col-to-builder" type="button" class="btn-mini accent-btn">📐 In Layout-Builder übernehmen →</button>
      </div>

      <div class="step-block">
        <h3>Stündliche Ressourcen-Bilanz</h3>
        ${balItems.map(([id, name]) => {
          const val = sim.balances[id] || 0;
          const cls = val > 0.05 ? 'pos' : (val < -0.05 ? 'neg' : 'muted');
          return `<div class="step-line" data-col-tip-kind="resource" data-col-tip-id="${esc(id)}"><span>${esc(name)}</span><span class="${cls}">${val > 0 ? '+' : ''}${val} /h</span></div>`;
        }).join('')}
      </div>

      <div class="step-block">
        <h3>Monetarisierung (Labor / Fabrik / Raffinerie)</h3>
        ${sim.monetization.map((m) => `
          <div class="step-line">
            <span>${esc(m.label)}</span>
            <span class="${m.crPerHour > 0 ? 'pos' : 'muted'}">${fmtCr(m.crPerHour)} /h</span>
          </div>
        `).join('')}
      </div>
    `;

    const toBuilderBtn = document.getElementById('btn-col-to-builder');
    if (toBuilderBtn) {
      toBuilderBtn.addEventListener('click', () => {
        if (root.SpaceGameColonyLayoutUI && typeof root.SpaceGameColonyLayoutUI.importFromCalculator === 'function') {
          root.SpaceGameColonyLayoutUI.importFromCalculator();
        }
        if (typeof ctx.switchColonySubtab === 'function') ctx.switchColonySubtab('layout');
      });
    }

    if (root.SpaceGameColonyExtraUI && typeof root.SpaceGameColonyExtraUI.renderColonyExtras === 'function') {
      root.SpaceGameColonyExtraUI.renderColonyExtras({ ...ctx, renderColony });
    }
  }

  // ---------- 5. PVE COMBAT SITE GUIDE ----------

  function initCombatUI(ctx) {
    const { state, saveState, esc } = ctx;
    const sel = document.getElementById('combat-site-select');
    sel.innerHTML = (DATA.combatSites || []).map((s) => {
      const tag = s.systemId === 'system_4' ? ' [PvP-System!]' : '';
      return `<option value="${esc(s.id)}">${esc(s.systemName)} · ${esc(s.name)}${tag}</option>`;
    }).join('');
    sel.value = state.combatSiteId || 'loc_alien_ship';

    sel.addEventListener('change', (e) => {
      state.combatSiteId = e.target.value;
      saveState();
      renderCombat(ctx);
    });

    const leg = document.getElementById('combat-dmg-legend');
    leg.innerHTML = Object.values(DATA.damageTypes || {}).map((dt) => {
      const e = dt.effectiveness || {};
      return `<span class="tag">${esc(dt.name)}: Schild ${Math.round((e.deflector || 0) * 100)}% · Abl. ${Math.round((e.ablator || 0) * 100)}% · Rumpf ${Math.round((e.structure || 0) * 100)}%</span>`;
    }).join('');
  }

  function renderCombat(ctx) {
    const { state, fmtCr, esc } = ctx;
    const ev = Calc.evaluateCombatSite(state.combatSiteId || 'loc_alien_ship', { stockRatio: state.stockRatio });
    if (!ev) return;

    const s = ev.site;
    const details = document.getElementById('combat-site-details');
    details.innerHTML = `
      <div class="grid-2col">
        <div class="panel">
          <div class="panel-head">
            <h2>${esc(s.name)} (${esc(s.systemName)})</h2>
            <span class="badge ${s.systemId === 'system_4' ? 'red' : 'green'}">${s.systemId === 'system_4' ? 'PvP + 2× Kopfgeld' : 'PvE-Zone'}</span>
          </div>
          <div class="hero-kpis">
            <div class="kpi-box">
              <div class="kpi-label">Runden-Kopfgeld</div>
              <div class="kpi-val">${fmtCr(ev.totalBounty)}</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">Ø Beute-Wert</div>
              <div class="kpi-val ice">${fmtCr(ev.expectedLootValue)}</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">Gesamt / Runde</div>
              <div class="kpi-val amber">${fmtCr(ev.totalRoundValue)}</div>
            </div>
          </div>
          <div class="step-block">
            <h3>Taktik &amp; Anforderungen</h3>
            <div class="step-line"><span>Empfohlenes Schiff:</span><strong>${esc(ev.recommendation)}</strong></div>
            <div class="step-line"><span>Max. Wellen-Schaden (DPS):</span><span class="neg">${ev.maxWaveDps} DPS (I:${ev.maxWaveDpsByType.ion} B:${ev.maxWaveDpsByType.ballistic} A:${ev.maxWaveDpsByType.antimatter})</span></div>
            <div class="step-line"><span>Gesamt-HP (alle Wellen):</span><span>${ev.totalHp.toLocaleString('de-DE')} (Schild ${ev.totalDeflector} / Abl. ${ev.totalAblator} / Rumpf ${ev.totalStructure})</span></div>
          </div>

          ${ev.roundLoot.length > 0 ? `
            <div class="step-block">
              <h3>Spezieller Runden-Loot</h3>
              ${ev.roundLoot.map((rl) => `<div class="step-line"><span>${esc(rl.name)}</span><span class="pos">${rl.chancePct} % (~${fmtCr(rl.unitVal)})</span></div>`).join('')}
            </div>` : ''}

          ${ev.blueprintDrops.length > 0 ? `
            <div class="step-block">
              <h3>Bauplan-Dropchancen (Flaggschiff / Dreadnought)</h3>
              ${ev.blueprintDrops.map((bp) => `<div class="step-line"><span>${esc(bp.name)}</span><span class="tag">${bp.chancePct} %</span></div>`).join('')}
            </div>` : ''}
        </div>

        <div class="panel">
          <div class="panel-head">
            <h2>Wellen-Übersicht (${esc(ev.waveSetName)})</h2>
            <span class="muted">45 s Pause je Welle</span>
          </div>
          <div class="card-list">
            ${ev.waves.map((w) => `
              <div class="act-card">
                <div class="act-top">
                  <div class="act-title">Welle ${w.waveNumber}</div>
                  <div class="act-rate">+${fmtCr(w.waveBounty)}</div>
                </div>
                <div class="act-sub">
                  ${w.enemies.map((e) => `<strong>${e.count}×</strong> ${esc(e.name)}`).join(' · ')}
                </div>
                <div class="tag-row">
                  <span class="tag warn">${w.waveDps} DPS</span>
                  <span class="tag">${w.waveHp.toLocaleString('de-DE')} HP</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    const toBuilderBtn = document.getElementById('btn-col-to-builder');
    if (toBuilderBtn) {
      toBuilderBtn.addEventListener('click', () => {
        if (root.SpaceGameColonyLayoutUI && typeof root.SpaceGameColonyLayoutUI.importFromCalculator === 'function') {
          root.SpaceGameColonyLayoutUI.importFromCalculator();
        }
        if (typeof ctx.switchColonySubtab === 'function') ctx.switchColonySubtab('layout');
      });
    }

    if (root.SpaceGameColonyExtraUI && typeof root.SpaceGameColonyExtraUI.renderColonyExtras === 'function') {
      root.SpaceGameColonyExtraUI.renderColonyExtras({ ...ctx, renderColony });
    }
  }

  // ---------- 6. PER-ITEM MARKET FLAGS ----------

  function initFlagsUI(ctx) {
    const { state, saveState, esc } = ctx;
    const sel = document.getElementById('flag-item-select');
    const tradeable = Object.values(DATA.items)
      .filter((it) => it.id !== 'credits' && it.id !== 'energy' && !it.group.startsWith('Schiffe'))
      .sort((a, b) => a.name.localeCompare(b.name, 'de'));
    sel.innerHTML = tradeable.map((it) => `<option value="${esc(it.id)}">${esc(it.name)}</option>`).join('');
    sel.value = 'part_conductors';

    document.getElementById('btn-flag-add').addEventListener('click', () => {
      const id = sel.value;
      const ratio = Number(document.getElementById('flag-ratio-select').value) || 1.0;
      if (!state.itemStockRatios) state.itemStockRatios = {};
      state.itemStockRatios[id] = ratio;
      saveState();
      ctx.renderAll();
    });

    document.getElementById('btn-flags-reset').addEventListener('click', () => {
      state.itemStockRatios = {};
      saveState();
      ctx.renderAll();
    });
  }

  function renderMarketFlags(ctx) {
    const { state, saveState, esc } = ctx;
    const flags = state.itemStockRatios || {};
    const entries = Object.entries(flags);
    const lblCount = document.getElementById('lbl-flags-count');
    if (lblCount) {
      lblCount.textContent = entries.length > 0 ? `(${entries.length} Flags)` : '';
    }

    const list = document.getElementById('flags-list');
    if (!list) return;
    if (entries.length === 0) {
      list.innerHTML = '<div class="muted">Keine individuellen Item-Flags aktiv. Es gilt überall der globale Marktlager-Regler.</div>';
      return;
    }

    list.innerHTML = entries.map(([id, ratio]) => {
      const name = DATA.items[id]?.name || id;
      const pct = Math.round(ratio * 100);
      const cls = ratio < 0.9 ? 'good' : (ratio > 1.2 ? 'bad' : '');
      return `
        <div class="act-card" style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <strong>${esc(name)}</strong>
            <span class="tag ${cls}" style="margin-left:6px;">Lager: ${pct} %</span>
          </div>
          <button class="btn-mini danger" data-del-flag="${esc(id)}">Entfernen</button>
        </div>
      `;
    }).join('');

    list.querySelectorAll('[data-del-flag]').forEach((b) => {
      b.addEventListener('click', () => {
        delete state.itemStockRatios[b.dataset.delFlag];
        saveState();
        ctx.renderAll();
      });
    });
  }

  root.SpaceGameExtraUI = {
    applyDefaultFittingToState,
    initFittingUI,
    renderFitting,
    initGoalUI,
    renderGoalCalculator,
    renderTimePlanner,
    initTimersAndSessionUI,
    renderTimersList,
    renderSessionPanel,
    startClockTick,
    initColonyUI,
    renderColony,
    initCombatUI,
    renderCombat,
    initFlagsUI,
    renderMarketFlags
  };
})(window);

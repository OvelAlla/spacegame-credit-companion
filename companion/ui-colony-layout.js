/* SPACE GAME Credit Companion - Virtueller Kolonie-Layout-Builder (Idee: Robnex) */
(function (root) {
  'use strict';

  const GRID_SIZE = 23;
  const CENTER = 11; // (11,11) = Kolonie-Hub (2x2? 1x1 hub anchor in center)
  const MAX_RADIUS = 10.6;
  const MAX_BUILDINGS = 35;
  const OXYGEN_RADIUS = 5.5; // Luftkuppel-Sauerstoffkreis in Gangstück-Einheiten

  // Footprints (w x h in Gangstück-Einheiten) abgeleitet aus den In-Game-Baumenü-Screenshots
  const TOOLS = [
    { key: 'hub', itemId: 'bld_corridor_hub', label: 'Gangknoten', short: 'KNO', cat: 'Gangnetz', kw: 0, w: 1, h: 1, needsO2: false, color: '#94A3B8' },
    { key: 'corridor', itemId: 'bld_corridor', label: 'Gangstück', short: 'GANG', cat: 'Gangnetz', kw: 0, w: 1, h: 1, needsO2: false, color: '#64748B' },
    { key: 'mixer', itemId: 'bld_soil_mixer', label: 'Mischanlage', short: 'MISCH', cat: 'Landwirtschaft', kw: -18, w: 1, h: 2, needsO2: true, color: '#FB923C' },
    { key: 'insects', itemId: 'bld_insect_farm', label: 'Insektenfarm', short: 'INS', cat: 'Landwirtschaft', kw: -12, w: 1, h: 3, needsO2: true, color: '#EAB308' },
    { key: 'clonepod', itemId: 'bld_clone_pod', label: 'Klonkammer', short: 'KLON', cat: 'Kolonie', kw: -6, w: 1, h: 2, needsO2: true, color: '#F472B6' },
    { key: 'pump', itemId: 'bld_water_pump', label: 'Wasserpumpe', short: 'WASS', cat: 'Landwirtschaft', kw: -15, w: 2, h: 2, needsO2: true, color: '#0EA5E9' },
    { key: 'bluedome', itemId: 'bld_air_dome', label: 'Luftkuppel', short: 'LUFT', cat: 'Kolonie', kw: -2, w: 2, h: 2, needsO2: false, color: '#38BDF8' },
    { key: 'clonecenter', itemId: 'bld_clone_center', label: 'Klonzentrum', short: 'KL-Z', cat: 'Kolonie', kw: -10, w: 2, h: 2, needsO2: true, color: '#EC4899' },
    { key: 'mill', itemId: 'bld_mill', label: 'Mühle', short: 'MÜHL', cat: 'Landwirtschaft', kw: -10, w: 2, h: 2, needsO2: true, color: '#D97706' },
    { key: 'excavator', itemId: 'bld_excavator', label: 'Abbau-Fahrzeug', short: 'ABB', cat: 'Landwirtschaft', kw: -20, w: 2, h: 3, needsO2: true, color: '#F97316' },
    { key: 'solar', itemId: 'bld_solar_field', label: 'Solarfeld', short: 'SOL', cat: 'Kolonie', kw: 135, w: 3, h: 3, needsO2: false, color: '#F59E0B' },
    { key: 'admin', itemId: 'bld_admin_center', label: 'Verwaltung', short: 'ADM', cat: 'Kolonie', kw: -8, w: 3, h: 3, needsO2: true, color: '#A78BFA' },
    { key: 'greenhouse_herb', itemId: 'bld_greenhouse', label: 'Gewächsh. Heilkraut', short: 'HEIL', cat: 'Landwirtschaft', kw: -25, w: 6, h: 6, needsO2: true, color: '#22C55E' },
    { key: 'greenhouse_wheat', itemId: 'bld_greenhouse', label: 'Gewächsh. Weizen', short: 'WEIZ', cat: 'Landwirtschaft', kw: -25, w: 6, h: 6, needsO2: true, color: '#84CC16' },
    { key: 'greenhouse_hemp', itemId: 'bld_greenhouse', label: 'Gewächsh. Hanf', short: 'HANF', cat: 'Landwirtschaft', kw: -25, w: 6, h: 6, needsO2: true, color: '#10B981' },
    { key: 'research', itemId: 'bld_research_station', label: 'Forschungsstat.', short: 'FOR', cat: 'Landwirtschaft', kw: -20, w: 4, h: 7, needsO2: true, color: '#6366F1' },
    { key: 'erase', itemId: null, label: 'Entfernen', short: 'DEL', cat: 'Werkzeug', kw: 0, w: 1, h: 1, needsO2: false, color: '#EF4444' }
  ];

  const TOOL_MAP = Object.fromEntries(TOOLS.map((t) => [t.key, t]));

  // Layout format: Array of { id, type, x, y, w, h }
  const PRESET_LAYOUTS = {
    starter: [
      { id: 'p1', type: 'corridor', x: 11, y: 10, w: 1, h: 1 },
      { id: 'p2', type: 'solar', x: 10, y: 7, w: 3, h: 3 },
      { id: 'p3', type: 'corridor', x: 12, y: 11, w: 1, h: 1 },
      { id: 'p4', type: 'bluedome', x: 13, y: 11, w: 2, h: 2 },
      { id: 'p5', type: 'corridor', x: 10, y: 11, w: 1, h: 1 },
      { id: 'p6', type: 'clonecenter', x: 8, y: 10, w: 2, h: 2 },
      { id: 'p7', type: 'corridor', x: 11, y: 12, w: 1, h: 1 },
      { id: 'p8', type: 'pump', x: 10, y: 13, w: 2, h: 2 }
    ],
    booster: [
      { id: 'b1', type: 'corridor', x: 11, y: 10, w: 1, h: 1 },
      { id: 'b2', type: 'hub', x: 11, y: 9, w: 1, h: 1 },
      { id: 'b3', type: 'solar', x: 8, y: 6, w: 3, h: 3 },
      { id: 'b4', type: 'solar', x: 12, y: 6, w: 3, h: 3 },
      { id: 'b5', type: 'corridor', x: 12, y: 11, w: 1, h: 1 },
      { id: 'b6', type: 'hub', x: 13, y: 11, w: 1, h: 1 },
      { id: 'b7', type: 'greenhouse_herb', x: 14, y: 9, w: 6, h: 6 },
      { id: 'b8', type: 'corridor', x: 10, y: 11, w: 1, h: 1 },
      { id: 'b9', type: 'hub', x: 9, y: 11, w: 1, h: 1 },
      { id: 'b10', type: 'clonecenter', x: 7, y: 10, w: 2, h: 2 },
      { id: 'b11', type: 'clonepod', x: 9, y: 12, w: 1, h: 2 },
      { id: 'b12', type: 'clonepod', x: 9, y: 9, w: 1, h: 2 },
      { id: 'b13', type: 'corridor', x: 11, y: 12, w: 1, h: 1 },
      { id: 'b14', type: 'hub', x: 11, y: 13, w: 1, h: 1 },
      { id: 'b15', type: 'pump', x: 9, y: 14, w: 2, h: 2 },
      { id: 'b16', type: 'insects', x: 12, y: 13, w: 1, h: 3 },
      { id: 'b17', type: 'mixer', x: 11, y: 14, w: 1, h: 2 },
      { id: 'b18', type: 'bluedome', x: 11, y: 7, w: 2, h: 2 }
    ],
    empty: []
  };

  let activeTool = 'solar';
  let rotated = false;

  function getActiveDims() {
    const t = TOOL_MAP[activeTool] || TOOL_MAP.solar;
    return rotated ? { w: t.h, h: t.w } : { w: t.w, h: t.h };
  }

  function inBuildRadius(x, y) {
    return Math.hypot(x - CENTER, y - CENTER) <= MAX_RADIUS;
  }

  function isConnectorType(typeKey) {
    return typeKey === 'core' || typeKey === 'hub' || typeKey === 'corridor';
  }

  function normalizeItems(rawLayout) {
    if (Array.isArray(rawLayout)) return rawLayout;
    // Migrate legacy { "x,y": "type" } if present
    if (rawLayout && typeof rawLayout === 'object') {
      const list = [];
      for (const [k, typeKey] of Object.entries(rawLayout)) {
        const m = /^(\d+),(\d+)$/.exec(k);
        if (!m || !TOOL_MAP[typeKey]) continue;
        const x = Number(m[1]);
        const y = Number(m[2]);
        if (x < GRID_SIZE && y < GRID_SIZE) {
          const t = TOOL_MAP[typeKey];
          list.push({ id: `m_${x}_${y}`, type: typeKey, x, y, w: t.w, h: t.h });
        }
      }
      return list;
    }
    return [];
  }

  function buildOccupancyMap(items) {
    const occ = new Map();
    occ.set(`${CENTER},${CENTER}`, { id: '__core__', type: 'core', x: CENTER, y: CENTER, w: 1, h: 1 });
    for (const it of items) {
      for (let dy = 0; dy < it.h; dy++) {
        for (let dx = 0; dx < it.w; dx++) {
          occ.set(`${it.x + dx},${it.y + dy}`, it);
        }
      }
    }
    return occ;
  }

  function computeConnectedIds(items, occ) {
    const connected = new Set(['__core__']);
    const queue = [{ id: '__core__', type: 'core', x: CENTER, y: CENTER, w: 1, h: 1 }];
    const dirs = [[0, -1], [1, 0], [0, 1], [-1, 0]];

    while (queue.length > 0) {
      const cur = queue.shift();
      if (!isConnectorType(cur.type)) continue;
      for (let dy = 0; dy < cur.h; dy++) {
        for (let dx = 0; dx < cur.w; dx++) {
          const cx = cur.x + dx;
          const cy = cur.y + dy;
          for (const [ox, oy] of dirs) {
            const nb = occ.get(`${cx + ox},${cy + oy}`);
            if (nb && !connected.has(nb.id)) {
              connected.add(nb.id);
              queue.push(nb);
            }
          }
        }
      }
    }
    return connected;
  }

  function canPlaceFootprint(occ, x, y, w, h) {
    for (let dy = 0; dy < h; dy++) {
      for (let dx = 0; dx < w; dx++) {
        const px = x + dx;
        const py = y + dy;
        if (px < 0 || py < 0 || px >= GRID_SIZE || py >= GRID_SIZE) return false;
        if (!inBuildRadius(px, py)) return false;
        if (occ.has(`${px},${py}`)) return false;
      }
    }
    return true;
  }

  function rectTouchesOxygenCircle(it, dome) {
    const cx = dome.x + dome.w / 2;
    const cy = dome.y + dome.h / 2;
    const nearestX = Math.max(it.x, Math.min(cx, it.x + it.w));
    const nearestY = Math.max(it.y, Math.min(cy, it.y + it.h));
    return Math.hypot(cx - nearestX, cy - nearestY) <= OXYGEN_RADIUS;
  }

  function summarizeLayout(items) {
    const occ = buildOccupancyMap(items);
    const connected = computeConnectedIds(items, occ);
    const domes = items.filter((it) => it.type === 'bluedome' && connected.has(it.id));
    const noOxygenIds = new Set();
    const counts = {};
    let totalBuildings = 1; // Central Hub
    let netKw = 0;
    let disconnectedCount = 0;

    for (const it of items) {
      const tool = TOOL_MAP[it.type];
      if (!tool) continue;
      counts[it.type] = (counts[it.type] || 0) + 1;
      if (it.type !== 'corridor' && it.type !== 'hub') {
        totalBuildings += 1;
      }
      netKw += tool.kw;
      if (!connected.has(it.id)) disconnectedCount += 1;
      if (tool.needsO2) {
        const hasO2 = domes.some((d) => rectTouchesOxygenCircle(it, d));
        if (!hasO2) noOxygenIds.add(it.id);
      }
    }

    return { occ, connected, domes, noOxygenIds, counts, totalBuildings, netKw, disconnectedCount };
  }

  function applyCellClick(ctx, gx, gy) {
    if (gx === CENTER && gy === CENTER) return;
    const { state, saveState } = ctx;
    const items = normalizeItems(state.colonyLayout);
    state.colonyLayout = items;
    const occ = buildOccupancyMap(items);
    const hit = occ.get(`${gx},${gy}`);

    if (activeTool === 'erase') {
      if (hit && hit.id !== '__core__') {
        state.colonyLayout = items.filter((it) => it.id !== hit.id);
        saveState();
        renderColonyLayout(ctx);
      }
      return;
    }

    if (hit && hit.id !== '__core__') {
      // In-game rule: hub <-> corridor swap
      if (hit.type === 'corridor' && activeTool === 'hub') {
        hit.type = 'hub';
        saveState();
        renderColonyLayout(ctx);
        return;
      }
      if (hit.type === 'hub' && activeTool === 'corridor') {
        hit.type = 'corridor';
        saveState();
        renderColonyLayout(ctx);
        return;
      }
      // Click same building type -> remove it
      if (hit.type === activeTool) {
        state.colonyLayout = items.filter((it) => it.id !== hit.id);
        saveState();
        renderColonyLayout(ctx);
      }
      return;
    }

    const dims = getActiveDims();
    if (!canPlaceFootprint(occ, gx, gy, dims.w, dims.h)) return;

    items.push({
      id: `c_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      type: activeTool,
      x: gx,
      y: gy,
      w: dims.w,
      h: dims.h
    });
    saveState();
    renderColonyLayout(ctx);
  }

  function renderPalette(ctx) {
    const palEl = document.getElementById('col-layout-palette');
    if (!palEl) return;
    const { esc } = ctx;
    palEl.innerHTML = TOOLS.map((t) => {
      const isAct = t.key === activeTool;
      const w = (isAct && rotated) ? t.h : t.w;
      const h = (isAct && rotated) ? t.w : t.h;
      const sizeTxt = t.key === 'erase' ? '' : `${w}×${h}`;
      const kwTxt = t.kw > 0 ? `+${t.kw}kW` : (t.kw < 0 ? `${t.kw}kW` : '');
      return `
        <button type="button" class="col-tool-btn${isAct ? ' active' : ''}" data-col-tool="${esc(t.key)}" title="${esc(t.label)} (${sizeTxt}${kwTxt ? `, ${kwTxt}` : ''})">
          <span class="col-tool-dot" style="background:${esc(t.color)};"></span>
          <span class="col-tool-name">${esc(t.label)}</span>
          <span class="col-tool-kw">${esc([sizeTxt, kwTxt].filter(Boolean).join(' · '))}</span>
        </button>
      `;
    }).join('');

    palEl.querySelectorAll('[data-col-tool]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTool = btn.dataset.colTool;
        rotated = false;
        updateRotateLabel();
        renderPalette(ctx);
      });
    });
  }

  function updateRotateLabel() {
    const btn = document.getElementById('btn-col-layout-rotate');
    if (!btn) return;
    const dims = getActiveDims();
    btn.textContent = `↻ Drehen (R): ${dims.w}×${dims.h}`;
  }

  function renderColonyLayout(ctx) {
    const svgWrap = document.getElementById('col-layout-svg-wrap');
    if (!svgWrap) return;
    const { state, esc } = ctx;
    const items = normalizeItems(state.colonyLayout);
    state.colonyLayout = items;
    const stats = summarizeLayout(items);

    const badgeBuildings = document.getElementById('col-layout-buildings-badge');
    if (badgeBuildings) {
      badgeBuildings.textContent = `Gebäude: ${stats.totalBuildings} / ${MAX_BUILDINGS}`;
      badgeBuildings.className = `badge ${stats.totalBuildings > MAX_BUILDINGS ? 'red' : 'green'}`;
    }

    const badgePower = document.getElementById('col-layout-power-badge');
    if (badgePower) {
      if (stats.netKw < 0) {
        badgePower.textContent = `⚠ Strom fehlt: ${stats.netKw} kW (Solarfeld bauen!)`;
        badgePower.className = 'badge warn';
      } else {
        badgePower.textContent = `Strom: +${stats.netKw} kW`;
        badgePower.className = 'badge green';
      }
    }

    const badgeNet = document.getElementById('col-layout-network-badge');
    if (badgeNet) {
      badgeNet.textContent = `Gangnetz: ${stats.counts.hub || 0}× Knoten · ${stats.counts.corridor || 0}× Gang`;
    }

    const badgeO2 = document.getElementById('col-layout-o2-badge');
    if (badgeO2) {
      if (stats.noOxygenIds.size > 0) {
        badgeO2.textContent = `⚠ O₂ fehlt: ${stats.noOxygenIds.size} Gebäude`;
        badgeO2.className = 'badge warn';
      } else {
        badgeO2.textContent = `O₂: Alle versorgt (${stats.domes.length}× Kuppel)`;
        badgeO2.className = 'badge green';
      }
    }

    const badgeProd = document.getElementById('col-layout-prod-badge');
    if (badgeProd && root.SpaceGameCalc && typeof root.SpaceGameCalc.calculateCraftingTree === 'function') {
      const grouped = {};
      for (const [key, qty] of Object.entries(stats.counts)) {
        const tool = TOOL_MAP[key];
        if (!tool || !tool.itemId || qty <= 0) continue;
        grouped[tool.itemId] = (grouped[tool.itemId] || 0) + qty;
      }
      const targets = Object.entries(grouped).map(([itemId, qty]) => ({ itemId, qty }));
      if (targets.length === 0) {
        badgeProd.textContent = '⏱️ Bauzeit: 0s';
      } else {
        const netCargo = Math.max(10, Number(state.cargoCapacity || 160) - Number(state.cargoReserve || 0));
        const tree = root.SpaceGameCalc.calculateCraftingTree(targets, {
          systemId: state.systemId,
          stockRatio: state.stockRatio,
          smeltFacility: state.goalUseRefinery ? 'refinery' : 'ship_smelter',
          useAluConductors: state.goalAluCond,
          useHempPlates: state.goalHempPlates,
          cargoCapacity: netCargo
        });
        const fmtDur = ctx.fmtDur || ((s) => `${Math.round(s)}s`);
        badgeProd.textContent = `⏱️ Bauzeit: ${fmtDur(tree.parallelDurationSec)} (3L) / ${fmtDur(tree.singleDurationSec)} (1L) · Roh: ${tree.totalRawVolume} m³`;
      }
    }

    const warnEl = document.getElementById('col-layout-warn');
    if (warnEl) {
      const msgs = [];
      if (stats.disconnectedCount > 0) {
        msgs.push(`${stats.disconnectedCount} Element(e) nicht mit dem Kolonie-Hub verbunden (rot umrandet)`);
      }
      if (stats.noOxygenIds.size > 0) {
        msgs.push(`${stats.noOxygenIds.size} Arbeitsgebäude ohne Sauerstoff (müssen den blauen Luftkuppel-Kreis berühren!)`);
      }
      if (msgs.length > 0) {
        warnEl.textContent = `Hinweis: ${msgs.join(' · ')}.`;
        warnEl.hidden = false;
      } else {
        warnEl.hidden = true;
      }
    }

    const cellPx = 22;
    const sizePx = GRID_SIZE * cellPx;
    const centerPx = (CENTER + 0.5) * cellPx;
    const radiusPx = MAX_RADIUS * cellPx;
    const o2RadiusPx = OXYGEN_RADIUS * cellPx;

    let svg = `<circle cx="${centerPx}" cy="${centerPx}" r="${radiusPx}" fill="none" stroke="rgba(34,197,94,0.35)" stroke-width="1.5" stroke-dasharray="5 4" />`;

    // Luftkuppel oxygen circles
    for (const d of stats.domes) {
      const dcx = (d.x + d.w / 2) * cellPx;
      const dcy = (d.y + d.h / 2) * cellPx;
      svg += `<circle cx="${dcx}" cy="${dcy}" r="${o2RadiusPx}" fill="rgba(56,189,248,0.06)" stroke="rgba(56,189,248,0.55)" stroke-width="1.4" stroke-dasharray="4 3" pointer-events="none" />`;
    }

    // Base grid cells
    for (let y = 0; y < GRID_SIZE; y++) {
      for (let x = 0; x < GRID_SIZE; x++) {
        const inside = inBuildRadius(x, y);
        svg += `<rect class="col-grid-cell${inside ? '' : ' out'}" x="${x * cellPx + 0.5}" y="${y * cellPx + 0.5}" width="${cellPx - 1}" height="${cellPx - 1}" rx="2" data-gx="${x}" data-gy="${y}" />`;
      }
    }

    // Central Hub (11,11)
    svg += `<rect x="${CENTER * cellPx + 1.5}" y="${CENTER * cellPx + 1.5}" width="${cellPx - 3}" height="${cellPx - 3}" rx="4" fill="#F5B700" stroke="#09090B" stroke-width="1.5" pointer-events="none" />`;
    svg += `<text x="${centerPx}" y="${centerPx + 3}" text-anchor="middle" font-size="7" font-weight="800" fill="#09090B" pointer-events="none">HUB</text>`;

    // Placed items (multi-cell footprints)
    for (const it of items) {
      const tool = TOOL_MAP[it.type];
      if (!tool) continue;
      const isConn = stats.connected.has(it.id);
      const rx = it.x * cellPx;
      const ry = it.y * cellPx;
      const rw = it.w * cellPx;
      const rh = it.h * cellPx;

      if (it.type === 'corridor') {
        svg += `<rect x="${rx + 4}" y="${ry + 4}" width="${rw - 8}" height="${rh - 8}" rx="2" fill="#64748B" stroke="${isConn ? '#CBD5E1' : '#EF4444'}" stroke-width="1.2" pointer-events="none" />`;
      } else if (it.type === 'hub') {
        svg += `<circle cx="${rx + rw / 2}" cy="${ry + rh / 2}" r="7" fill="#94A3B8" stroke="${isConn ? '#F8FAFC' : '#EF4444'}" stroke-width="1.5" pointer-events="none" />`;
        svg += `<text x="${rx + rw / 2}" y="${ry + rh / 2 + 2.5}" text-anchor="middle" font-size="6.5" font-weight="800" fill="#09090B" pointer-events="none">K</text>`;
      } else {
        const missingO2 = stats.noOxygenIds.has(it.id);
        const strokeCol = !isConn ? '#EF4444' : (missingO2 ? '#F59E0B' : '#09090B');
        const strokeW = (!isConn || missingO2) ? '2' : '1.3';
        svg += `<rect x="${rx + 2}" y="${ry + 2}" width="${rw - 4}" height="${rh - 4}" rx="4" fill="${esc(tool.color)}" fill-opacity="0.88" stroke="${strokeCol}" stroke-width="${strokeW}" pointer-events="none" />`;
        svg += `<text x="${rx + rw / 2}" y="${ry + rh / 2 + 2.5}" text-anchor="middle" font-size="${it.w >= 3 ? 9 : 6.5}" font-weight="800" fill="#09090B" pointer-events="none">${esc(tool.short)} (${it.w}×${it.h})${missingO2 ? ' ⚠O₂' : ''}</text>`;
      }
    }

    svgWrap.innerHTML = `<svg viewBox="0 0 ${sizePx} ${sizePx}" class="col-layout-svg" role="img" aria-label="Virtueller Kolonie Layout Builder">${svg}</svg>`;

    svgWrap.querySelectorAll('[data-gx]').forEach((el) => {
      el.addEventListener('click', () => {
        applyCellClick(ctx, Number(el.dataset.gx), Number(el.dataset.gy));
      });
    });
  }

  function initColonyLayoutUI(ctx) {
    const { state, saveState } = ctx;
    if (!state.colonyLayout) {
      state.colonyLayout = PRESET_LAYOUTS.starter.map((x) => ({ ...x }));
    } else {
      state.colonyLayout = normalizeItems(state.colonyLayout);
    }

    document.querySelectorAll('[data-col-subtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (typeof ctx.switchColonySubtab === 'function') ctx.switchColonySubtab(btn.dataset.colSubtab);
      });
    });

    const rotBtn = document.getElementById('btn-col-layout-rotate');
    const doRotate = () => {
      rotated = !rotated;
      updateRotateLabel();
      renderPalette(ctx);
    };
    if (rotBtn) rotBtn.addEventListener('click', doRotate);

    document.addEventListener('keydown', (e) => {
      if (e.key.toLowerCase() === 'r' && state.activeTab === 'colony' && state.activeColonySubtab === 'layout') {
        const tag = document.activeElement && document.activeElement.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
          e.preventDefault();
          doRotate();
        }
      }
    });

    document.querySelectorAll('[data-col-layout-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.colLayoutPreset;
        state.colonyLayout = (PRESET_LAYOUTS[key] || []).map((x) => ({ ...x }));
        saveState();
        renderColonyLayout(ctx);
      });
    });

    const btnSync = document.getElementById('btn-col-layout-sync');
    if (btnSync) {
      btnSync.addEventListener('click', () => {
        const stats = summarizeLayout(normalizeItems(state.colonyLayout));
        state.colonyCounts = { ...stats.counts };
        saveState();
        if (root.SpaceGameExtraUI && typeof root.SpaceGameExtraUI.renderColony === 'function') {
          root.SpaceGameExtraUI.renderColony(ctx);
        }
        if (typeof ctx.switchColonySubtab === 'function') ctx.switchColonySubtab('calc');
      });
    }

    const btnGoal = document.getElementById('btn-col-layout-goal');
    if (btnGoal) {
      btnGoal.addEventListener('click', () => {
        const stats = summarizeLayout(normalizeItems(state.colonyLayout));
        const grouped = {};
        for (const [key, qty] of Object.entries(stats.counts)) {
          const tool = TOOL_MAP[key];
          if (!tool || !tool.itemId || qty <= 0) continue;
          grouped[tool.itemId] = (grouped[tool.itemId] || 0) + qty;
        }
        const targets = Object.entries(grouped).map(([itemId, qty]) => ({ itemId, qty }));
        if (targets.length > 0 && typeof ctx.openGoalBatch === 'function') {
          ctx.openGoalBatch(targets);
        }
      });
    }

    const btnExport = document.getElementById('btn-col-layout-export');
    if (btnExport) {
      btnExport.addEventListener('click', () => {
        const json = JSON.stringify({ v: 2, items: normalizeItems(state.colonyLayout) });
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(json).catch(() => {});
        }
        window.prompt('Kolonie-Layout JSON (kopieren & im Discord teilen):', json);
      });
    }

    const btnImport = document.getElementById('btn-col-layout-import');
    if (btnImport) {
      btnImport.addEventListener('click', () => {
        const raw = window.prompt('Kolonie-Layout JSON hier einfügen:');
        if (!raw) return;
        try {
          const parsed = JSON.parse(raw);
          const list = Array.isArray(parsed.items) ? parsed.items : (Array.isArray(parsed) ? parsed : null);
          if (!list) return;
          const clean = list.filter((it) => it && TOOL_MAP[it.type] && Number.isFinite(it.x) && Number.isFinite(it.y) && it.w >= 1 && it.h >= 1);
          state.colonyLayout = clean;
          saveState();
          renderColonyLayout(ctx);
        } catch {
          window.alert('Ungültiges Layout-JSON.');
        }
      });
    }

    updateRotateLabel();
    renderPalette(ctx);
    renderColonyLayout(ctx);
  }

  root.SpaceGameColonyLayoutUI = {
    initColonyLayoutUI,
    renderColonyLayout
  };
})(window);

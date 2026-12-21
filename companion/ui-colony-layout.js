/* SPACE GAME Credit Companion - Virtueller Kolonie-Layout-Builder (Idee: Robnex · Maße: Shorty) */
(function (root) {
  'use strict';

  // 1 Zelle = 7 m (1 Gangstück-Länge = 7,03 m)
  const GRID_SIZE = 71;
  const CENTER = 35; // Kolonie-Hub belegt (33..37, 33..37) = 5x5
  const HUB_MIN = 33;
  const HUB_SIZE = 5;
  const MAX_RADIUS = 33.5; // ~235 m Kolonie-Bauradius
  const MAX_BUILDINGS = 35;
  const OXYGEN_RADIUS = 18.0; // ~126 m Luftkuppel-Sauerstoffkreis

  // Offizielle Maße von Shorty (umgerechnet in 7m-Zellen)
  const TOOLS = [
    { key: 'select', itemId: null, label: 'Auswählen / Verschieben', short: 'MAUS', cat: 'Gangnetz', kw: 0, w: 1, h: 1, needsO2: false, needsHub: false, color: '#38BDF8' },
    { key: 'hub', itemId: 'bld_corridor_hub', label: 'Gangknoten', short: 'KNO', cat: 'Gangnetz', kw: 0, w: 2, h: 2, needsO2: false, needsHub: true, color: '#94A3B8' },
    { key: 'corridor', itemId: 'bld_corridor', label: 'Gangstück', short: 'GANG', cat: 'Gangnetz', kw: 0, w: 1, h: 1, needsO2: false, needsHub: true, color: '#64748B' },
    { key: 'erase', itemId: null, label: 'Entfernen', short: 'DEL', cat: 'Gangnetz', kw: 0, w: 1, h: 1, needsO2: false, needsHub: false, color: '#EF4444' },
    { key: 'solar', itemId: 'bld_solar_field', label: 'Solarfeld (ohne Gang)', short: 'SOLAR', cat: 'Kolonie', kw: 135, w: 7, h: 5, needsO2: false, needsHub: false, color: '#F59E0B' },
    { key: 'bluedome', itemId: 'bld_air_dome', label: 'Luftkuppel', short: 'LUFT', cat: 'Kolonie', kw: -2, w: 3, h: 4, needsO2: false, needsHub: true, color: '#38BDF8' },
    { key: 'admin', itemId: 'bld_admin_center', label: 'Verwaltung', short: 'VERW.', cat: 'Kolonie', kw: -8, w: 16, h: 11, needsO2: true, needsHub: true, color: '#A78BFA' },
    { key: 'clonecenter', itemId: 'bld_clone_center', label: 'Klonzentrum', short: 'KLON-Z', cat: 'Kolonie', kw: -10, w: 3, h: 4, needsO2: true, needsHub: true, color: '#EC4899' },
    { key: 'clonepod', itemId: 'bld_clone_pod', label: 'Klonkammer', short: 'KLON', cat: 'Kolonie', kw: -6, w: 2, h: 2, needsO2: true, needsHub: true, color: '#F472B6' },
    { key: 'greenhouse_herb', itemId: 'bld_greenhouse', label: 'Gewächsh. Heilkraut', short: 'HEILKRAUT', cat: 'Landwirtschaft', kw: -25, w: 20, h: 22, needsO2: true, needsHub: true, color: '#22C55E' },
    { key: 'greenhouse_wheat', itemId: 'bld_greenhouse', label: 'Gewächsh. Weizen', short: 'WEIZEN', cat: 'Landwirtschaft', kw: -25, w: 20, h: 22, needsO2: true, needsHub: true, color: '#84CC16' },
    { key: 'greenhouse_hemp', itemId: 'bld_greenhouse', label: 'Gewächsh. Hanf', short: 'HANF', cat: 'Landwirtschaft', kw: -25, w: 20, h: 22, needsO2: true, needsHub: true, color: '#10B981' },
    { key: 'insects', itemId: 'bld_insect_farm', label: 'Insektenfarm', short: 'INS', cat: 'Landwirtschaft', kw: -12, w: 2, h: 5, needsO2: true, needsHub: true, color: '#EAB308' },
    { key: 'pump', itemId: 'bld_water_pump', label: 'Wasserpumpe', short: 'WASSER', cat: 'Landwirtschaft', kw: -15, w: 3, h: 3, needsO2: true, needsHub: true, color: '#0EA5E9' },
    { key: 'mixer', itemId: 'bld_soil_mixer', label: 'Mischanlage', short: 'MISCH', cat: 'Landwirtschaft', kw: -18, w: 3, h: 2, needsO2: true, needsHub: true, color: '#FB923C' },
    { key: 'mill', itemId: 'bld_mill', label: 'Mühle', short: 'MÜHLE', cat: 'Landwirtschaft', kw: -10, w: 2, h: 5, needsO2: true, needsHub: true, color: '#D97706' },
    { key: 'excavator', itemId: 'bld_excavator', label: 'Abbau-Fahrzeug', short: 'ABBAU', cat: 'Landwirtschaft', kw: -20, w: 9, h: 6, needsO2: true, needsHub: true, color: '#F97316' },
    { key: 'research', itemId: 'bld_research_station', label: 'Forschungsstat.', short: 'FORSCH.', cat: 'Landwirtschaft', kw: -20, w: 22, h: 10, needsO2: true, needsHub: true, color: '#6366F1' }
  ];

  const TOOL_MAP = Object.fromEntries(TOOLS.map((t) => [t.key, t]));

  const PRESET_LAYOUTS = {
    starter: [
      { id: 's1', s7: 1, type: 'solar', x: 16, y: 16, w: 7, h: 5 },
      { id: 's2', s7: 1, type: 'corridor', x: 35, y: 32, w: 1, h: 1 },
      { id: 's3', s7: 1, type: 'corridor', x: 35, y: 31, w: 1, h: 1 },
      { id: 's4', s7: 1, type: 'bluedome', x: 34, y: 27, w: 3, h: 4 },
      { id: 's5', s7: 1, type: 'corridor', x: 32, y: 35, w: 1, h: 1 },
      { id: 's6', s7: 1, type: 'clonecenter', x: 29, y: 33, w: 3, h: 4 },
      { id: 's7', s7: 1, type: 'corridor', x: 38, y: 35, w: 1, h: 1 },
      { id: 's8', s7: 1, type: 'pump', x: 39, y: 34, w: 3, h: 3 }
    ],
    booster: [
      { id: 'b1', s7: 1, type: 'solar', x: 14, y: 12, w: 7, h: 5 },
      { id: 'b2', s7: 1, type: 'solar', x: 22, y: 12, w: 7, h: 5 },
      { id: 'b3', s7: 1, type: 'corridor', x: 35, y: 32, w: 1, h: 1 },
      { id: 'b4', s7: 1, type: 'hub', x: 35, y: 30, w: 2, h: 2 },
      { id: 'b5', s7: 1, type: 'bluedome', x: 34, y: 26, w: 3, h: 4 },
      { id: 'b6', s7: 1, type: 'corridor', x: 38, y: 35, w: 1, h: 1 },
      { id: 'b7', s7: 1, type: 'corridor', x: 39, y: 35, w: 1, h: 1 },
      { id: 'b8', s7: 1, type: 'greenhouse_herb', x: 40, y: 24, w: 20, h: 22 },
      { id: 'b9', s7: 1, type: 'corridor', x: 32, y: 35, w: 1, h: 1 },
      { id: 'b10', s7: 1, type: 'hub', x: 30, y: 34, w: 2, h: 2 },
      { id: 'b11', s7: 1, type: 'clonecenter', x: 27, y: 33, w: 3, h: 4 },
      { id: 'b12', s7: 1, type: 'clonepod', x: 30, y: 32, w: 2, h: 2 },
      { id: 'b13', s7: 1, type: 'clonepod', x: 30, y: 36, w: 2, h: 2 },
      { id: 'b14', s7: 1, type: 'corridor', x: 35, y: 38, w: 1, h: 1 },
      { id: 'b15', s7: 1, type: 'hub', x: 35, y: 39, w: 2, h: 2 },
      { id: 'b16', s7: 1, type: 'pump', x: 32, y: 39, w: 3, h: 3 },
      { id: 'b17', s7: 1, type: 'insects', x: 37, y: 39, w: 2, h: 5 },
      { id: 'b18', s7: 1, type: 'mixer', x: 34, y: 41, w: 3, h: 2 }
    ],
    empty: []
  };

  let activeTool = 'select';
  let rotated = false;
  let movingItem = null;
  let dragCorridorStart = null;
  let dragCorridorMoved = false;

  function getActiveDims() {
    if (activeTool === 'select' && movingItem) {
      return rotated ? { w: movingItem.h, h: movingItem.w } : { w: movingItem.w, h: movingItem.h };
    }
    const t = TOOL_MAP[activeTool] || TOOL_MAP.solar;
    return rotated ? { w: t.h, h: t.w } : { w: t.w, h: t.h };
  }

  function getStraightCorridorPath(x0, y0, x1, y1, maxCells) {
    const dx = x1 - x0;
    const dy = y1 - y0;
    const cells = [];
    if (Math.abs(dx) >= Math.abs(dy)) {
      const step = dx >= 0 ? 1 : -1;
      const count = Math.min(maxCells, Math.abs(dx) + 1);
      for (let i = 0; i < count; i++) cells.push({ x: x0 + i * step, y: y0 });
    } else {
      const step = dy >= 0 ? 1 : -1;
      const count = Math.min(maxCells, Math.abs(dy) + 1);
      for (let i = 0; i < count; i++) cells.push({ x: x0, y: y0 + i * step });
    }
    return cells;
  }

  function inBuildRadius(x, y) {
    return Math.hypot(x - CENTER, y - CENTER) <= MAX_RADIUS;
  }

  function isConnectorType(typeKey) {
    return typeKey === 'core' || typeKey === 'hub' || typeKey === 'corridor';
  }

  function normalizeItems(rawLayout) {
    if (Array.isArray(rawLayout)) {
      if (rawLayout.length > 0 && !rawLayout[0].s7) {
        return PRESET_LAYOUTS.starter.map((x) => ({ ...x }));
      }
      return rawLayout;
    }
    return PRESET_LAYOUTS.starter.map((x) => ({ ...x }));
  }

  function buildOccupancyMap(items) {
    const occ = new Map();
    const coreObj = { id: '__core__', type: 'core', x: HUB_MIN, y: HUB_MIN, w: HUB_SIZE, h: HUB_SIZE };
    for (let dy = 0; dy < HUB_SIZE; dy++) {
      for (let dx = 0; dx < HUB_SIZE; dx++) {
        occ.set(`${HUB_MIN + dx},${HUB_MIN + dy}`, coreObj);
      }
    }
    for (const it of items) {
      for (let dy = 0; dy < it.h; dy++) {
        for (let dx = 0; dx < it.w; dx++) {
          occ.set(`${it.x + dx},${it.y + dy}`, it);
        }
      }
    }
    return occ;
  }

  function computeConnectedIds(occ) {
    const connected = new Set(['__core__']);
    const queue = [{ id: '__core__', type: 'core', x: HUB_MIN, y: HUB_MIN, w: HUB_SIZE, h: HUB_SIZE }];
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
    const connected = computeConnectedIds(occ);
    const domes = items.filter((it) => it.type === 'bluedome' && connected.has(it.id));
    const noOxygenIds = new Set();
    const cornerErrorIds = new Set();
    const counts = {};
    let totalBuildings = 1;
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
      if (tool.needsHub && !connected.has(it.id)) disconnectedCount += 1;
      if (it.type === 'corridor') {
        const hasH = occ.has(`${it.x - 1},${it.y}`) || occ.has(`${it.x + 1},${it.y}`);
        const hasV = occ.has(`${it.x},${it.y - 1}`) || occ.has(`${it.x},${it.y + 1}`);
        if (hasH && hasV) cornerErrorIds.add(it.id);
      }
      if (tool.needsO2) {
        const hasO2 = domes.some((d) => rectTouchesOxygenCircle(it, d));
        if (!hasO2) noOxygenIds.add(it.id);
      }
    }

    return { occ, connected, domes, noOxygenIds, cornerErrorIds, counts, totalBuildings, netKw, disconnectedCount };
  }

  function applyCellClick(ctx, gx, gy) {
    const { state, saveState } = ctx;
    const items = normalizeItems(state.colonyLayout);
    state.colonyLayout = items;
    const occ = buildOccupancyMap(items);
    const hit = occ.get(`${gx},${gy}`);

    if (activeTool === 'select') {
      if (!movingItem) {
        if (hit && hit.id !== '__core__') {
          movingItem = { ...hit };
          rotated = false;
          state.colonyLayout = items.filter((it) => it.id !== hit.id);
          updateRotateLabel();
          renderColonyLayout(ctx);
        }
        return;
      }
      const dims = getActiveDims();
      if (!canPlaceFootprint(occ, gx, gy, dims.w, dims.h)) return;
      items.push({
        id: movingItem.id,
        s7: 1,
        type: movingItem.type,
        x: gx,
        y: gy,
        w: dims.w,
        h: dims.h
      });
      movingItem = null;
      rotated = false;
      updateRotateLabel();
      saveState();
      renderColonyLayout(ctx);
      return;
    }

    if (hit && hit.id === '__core__') return;

    if (activeTool === 'erase') {
      if (hit) {
        state.colonyLayout = items.filter((it) => it.id !== hit.id);
        saveState();
        renderColonyLayout(ctx);
      }
      return;
    }

    if (hit) {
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
      s7: 1,
      type: activeTool,
      x: gx,
      y: gy,
      w: dims.w,
      h: dims.h
    });
    saveState();
    renderColonyLayout(ctx);
  }

  function drawBuildingArtwork(it, tool, rx, ry, rw, rh, isConn, missingO2, esc) {
    const cx = rx + rw / 2;
    const cy = ry + rh / 2;
    const needsCheck = tool.needsHub && !isConn;
    const statusStroke = needsCheck ? '#EF4444' : (missingO2 ? '#F59E0B' : 'rgba(15, 23, 42, 0.92)');
    const statusW = (needsCheck || missingO2) ? 2 : 1.2;
    let art = '';

    art += `<rect x="${rx + 1.5}" y="${ry + 2.5}" width="${Math.max(2, rw - 3)}" height="${Math.max(2, rh - 3)}" rx="4" fill="rgba(0,0,0,0.42)" pointer-events="none" />`;

    if (it.type === 'solar') {
      art += `<rect x="${rx + 1}" y="${ry + 1}" width="${rw - 2}" height="${rh - 2}" rx="3" fill="#1E293B" stroke="${statusStroke}" stroke-width="${statusW}" pointer-events="none" />`;
      const pad = 4;
      const pw = (rw - pad * 2 - 4) / 3;
      const ph = (rh - pad * 2 - 2) / 2;
      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 3; c++) {
          art += `<rect x="${rx + pad + c * (pw + 2)}" y="${ry + pad + r * (ph + 2)}" width="${pw}" height="${ph}" rx="1" fill="url(#colSolarGrad)" stroke="#93C5FD" stroke-width="0.5" pointer-events="none" />`;
        }
      }
      art += `<text x="${cx}" y="${cy + 3}" text-anchor="middle" font-size="8" font-weight="800" fill="#FDE047" pointer-events="none">SOLAR</text>`;
    } else if (it.type.startsWith('greenhouse_')) {
      const rDome = Math.min(rw, rh) * 0.47;
      art += `<rect x="${rx + 1}" y="${ry + 1}" width="${rw - 2}" height="${rh - 2}" rx="6" fill="rgba(22, 101, 52, 0.24)" stroke="${statusStroke}" stroke-width="${statusW}" pointer-events="none" />`;
      art += `<circle cx="${cx}" cy="${cy}" r="${rDome}" fill="${esc(tool.color)}" fill-opacity="0.26" stroke="#86EFAC" stroke-width="1.5" pointer-events="none" />`;
      for (let a = 0; a < 6; a++) {
        const ang = (a * Math.PI) / 3;
        art += `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.cos(ang) * rDome).toFixed(1)}" y2="${(cy + Math.sin(ang) * rDome).toFixed(1)}" stroke="rgba(187,247,208,0.45)" stroke-width="0.9" pointer-events="none" />`;
      }
      art += `<circle cx="${cx}" cy="${cy}" r="${(rDome * 0.52).toFixed(1)}" fill="none" stroke="rgba(187,247,208,0.45)" stroke-width="0.9" pointer-events="none" />`;
      art += `<rect x="${cx - 34}" y="${cy - 8}" width="68" height="16" rx="4" fill="rgba(9,9,11,0.75)" pointer-events="none" />`;
      art += `<text x="${cx}" y="${cy + 3}" text-anchor="middle" font-size="9" font-weight="800" fill="#BBF7D0" pointer-events="none">${esc(tool.short)}</text>`;
    } else if (it.type === 'bluedome') {
      const rDome = Math.min(rw, rh) * 0.42;
      art += `<rect x="${rx + 1}" y="${ry + 1}" width="${rw - 2}" height="${rh - 2}" rx="4" fill="#0F172A" stroke="${statusStroke}" stroke-width="${statusW}" pointer-events="none" />`;
      art += `<circle cx="${cx}" cy="${cy}" r="${rDome}" fill="url(#colDomeGrad)" stroke="#7DD3FC" stroke-width="1.2" pointer-events="none" />`;
      art += `<text x="${cx}" y="${cy + 3}" text-anchor="middle" font-size="7.5" font-weight="800" fill="#F0F9FF" pointer-events="none">O₂</text>`;
    } else if (it.type === 'research') {
      art += `<rect x="${rx + 1}" y="${ry + 1}" width="${rw - 2}" height="${rh - 2}" rx="5" fill="#1E1B4B" stroke="${statusStroke}" stroke-width="${statusW}" pointer-events="none" />`;
      const isWide = rw >= rh;
      if (isWide) {
        const ringR = rh * 0.36;
        art += `<circle cx="${rx + rw * 0.28}" cy="${cy}" r="${ringR}" fill="none" stroke="#A5B4FC" stroke-width="4" pointer-events="none" />`;
        art += `<rect x="${rx + rw * 0.56}" y="${ry + 8}" width="${rw * 0.36}" height="${rh - 16}" rx="4" fill="#4F46E5" stroke="#C7D2FE" stroke-width="0.9" pointer-events="none" />`;
      } else {
        const ringR = rw * 0.36;
        art += `<circle cx="${cx}" cy="${ry + rh * 0.28}" r="${ringR}" fill="none" stroke="#A5B4FC" stroke-width="4" pointer-events="none" />`;
        art += `<rect x="${rx + 8}" y="${ry + rh * 0.56}" width="${rw - 16}" height="${rh * 0.36}" rx="4" fill="#4F46E5" stroke="#C7D2FE" stroke-width="0.9" pointer-events="none" />`;
      }
      art += `<text x="${cx}" y="${cy + 3}" text-anchor="middle" font-size="9" font-weight="800" fill="#EEF2FF" pointer-events="none">FORSCH.</text>`;
    } else if (it.type === 'admin') {
      art += `<rect x="${rx + 1}" y="${ry + 1}" width="${rw - 2}" height="${rh - 2}" rx="5" fill="#2E1065" stroke="${statusStroke}" stroke-width="${statusW}" pointer-events="none" />`;
      art += `<rect x="${rx + 8}" y="${ry + 8}" width="${rw - 16}" height="${rh - 16}" rx="3" fill="none" stroke="#C4B5FD" stroke-width="1" pointer-events="none" />`;
      art += `<text x="${cx}" y="${cy + 3}" text-anchor="middle" font-size="9" font-weight="800" fill="#EDE9FE" pointer-events="none">VERWALTUNG</text>`;
    } else {
      art += `<rect x="${rx + 1}" y="${ry + 1}" width="${rw - 2}" height="${rh - 2}" rx="3" fill="${esc(tool.color)}" fill-opacity="0.88" stroke="${statusStroke}" stroke-width="${statusW}" pointer-events="none" />`;
      if (rw >= 18) {
        art += `<text x="${cx}" y="${cy + 2.5}" text-anchor="middle" font-size="6.5" font-weight="800" fill="#09090B" pointer-events="none">${esc(tool.short)}</text>`;
      }
    }

    if (missingO2) {
      art += `<rect x="${rx + 2}" y="${ry + 2}" width="20" height="10" rx="2.5" fill="#F59E0B" stroke="#09090B" stroke-width="0.7" pointer-events="none" />`;
      art += `<text x="${rx + 12}" y="${ry + 9.5}" text-anchor="middle" font-size="6.5" font-weight="900" fill="#09090B" pointer-events="none">⚠O₂</text>`;
    }
    return art;
  }

  function renderPalette(ctx) {
    const palEl = document.getElementById('col-layout-palette');
    if (!palEl) return;
    const { esc } = ctx;
    const cats = ['Gangnetz', 'Kolonie', 'Landwirtschaft'];
    palEl.innerHTML = cats.map((cat) => {
      const catTools = TOOLS.filter((t) => t.cat === cat);
      const btns = catTools.map((t) => {
        const isAct = t.key === activeTool;
        const w = (isAct && rotated) ? t.h : t.w;
        const h = (isAct && rotated) ? t.w : t.h;
        const sizeTxt = (t.key === 'erase' || t.key === 'select') ? '' : `${w}×${h}`;
        const kwTxt = t.kw > 0 ? `+${t.kw}kW` : (t.kw < 0 ? `${t.kw}kW` : '');
        return `
          <button type="button" class="col-tool-btn${isAct ? ' active' : ''}" data-col-tool="${esc(t.key)}" title="${esc(t.label)} (${sizeTxt}${kwTxt ? `, ${kwTxt}` : ''})">
            <span class="col-tool-dot" style="background:${esc(t.color)};"></span>
            <span class="col-tool-name">${esc(t.label)}</span>
            <span class="col-tool-kw">${esc([sizeTxt, kwTxt].filter(Boolean).join(' · '))}</span>
          </button>
        `;
      }).join('');
      return `<div class="col-pal-group"><div class="col-pal-cat">${esc(cat)}</div><div class="col-pal-items">${btns}</div></div>`;
    }).join('');

    palEl.querySelectorAll('[data-col-tool]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (movingItem) {
          const items = normalizeItems(ctx.state.colonyLayout);
          items.push(movingItem);
          ctx.state.colonyLayout = items;
          movingItem = null;
          renderColonyLayout(ctx);
        }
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
      if (stats.cornerErrorIds.size > 0) {
        msgs.push(`${stats.cornerErrorIds.size} Gangstück(e) bilden eine 90°-Ecke ohne Gangknoten (rot — dort muss ein Gangknoten dazwischen!)`);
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

    const cellPx = 8;
    const sizePx = GRID_SIZE * cellPx;
    const centerPx = (CENTER + 0.5) * cellPx;
    const radiusPx = MAX_RADIUS * cellPx;
    const o2RadiusPx = OXYGEN_RADIUS * cellPx;

    let svg = `
      <defs>
        <radialGradient id="colMarsBg" cx="50%" cy="50%" r="65%">
          <stop offset="0%" stop-color="#381E14" />
          <stop offset="60%" stop-color="#22130D" />
          <stop offset="100%" stop-color="#120B09" />
        </radialGradient>
        <pattern id="colGridPattern" width="${cellPx}" height="${cellPx}" patternUnits="userSpaceOnUse">
          <path d="M ${cellPx} 0 L 0 0 0 ${cellPx}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="0.6" />
        </pattern>
        <linearGradient id="colSolarGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1D4ED8" />
          <stop offset="100%" stop-color="#1E3A8A" />
        </linearGradient>
        <radialGradient id="colDomeGrad" cx="35%" cy="35%" r="70%">
          <stop offset="0%" stop-color="#BAE6FD" />
          <stop offset="55%" stop-color="#0284C7" />
          <stop offset="100%" stop-color="#0C4A6E" />
        </radialGradient>
      </defs>
      <rect width="${sizePx}" height="${sizePx}" fill="url(#colMarsBg)" />
      <rect width="${sizePx}" height="${sizePx}" fill="url(#colGridPattern)" />
      <circle cx="110" cy="95" r="32" fill="rgba(0,0,0,0.16)" stroke="rgba(255,180,120,0.06)" stroke-width="1" />
      <circle cx="460" cy="445" r="42" fill="rgba(0,0,0,0.18)" stroke="rgba(255,180,120,0.06)" stroke-width="1" />
      <circle cx="435" cy="120" r="22" fill="rgba(0,0,0,0.14)" />
      <circle cx="${centerPx}" cy="${centerPx}" r="${radiusPx}" fill="rgba(34,197,94,0.03)" stroke="rgba(34,197,94,0.5)" stroke-width="1.6" stroke-dasharray="6 4" />
    `;

    // Luftkuppel oxygen circles
    for (const d of stats.domes) {
      const dcx = (d.x + d.w / 2) * cellPx;
      const dcy = (d.y + d.h / 2) * cellPx;
      svg += `<circle cx="${dcx}" cy="${dcy}" r="${o2RadiusPx}" fill="rgba(56,189,248,0.08)" stroke="rgba(56,189,248,0.62)" stroke-width="1.4" stroke-dasharray="4 3" />`;
    }

    // Central Hub (33..37, 33..37) = 5x5 with turquoise ring
    const hubPx = HUB_MIN * cellPx;
    const hubSizePx = HUB_SIZE * cellPx;
    svg += `<circle cx="${centerPx}" cy="${centerPx}" r="${hubSizePx * 0.56}" fill="#0F172A" stroke="#22D3EE" stroke-width="3" />`;
    svg += `<rect x="${hubPx + 2}" y="${hubPx + 2}" width="${hubSizePx - 4}" height="${hubSizePx - 4}" rx="6" fill="#F5B700" stroke="#09090B" stroke-width="1.4" />`;
    svg += `<text x="${centerPx}" y="${centerPx + 3}" text-anchor="middle" font-size="8" font-weight="900" fill="#09090B">HUB</text>`;

    // Corridors & hubs first
    for (const it of items) {
      if (!isConnectorType(it.type)) continue;
      const isConn = stats.connected.has(it.id) && !stats.cornerErrorIds.has(it.id);
      const rx = it.x * cellPx;
      const ry = it.y * cellPx;
      const rw = it.w * cellPx;
      const rh = it.h * cellPx;
      if (it.type === 'corridor') {
        svg += `<rect x="${rx + 1}" y="${ry + 1}" width="${rw - 2}" height="${rh - 2}" rx="1.5" fill="#64748B" stroke="${isConn ? '#E2E8F0' : '#EF4444'}" stroke-width="0.9" />`;
      } else if (it.type === 'hub') {
        svg += `<rect x="${rx + 1}" y="${ry + 1}" width="${rw - 2}" height="${rh - 2}" rx="3" fill="#94A3B8" stroke="${isConn ? '#F8FAFC' : '#EF4444'}" stroke-width="1.2" />`;
        svg += `<text x="${rx + rw / 2}" y="${ry + rh / 2 + 2.5}" text-anchor="middle" font-size="6.5" font-weight="900" fill="#09090B">K</text>`;
      }
    }

    // Buildings
    for (const it of items) {
      if (isConnectorType(it.type)) continue;
      const tool = TOOL_MAP[it.type];
      if (!tool) continue;
      const isConn = stats.connected.has(it.id) && !stats.cornerErrorIds.has(it.id);
      const missingO2 = stats.noOxygenIds.has(it.id);
      svg += drawBuildingArtwork(it, tool, it.x * cellPx, it.y * cellPx, it.w * cellPx, it.h * cellPx, isConn, missingO2, esc);
    }

    svg += `<g id="col-ghost-layer" pointer-events="none"></g>`;

    svgWrap.innerHTML = `
      <svg viewBox="0 0 ${sizePx} ${sizePx}" class="col-layout-svg" role="img" aria-label="Virtueller Kolonie Layout Builder">${svg}</svg>
      <div class="col-layout-legend">
        <span><i style="background:#22C55E;"></i> Bauradius (~235 m)</span>
        <span><i style="background:#38BDF8;"></i> O₂-Kreis</span>
        <span><i style="background:#F59E0B;"></i> Solar (ohne Gang)</span>
        <span><i style="background:#EF4444;"></i> Keine Hub-Verbindung</span>
      </div>
    `;

    const svgEl = svgWrap.querySelector('.col-layout-svg');
    const ghostLayer = document.getElementById('col-ghost-layer');
    if (svgEl) {
      const toGridCoords = (ev) => {
        const rect = svgEl.getBoundingClientRect();
        const gx = Math.max(0, Math.min(GRID_SIZE - 1, Math.floor(((ev.clientX - rect.left) / rect.width) * GRID_SIZE)));
        const gy = Math.max(0, Math.min(GRID_SIZE - 1, Math.floor(((ev.clientY - rect.top) / rect.height) * GRID_SIZE)));
        return { gx, gy };
      };

      svgEl.addEventListener('mousedown', (ev) => {
        if (ev.button !== 0) return;
        if (activeTool === 'corridor') {
          dragCorridorStart = toGridCoords(ev);
          dragCorridorMoved = false;
        }
      });

      svgEl.addEventListener('mousemove', (ev) => {
        if (!ghostLayer) return;
        const { gx, gy } = toGridCoords(ev);
        if (activeTool === 'corridor' && dragCorridorStart) {
          if (gx !== dragCorridorStart.gx || gy !== dragCorridorStart.gy) dragCorridorMoved = true;
          const path = getStraightCorridorPath(dragCorridorStart.gx, dragCorridorStart.gy, gx, gy, 10);
          ghostLayer.innerHTML = path.map((p) => {
            const ok = canPlaceFootprint(stats.occ, p.x, p.y, 1, 1);
            return `<rect x="${p.x * cellPx}" y="${p.y * cellPx}" width="${cellPx}" height="${cellPx}" rx="2" fill="${ok ? 'rgba(34,197,94,0.34)' : 'rgba(239,68,68,0.34)'}" stroke="${ok ? '#22C55E' : '#EF4444'}" stroke-width="1.3" />`;
          }).join('') + `<text x="${gx * cellPx + cellPx + 4}" y="${gy * cellPx + 10}" fill="#F8FAFC" font-size="10" font-weight="700">${path.length}/10 Gang</text>`;
          return;
        }
        if (activeTool === 'select' && !movingItem) {
          const hit = stats.occ.get(`${gx},${gy}`);
          if (hit && hit.id !== '__core__') {
            ghostLayer.innerHTML = `<rect x="${hit.x * cellPx}" y="${hit.y * cellPx}" width="${hit.w * cellPx}" height="${hit.h * cellPx}" rx="3" fill="rgba(56,189,248,0.18)" stroke="#38BDF8" stroke-width="1.6" stroke-dasharray="4 2" />`;
          } else {
            ghostLayer.innerHTML = '';
          }
          return;
        }
        if (activeTool === 'erase') {
          ghostLayer.innerHTML = `<rect x="${gx * cellPx}" y="${gy * cellPx}" width="${cellPx}" height="${cellPx}" rx="2" fill="rgba(239,68,68,0.35)" stroke="#EF4444" stroke-width="1.5" />`;
          return;
        }
        const dims = getActiveDims();
        const ok = canPlaceFootprint(stats.occ, gx, gy, dims.w, dims.h);
        const rx = gx * cellPx;
        const ry = gy * cellPx;
        const rw = dims.w * cellPx;
        const rh = dims.h * cellPx;
        let gHtml = `<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" rx="3" fill="${ok ? 'rgba(34,197,94,0.28)' : 'rgba(239,68,68,0.28)'}" stroke="${ok ? '#22C55E' : '#EF4444'}" stroke-width="1.5" />`;
        const effType = (activeTool === 'select' && movingItem) ? movingItem.type : activeTool;
        if (effType === 'bluedome') {
          const dcx = (gx + dims.w / 2) * cellPx;
          const dcy = (gy + dims.h / 2) * cellPx;
          gHtml += `<circle cx="${dcx}" cy="${dcy}" r="${o2RadiusPx}" fill="rgba(56,189,248,0.08)" stroke="#38BDF8" stroke-width="1.3" stroke-dasharray="4 3" />`;
        }
        ghostLayer.innerHTML = gHtml;
      });

      svgEl.addEventListener('mouseup', (ev) => {
        if (activeTool === 'corridor' && dragCorridorStart) {
          const end = toGridCoords(ev);
          const path = getStraightCorridorPath(dragCorridorStart.gx, dragCorridorStart.gy, end.gx, end.gy, 10);
          const wasDrag = dragCorridorMoved || path.length > 1;
          dragCorridorStart = null;
          if (wasDrag) {
            const items = normalizeItems(state.colonyLayout);
            const occ = buildOccupancyMap(items);
            let added = 0;
            for (const p of path) {
              if (canPlaceFootprint(occ, p.x, p.y, 1, 1)) {
                const newItem = {
                  id: `c_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
                  s7: 1,
                  type: 'corridor',
                  x: p.x,
                  y: p.y,
                  w: 1,
                  h: 1
                };
                items.push(newItem);
                occ.set(`${p.x},${p.y}`, newItem);
                added++;
              }
            }
            if (added > 0) {
              state.colonyLayout = items;
              saveState();
              renderColonyLayout(ctx);
            }
          }
        }
      });

      svgEl.addEventListener('mouseleave', () => {
        dragCorridorStart = null;
        if (ghostLayer) ghostLayer.innerHTML = '';
      });

      svgEl.addEventListener('click', (ev) => {
        if (dragCorridorMoved) {
          dragCorridorMoved = false;
          return;
        }
        const { gx, gy } = toGridCoords(ev);
        applyCellClick(ctx, gx, gy);
      });
    }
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

    const importFromCalculator = () => {
      const counts = state.colonyCounts || {};
      const items = [];
      const addItem = (type, x, y, w, h) => {
        const it = { id: `imp_${items.length + 1}`, s7: 1, type, x, y, w, h };
        items.push(it);
        return it;
      };
      const occ = buildOccupancyMap(items);
      const tryPlace = (type, x, y, rot) => {
        const t = TOOL_MAP[type];
        if (!t) return false;
        const w = rot ? t.h : t.w;
        const h = rot ? t.w : t.h;
        if (!canPlaceFootprint(occ, x, y, w, h)) return false;
        const it = addItem(type, x, y, w, h);
        for (let yy = y; yy < y + h; yy++) {
          for (let xx = x; xx < x + w; xx++) occ.set(`${xx},${yy}`, it);
        }
        return true;
      };

      const solarCnt = Math.max(0, Number(counts.solar || 0));
      let sx = 12;
      let sy = 10;
      for (let i = 0; i < solarCnt; i++) {
        while (sy < 26 && !tryPlace('solar', sx, sy, false)) {
          sx += 8;
          if (sx > 52) { sx = 12; sy += 6; }
        }
      }

      const queue = [];
      const order = [
        'bluedome', 'clonecenter', 'clonepod', 'pump', 'mixer', 'mixer_slag',
        'insects', 'mill', 'admin', 'excavator', 'research',
        'greenhouse_herb', 'greenhouse_wheat', 'greenhouse_hemp'
      ];
      for (const k of order) {
        const mappedType = k === 'mixer_slag' ? 'mixer' : k;
        const q = Math.max(0, Number(counts[k] || 0));
        for (let i = 0; i < q; i++) queue.push(mappedType);
      }

      tryPlace('corridor', 35, 32, false);
      tryPlace('corridor', 35, 38, false);
      tryPlace('corridor', 32, 35, false);
      tryPlace('corridor', 38, 35, false);

      for (const type of queue) {
        let placed = false;
        for (let r = 1; r <= 28 && !placed; r++) {
          for (let dy = -r; dy <= r && !placed; dy++) {
            for (let dx = -r; dx <= r && !placed; dx++) {
              if (Math.abs(dx) !== r && Math.abs(dy) !== r) continue;
              const px = CENTER + dx;
              const py = CENTER + dy;
              if (tryPlace(type, px, py, false) || tryPlace(type, px, py, true)) {
                placed = true;
              }
            }
          }
        }
      }

      state.colonyLayout = items;
      saveState();
      renderColonyLayout(ctx);
    };

    const btnFromCalc = document.getElementById('btn-col-layout-from-calc');
    if (btnFromCalc) btnFromCalc.addEventListener('click', importFromCalculator);
    root.SpaceGameColonyLayoutUI.importFromCalculator = importFromCalculator;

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
        const json = JSON.stringify({ v: 3, s7: 1, items: normalizeItems(state.colonyLayout) });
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
          const clean = list
            .filter((it) => it && TOOL_MAP[it.type] && Number.isFinite(it.x) && Number.isFinite(it.y) && it.w >= 1 && it.h >= 1)
            .map((it) => ({ ...it, s7: 1 }));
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

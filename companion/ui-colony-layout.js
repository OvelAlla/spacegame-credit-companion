/* SPACE GAME Credit Companion - Virtueller Kolonie-Layout-Builder (Idee: Robnex) */
(function (root) {
  'use strict';

  const GRID_SIZE = 23;
  const CENTER = 11; // (11,11) = Kolonie-Hub
  const MAX_RADIUS = 10.6;
  const MAX_BUILDINGS = 35;
  const OXYGEN_RADIUS = 5.5; // Luftkuppel-Sauerstoffkreis in Gangstück-Einheiten

  // Footprints (w x h in Gangstück-Einheiten) abgeleitet aus den In-Game-Baumenü-Screenshots
  const TOOLS = [
    { key: 'hub', itemId: 'bld_corridor_hub', label: 'Gangknoten', short: 'KNO', cat: 'Gangnetz', kw: 0, w: 1, h: 1, needsO2: false, color: '#94A3B8' },
    { key: 'corridor', itemId: 'bld_corridor', label: 'Gangstück', short: 'GANG', cat: 'Gangnetz', kw: 0, w: 1, h: 1, needsO2: false, color: '#64748B' },
    { key: 'erase', itemId: null, label: 'Entfernen', short: 'DEL', cat: 'Gangnetz', kw: 0, w: 1, h: 1, needsO2: false, color: '#EF4444' },
    { key: 'solar', itemId: 'bld_solar_field', label: 'Solarfeld', short: 'SOL', cat: 'Kolonie', kw: 135, w: 3, h: 3, needsO2: false, color: '#F59E0B' },
    { key: 'bluedome', itemId: 'bld_air_dome', label: 'Luftkuppel', short: 'LUFT', cat: 'Kolonie', kw: -2, w: 2, h: 2, needsO2: false, color: '#38BDF8' },
    { key: 'admin', itemId: 'bld_admin_center', label: 'Verwaltung', short: 'ADM', cat: 'Kolonie', kw: -8, w: 3, h: 3, needsO2: true, color: '#A78BFA' },
    { key: 'clonecenter', itemId: 'bld_clone_center', label: 'Klonzentrum', short: 'KL-Z', cat: 'Kolonie', kw: -10, w: 2, h: 2, needsO2: true, color: '#EC4899' },
    { key: 'clonepod', itemId: 'bld_clone_pod', label: 'Klonkammer', short: 'KLON', cat: 'Kolonie', kw: -6, w: 1, h: 2, needsO2: true, color: '#F472B6' },
    { key: 'greenhouse_herb', itemId: 'bld_greenhouse', label: 'Gewächsh. Heilkraut', short: 'HEIL', cat: 'Landwirtschaft', kw: -25, w: 6, h: 6, needsO2: true, color: '#22C55E' },
    { key: 'greenhouse_wheat', itemId: 'bld_greenhouse', label: 'Gewächsh. Weizen', short: 'WEIZ', cat: 'Landwirtschaft', kw: -25, w: 6, h: 6, needsO2: true, color: '#84CC16' },
    { key: 'greenhouse_hemp', itemId: 'bld_greenhouse', label: 'Gewächsh. Hanf', short: 'HANF', cat: 'Landwirtschaft', kw: -25, w: 6, h: 6, needsO2: true, color: '#10B981' },
    { key: 'insects', itemId: 'bld_insect_farm', label: 'Insektenfarm', short: 'INS', cat: 'Landwirtschaft', kw: -12, w: 1, h: 3, needsO2: true, color: '#EAB308' },
    { key: 'pump', itemId: 'bld_water_pump', label: 'Wasserpumpe', short: 'WASS', cat: 'Landwirtschaft', kw: -15, w: 2, h: 2, needsO2: true, color: '#0EA5E9' },
    { key: 'mixer', itemId: 'bld_soil_mixer', label: 'Mischanlage', short: 'MISCH', cat: 'Landwirtschaft', kw: -18, w: 1, h: 2, needsO2: true, color: '#FB923C' },
    { key: 'mill', itemId: 'bld_mill', label: 'Mühle', short: 'MÜHL', cat: 'Landwirtschaft', kw: -10, w: 2, h: 2, needsO2: true, color: '#D97706' },
    { key: 'excavator', itemId: 'bld_excavator', label: 'Abbau-Fahrzeug', short: 'ABB', cat: 'Landwirtschaft', kw: -20, w: 2, h: 3, needsO2: true, color: '#F97316' },
    { key: 'research', itemId: 'bld_research_station', label: 'Forschungsstat.', short: 'FOR', cat: 'Landwirtschaft', kw: -20, w: 4, h: 7, needsO2: true, color: '#6366F1' }
  ];

  const TOOL_MAP = Object.fromEntries(TOOLS.map((t) => [t.key, t]));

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

  function drawBuildingArtwork(it, tool, rx, ry, rw, rh, cellPx, isConn, missingO2, esc) {
    const cx = rx + rw / 2;
    const cy = ry + rh / 2;
    const statusStroke = !isConn ? '#EF4444' : (missingO2 ? '#F59E0B' : 'rgba(15, 23, 42, 0.9)');
    const statusW = (!isConn || missingO2) ? 2 : 1.3;
    let art = '';

    // Base shadow pad
    art += `<rect x="${rx + 2}" y="${ry + 3}" width="${rw - 4}" height="${rh - 4}" rx="5" fill="rgba(0,0,0,0.42)" pointer-events="none" />`;

    if (it.type === 'solar') {
      art += `<rect x="${rx + 2}" y="${ry + 2}" width="${rw - 4}" height="${rh - 4}" rx="4" fill="#1E293B" stroke="${statusStroke}" stroke-width="${statusW}" pointer-events="none" />`;
      const pad = 5;
      const pw = (rw - pad * 2 - 4) / 3;
      const ph = (rh - pad * 2 - 4) / 3;
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const px = rx + pad + c * (pw + 2);
          const py = ry + pad + r * (ph + 2);
          art += `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="1.5" fill="url(#colSolarGrad)" stroke="#93C5FD" stroke-width="0.6" pointer-events="none" />`;
        }
      }
      art += `<text x="${cx}" y="${ry + rh - 5}" text-anchor="middle" font-size="7" font-weight="800" fill="#FDE047" pointer-events="none">SOLAR</text>`;
    } else if (it.type.startsWith('greenhouse_')) {
      const rDome = Math.min(rw, rh) * 0.46;
      art += `<rect x="${rx + 2}" y="${ry + 2}" width="${rw - 4}" height="${rh - 4}" rx="6" fill="rgba(22, 101, 52, 0.28)" stroke="${statusStroke}" stroke-width="${statusW}" pointer-events="none" />`;
      art += `<circle cx="${cx}" cy="${cy}" r="${rDome}" fill="${esc(tool.color)}" fill-opacity="0.28" stroke="#86EFAC" stroke-width="1.5" pointer-events="none" />`;
      // Geodesic lattice lines
      for (let a = 0; a < 6; a++) {
        const ang = (a * Math.PI) / 3;
        const x2 = cx + Math.cos(ang) * rDome;
        const y2 = cy + Math.sin(ang) * rDome;
        art += `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="rgba(187,247,208,0.45)" stroke-width="0.9" pointer-events="none" />`;
      }
      art += `<circle cx="${cx}" cy="${cy}" r="${(rDome * 0.52).toFixed(1)}" fill="none" stroke="rgba(187,247,208,0.45)" stroke-width="0.9" pointer-events="none" />`;
      art += `<rect x="${cx - 24}" y="${cy - 7}" width="48" height="14" rx="4" fill="rgba(9,9,11,0.72)" pointer-events="none" />`;
      art += `<text x="${cx}" y="${cy + 3}" text-anchor="middle" font-size="8.5" font-weight="800" fill="#BBF7D0" pointer-events="none">${esc(tool.short)}</text>`;
    } else if (it.type === 'bluedome') {
      const rDome = Math.min(rw, rh) * 0.42;
      art += `<rect x="${rx + 2}" y="${ry + 2}" width="${rw - 4}" height="${rh - 4}" rx="6" fill="#0F172A" stroke="${statusStroke}" stroke-width="${statusW}" pointer-events="none" />`;
      art += `<circle cx="${cx}" cy="${cy}" r="${rDome}" fill="url(#colDomeGrad)" stroke="#7DD3FC" stroke-width="1.4" pointer-events="none" />`;
      art += `<text x="${cx}" y="${cy + 3}" text-anchor="middle" font-size="8" font-weight="800" fill="#F0F9FF" pointer-events="none">O₂</text>`;
    } else if (it.type === 'research') {
      art += `<rect x="${rx + 2}" y="${ry + 2}" width="${rw - 4}" height="${rh - 4}" rx="6" fill="#1E1B4B" stroke="${statusStroke}" stroke-width="${statusW}" pointer-events="none" />`;
      const topCy = ry + rw * 0.46;
      const ringR = rw * 0.34;
      art += `<circle cx="${cx}" cy="${topCy}" r="${ringR}" fill="none" stroke="#A5B4FC" stroke-width="4" pointer-events="none" />`;
      art += `<circle cx="${cx}" cy="${topCy}" r="${ringR * 0.35}" fill="#818CF8" pointer-events="none" />`;
      art += `<rect x="${cx - 5}" y="${topCy + ringR * 0.3}" width="10" height="${rh * 0.32}" fill="#6366F1" pointer-events="none" />`;
      art += `<rect x="${rx + 8}" y="${ry + rh * 0.62}" width="${rw - 16}" height="${rh * 0.28}" rx="4" fill="#4F46E5" stroke="#C7D2FE" stroke-width="0.9" pointer-events="none" />`;
      art += `<text x="${cx}" y="${ry + rh * 0.78}" text-anchor="middle" font-size="8.5" font-weight="800" fill="#EEF2FF" pointer-events="none">FORSCH.</text>`;
    } else if (it.type === 'pump') {
      art += `<rect x="${rx + 2}" y="${ry + 2}" width="${rw - 4}" height="${rh - 4}" rx="5" fill="#0C4A6E" stroke="${statusStroke}" stroke-width="${statusW}" pointer-events="none" />`;
      art += `<circle cx="${cx}" cy="${cy}" r="${Math.min(rw, rh) * 0.28}" fill="#38BDF8" stroke="#BAE6FD" stroke-width="1.5" pointer-events="none" />`;
      art += `<text x="${cx}" y="${ry + rh - 5}" text-anchor="middle" font-size="6.5" font-weight="800" fill="#E0F2FE" pointer-events="none">WASSER</text>`;
    } else if (it.type === 'excavator') {
      art += `<rect x="${rx + 2}" y="${ry + 2}" width="${rw - 4}" height="${rh - 4}" rx="5" fill="#431407" stroke="${statusStroke}" stroke-width="${statusW}" pointer-events="none" />`;
      art += `<circle cx="${cx}" cy="${ry + rh * 0.34}" r="${Math.min(rw, rh) * 0.28}" fill="#F97316" stroke="#FED7AA" stroke-width="1.2" pointer-events="none" />`;
      art += `<rect x="${rx + 7}" y="${ry + rh * 0.62}" width="${rw - 14}" height="${rh * 0.26}" rx="3" fill="#9A3412" pointer-events="none" />`;
      art += `<text x="${cx}" y="${ry + rh * 0.79}" text-anchor="middle" font-size="6.5" font-weight="800" fill="#FFEDD5" pointer-events="none">ABBAU</text>`;
    } else {
      art += `<rect x="${rx + 2}" y="${ry + 2}" width="${rw - 4}" height="${rh - 4}" rx="4" fill="${esc(tool.color)}" fill-opacity="0.88" stroke="${statusStroke}" stroke-width="${statusW}" pointer-events="none" />`;
      art += `<rect x="${rx + 5}" y="${ry + 5}" width="${rw - 10}" height="${rh - 10}" rx="2.5" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="0.8" pointer-events="none" />`;
      art += `<text x="${cx}" y="${cy + 2.5}" text-anchor="middle" font-size="${it.w >= 2 ? 7 : 5.8}" font-weight="800" fill="#09090B" pointer-events="none">${esc(tool.short)}</text>`;
    }

    if (missingO2) {
      art += `<rect x="${rx + 3}" y="${ry + 3}" width="22" height="11" rx="3" fill="#F59E0B" stroke="#09090B" stroke-width="0.8" pointer-events="none" />`;
      art += `<text x="${rx + 14}" y="${ry + 11}" text-anchor="middle" font-size="7" font-weight="900" fill="#09090B" pointer-events="none">⚠O₂</text>`;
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
      return `<div class="col-pal-group"><div class="col-pal-cat">${esc(cat)}</div><div class="col-pal-items">${btns}</div></div>`;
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

    let svg = `
      <defs>
        <radialGradient id="colMarsBg" cx="50%" cy="50%" r="65%">
          <stop offset="0%" stop-color="#381E14" />
          <stop offset="60%" stop-color="#22130D" />
          <stop offset="100%" stop-color="#120B09" />
        </radialGradient>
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
      <circle cx="95" cy="88" r="28" fill="rgba(0,0,0,0.16)" stroke="rgba(255,180,120,0.06)" stroke-width="1" pointer-events="none" />
      <circle cx="415" cy="405" r="36" fill="rgba(0,0,0,0.18)" stroke="rgba(255,180,120,0.06)" stroke-width="1" pointer-events="none" />
      <circle cx="395" cy="110" r="19" fill="rgba(0,0,0,0.14)" pointer-events="none" />
      <circle cx="${centerPx}" cy="${centerPx}" r="${radiusPx}" fill="rgba(34,197,94,0.03)" stroke="rgba(34,197,94,0.48)" stroke-width="1.6" stroke-dasharray="6 4" pointer-events="none" />
    `;

    // Base grid cells
    for (let y = 0; y < GRID_SIZE; y++) {
      for (let x = 0; x < GRID_SIZE; x++) {
        const inside = inBuildRadius(x, y);
        svg += `<rect class="col-grid-cell${inside ? '' : ' out'}" x="${x * cellPx + 0.5}" y="${y * cellPx + 0.5}" width="${cellPx - 1}" height="${cellPx - 1}" rx="2" data-gx="${x}" data-gy="${y}" />`;
      }
    }

    // Luftkuppel oxygen circles
    for (const d of stats.domes) {
      const dcx = (d.x + d.w / 2) * cellPx;
      const dcy = (d.y + d.h / 2) * cellPx;
      svg += `<circle cx="${dcx}" cy="${dcy}" r="${o2RadiusPx}" fill="rgba(56,189,248,0.08)" stroke="rgba(56,189,248,0.62)" stroke-width="1.5" stroke-dasharray="4 3" pointer-events="none" />`;
    }

    // Auto-connecting corridor pipes between connected neighbours
    for (const it of items) {
      if (!isConnectorType(it.type)) continue;
      const cx = (it.x + 0.5) * cellPx;
      const cy = (it.y + 0.5) * cellPx;
      const dirs = [[0, -1], [1, 0], [0, 1], [-1, 0]];
      for (const [dx, dy] of dirs) {
        const nb = stats.occ.get(`${it.x + dx},${it.y + dy}`);
        if (nb) {
          const ex = cx + dx * (cellPx * 0.5);
          const ey = cy + dy * (cellPx * 0.5);
          svg += `<line x1="${cx}" y1="${cy}" x2="${ex}" y2="${ey}" stroke="#94A3B8" stroke-width="6.5" stroke-linecap="butt" pointer-events="none" />`;
          svg += `<line x1="${cx}" y1="${cy}" x2="${ex}" y2="${ey}" stroke="#CBD5E1" stroke-width="2" stroke-linecap="butt" pointer-events="none" />`;
        }
      }
    }

    // Central Hub (11,11) with signature turquoise ring
    svg += `<circle cx="${centerPx}" cy="${centerPx}" r="${cellPx * 0.62}" fill="#0F172A" stroke="#22D3EE" stroke-width="2.6" pointer-events="none" />`;
    svg += `<rect x="${CENTER * cellPx + 3}" y="${CENTER * cellPx + 3}" width="${cellPx - 6}" height="${cellPx - 6}" rx="4" fill="#F5B700" stroke="#09090B" stroke-width="1.3" pointer-events="none" />`;
    svg += `<text x="${centerPx}" y="${centerPx + 2.5}" text-anchor="middle" font-size="6.5" font-weight="900" fill="#09090B" pointer-events="none">HUB</text>`;

    // Placed corridors & hubs first, then buildings on top
    for (const it of items) {
      if (!isConnectorType(it.type)) continue;
      const isConn = stats.connected.has(it.id);
      const rx = it.x * cellPx;
      const ry = it.y * cellPx;
      if (it.type === 'corridor') {
        svg += `<rect x="${rx + 5}" y="${ry + 5}" width="${cellPx - 10}" height="${cellPx - 10}" rx="2.5" fill="#64748B" stroke="${isConn ? '#E2E8F0' : '#EF4444'}" stroke-width="1.2" pointer-events="none" />`;
      } else if (it.type === 'hub') {
        svg += `<circle cx="${rx + cellPx / 2}" cy="${ry + cellPx / 2}" r="7.5" fill="#94A3B8" stroke="${isConn ? '#F8FAFC' : '#EF4444'}" stroke-width="1.6" pointer-events="none" />`;
        svg += `<text x="${rx + cellPx / 2}" y="${ry + cellPx / 2 + 2.5}" text-anchor="middle" font-size="6.5" font-weight="900" fill="#09090B" pointer-events="none">K</text>`;
      }
    }

    for (const it of items) {
      if (isConnectorType(it.type)) continue;
      const tool = TOOL_MAP[it.type];
      if (!tool) continue;
      const isConn = stats.connected.has(it.id);
      const missingO2 = stats.noOxygenIds.has(it.id);
      svg += drawBuildingArtwork(it, tool, it.x * cellPx, it.y * cellPx, it.w * cellPx, it.h * cellPx, cellPx, isConn, missingO2, esc);
    }

    svg += `<g id="col-ghost-layer" pointer-events="none"></g>`;

    svgWrap.innerHTML = `
      <svg viewBox="0 0 ${sizePx} ${sizePx}" class="col-layout-svg" role="img" aria-label="Virtueller Kolonie Layout Builder">${svg}</svg>
      <div class="col-layout-legend">
        <span><i style="background:#22C55E;"></i> Bauradius</span>
        <span><i style="background:#38BDF8;"></i> O₂-Kreis</span>
        <span><i style="background:#EF4444;"></i> Keine Hub-Verbindung</span>
        <span><i style="background:#F59E0B;"></i> O₂ fehlt</span>
      </div>
    `;

    const ghostLayer = document.getElementById('col-ghost-layer');
    const clearGhost = () => {
      if (ghostLayer) ghostLayer.innerHTML = '';
    };

    svgWrap.querySelectorAll('[data-gx]').forEach((el) => {
      el.addEventListener('click', () => {
        applyCellClick(ctx, Number(el.dataset.gx), Number(el.dataset.gy));
      });
      el.addEventListener('mouseenter', () => {
        if (!ghostLayer) return;
        const gx = Number(el.dataset.gx);
        const gy = Number(el.dataset.gy);
        if (activeTool === 'erase') {
          ghostLayer.innerHTML = `<rect x="${gx * cellPx + 1}" y="${gy * cellPx + 1}" width="${cellPx - 2}" height="${cellPx - 2}" rx="3" fill="rgba(239,68,68,0.28)" stroke="#EF4444" stroke-width="1.5" />`;
          return;
        }
        const dims = getActiveDims();
        const ok = canPlaceFootprint(stats.occ, gx, gy, dims.w, dims.h);
        const rx = gx * cellPx;
        const ry = gy * cellPx;
        const rw = dims.w * cellPx;
        const rh = dims.h * cellPx;
        let gHtml = `<rect x="${rx + 1}" y="${ry + 1}" width="${rw - 2}" height="${rh - 2}" rx="4" fill="${ok ? 'rgba(34,197,94,0.28)' : 'rgba(239,68,68,0.28)'}" stroke="${ok ? '#22C55E' : '#EF4444'}" stroke-width="1.6" />`;
        if (activeTool === 'bluedome') {
          const dcx = (gx + dims.w / 2) * cellPx;
          const dcy = (gy + dims.h / 2) * cellPx;
          gHtml += `<circle cx="${dcx}" cy="${dcy}" r="${o2RadiusPx}" fill="rgba(56,189,248,0.08)" stroke="#38BDF8" stroke-width="1.3" stroke-dasharray="4 3" />`;
        }
        ghostLayer.innerHTML = gHtml;
      });
    });

    const svgEl = svgWrap.querySelector('.col-layout-svg');
    if (svgEl) svgEl.addEventListener('mouseleave', clearGhost);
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

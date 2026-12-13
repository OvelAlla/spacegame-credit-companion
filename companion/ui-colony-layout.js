/* SPACE GAME Credit Companion - Virtueller Kolonie-Layout-Builder (Idee: Robnex) */
(function (root) {
  'use strict';

  const GRID_SIZE = 13;
  const CENTER = 6; // (6,6) = Kolonie-Hub
  const MAX_RADIUS = 5.65;
  const MAX_BUILDINGS = 35;

  const TOOLS = [
    { key: 'hub', itemId: 'bld_corridor_hub', label: 'Gangknoten', short: 'KNO', cat: 'Gangnetz', kw: 0, color: '#94A3B8' },
    { key: 'corridor', itemId: 'bld_corridor', label: 'Gangstück', short: 'GANG', cat: 'Gangnetz', kw: 0, color: '#64748B' },
    { key: 'solar', itemId: 'bld_solar_field', label: 'Solarfeld', short: 'SOL', cat: 'Kolonie', kw: 135, color: '#F59E0B' },
    { key: 'bluedome', itemId: 'bld_air_dome', label: 'Luftkuppel', short: 'LUFT', cat: 'Kolonie', kw: -2, color: '#38BDF8' },
    { key: 'admin', itemId: 'bld_admin_center', label: 'Verwaltung', short: 'ADM', cat: 'Kolonie', kw: -8, color: '#A78BFA' },
    { key: 'clonecenter', itemId: 'bld_clone_center', label: 'Klonzentrum', short: 'KL-Z', cat: 'Kolonie', kw: -10, color: '#EC4899' },
    { key: 'clonepod', itemId: 'bld_clone_pod', label: 'Klonkammer', short: 'KLON', cat: 'Kolonie', kw: -6, color: '#F472B6' },
    { key: 'greenhouse_herb', itemId: 'bld_greenhouse', label: 'Gewächsh. Heilkraut', short: 'HEIL', cat: 'Landwirtschaft', kw: -25, color: '#22C55E' },
    { key: 'greenhouse_wheat', itemId: 'bld_greenhouse', label: 'Gewächsh. Weizen', short: 'WEIZ', cat: 'Landwirtschaft', kw: -25, color: '#84CC16' },
    { key: 'greenhouse_hemp', itemId: 'bld_greenhouse', label: 'Gewächsh. Hanf', short: 'HANF', cat: 'Landwirtschaft', kw: -25, color: '#10B981' },
    { key: 'insects', itemId: 'bld_insect_farm', label: 'Insektenfarm', short: 'INS', cat: 'Landwirtschaft', kw: -12, color: '#EAB308' },
    { key: 'pump', itemId: 'bld_water_pump', label: 'Wasserpumpe', short: 'WASS', cat: 'Landwirtschaft', kw: -15, color: '#0EA5E9' },
    { key: 'mixer', itemId: 'bld_soil_mixer', label: 'Mischanlage', short: 'MISCH', cat: 'Landwirtschaft', kw: -18, color: '#FB923C' },
    { key: 'mill', itemId: 'bld_mill', label: 'Mühle', short: 'MÜHL', cat: 'Landwirtschaft', kw: -10, color: '#D97706' },
    { key: 'excavator', itemId: 'bld_excavator', label: 'Abbau-Fahrzeug', short: 'ABB', cat: 'Landwirtschaft', kw: -20, color: '#F97316' },
    { key: 'research', itemId: 'bld_research_station', label: 'Forschungsstat.', short: 'FOR', cat: 'Landwirtschaft', kw: -20, color: '#6366F1' },
    { key: 'erase', itemId: null, label: 'Entfernen', short: 'DEL', cat: 'Werkzeug', kw: 0, color: '#EF4444' }
  ];

  const TOOL_MAP = Object.fromEntries(TOOLS.map((t) => [t.key, t]));

  const PRESET_LAYOUTS = {
    starter: {
      '6,5': 'corridor',
      '6,4': 'solar',
      '7,6': 'corridor',
      '8,6': 'bluedome',
      '5,6': 'corridor',
      '4,6': 'clonecenter',
      '6,7': 'corridor',
      '6,8': 'pump'
    },
    booster: {
      '6,5': 'corridor',
      '6,4': 'hub',
      '5,4': 'solar',
      '7,4': 'solar',
      '6,3': 'admin',
      '7,6': 'corridor',
      '8,6': 'hub',
      '8,5': 'greenhouse_herb',
      '8,7': 'greenhouse_herb',
      '9,6': 'greenhouse_herb',
      '5,6': 'corridor',
      '4,6': 'hub',
      '4,5': 'clonecenter',
      '4,7': 'clonepod',
      '3,6': 'clonepod',
      '6,7': 'corridor',
      '6,8': 'hub',
      '5,8': 'pump',
      '7,8': 'insects',
      '6,9': 'mixer'
    },
    empty: {}
  };

  let activeTool = 'solar';

  function keyOf(x, y) {
    return `${x},${y}`;
  }

  function inBuildRadius(x, y) {
    const dx = x - CENTER;
    const dy = y - CENTER;
    return Math.hypot(dx, dy) <= MAX_RADIUS;
  }

  function isConnectorKey(typeKey) {
    return typeKey === 'core' || typeKey === 'hub' || typeKey === 'corridor';
  }

  function getCellType(cells, x, y) {
    if (x === CENTER && y === CENTER) return 'core';
    return cells[keyOf(x, y)] || null;
  }

  function getNeighbors(cells, x, y) {
    const dirs = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    const out = [];
    for (const [dx, dy] of dirs) {
      const nx = x + dx;
      const ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= GRID_SIZE || ny >= GRID_SIZE) continue;
      const t = getCellType(cells, nx, ny);
      if (t) out.push({ x: nx, y: ny, type: t });
    }
    return out;
  }

  // BFS connectivity check from central Kolonie-Hub (6,6)
  function computeConnectedSet(cells) {
    const visited = new Set([keyOf(CENTER, CENTER)]);
    const queue = [[CENTER, CENTER]];
    while (queue.length > 0) {
      const [cx, cy] = queue.shift();
      const curType = getCellType(cells, cx, cy);
      if (!isConnectorKey(curType)) continue; // non-connector buildings are endpoints
      for (const nb of getNeighbors(cells, cx, cy)) {
        const k = keyOf(nb.x, nb.y);
        if (!visited.has(k)) {
          visited.add(k);
          queue.push([nb.x, nb.y]);
        }
      }
    }
    return visited;
  }

  // Find shortest straight-line corridor path from an already-connected connector to (tx, ty)
  function findAutoCorridorPath(cells, connectedSet, tx, ty) {
    const dirs = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    let bestPath = null;
    for (const [dx, dy] of dirs) {
      const path = [];
      let cx = tx + dx;
      let cy = ty + dy;
      while (cx >= 0 && cy >= 0 && cx < GRID_SIZE && cy < GRID_SIZE) {
        const t = getCellType(cells, cx, cy);
        if (t) {
          if (isConnectorKey(t) && connectedSet.has(keyOf(cx, cy))) {
            if (!bestPath || path.length < bestPath.length) {
              bestPath = path;
            }
          }
          break;
        }
        if (!inBuildRadius(cx, cy)) break;
        path.push([cx, cy]);
        cx += dx;
        cy += dy;
      }
    }
    return bestPath;
  }

  function summarizeLayout(cells) {
    const counts = {};
    let totalBuildings = 1; // Central Hub counts as 1/35 in-game
    let netKw = 0;
    const connected = computeConnectedSet(cells);
    let disconnectedCount = 0;

    for (const [k, typeKey] of Object.entries(cells || {})) {
      const tool = TOOL_MAP[typeKey];
      if (!tool) continue;
      counts[typeKey] = (counts[typeKey] || 0) + 1;
      if (typeKey !== 'corridor' && typeKey !== 'hub') {
        totalBuildings += 1;
      }
      netKw += tool.kw;
      if (!connected.has(k)) disconnectedCount += 1;
    }

    return { counts, totalBuildings, netKw, connected, disconnectedCount };
  }

  function applyCellClick(ctx, x, y) {
    if (x === CENTER && y === CENTER) return;
    if (!inBuildRadius(x, y)) return;

    const { state, saveState } = ctx;
    if (!state.colonyLayout || typeof state.colonyLayout !== 'object') {
      state.colonyLayout = {};
    }
    const cells = state.colonyLayout;
    const k = keyOf(x, y);
    const existing = cells[k];

    if (activeTool === 'erase' || existing === activeTool) {
      delete cells[k];
      saveState();
      renderColonyLayout(ctx);
      return;
    }

    // In-game rule: hub can replace corridor, and corridor can replace hub
    if (existing === 'corridor' && activeTool === 'hub') {
      cells[k] = 'hub';
      saveState();
      renderColonyLayout(ctx);
      return;
    }
    if (existing === 'hub' && activeTool === 'corridor') {
      cells[k] = 'corridor';
      saveState();
      renderColonyLayout(ctx);
      return;
    }

    if (!existing) {
      const connected = computeConnectedSet(cells);
      const path = findAutoCorridorPath(cells, connected, x, y);
      if (path && path.length > 0 && path.length <= 6) {
        for (const [px, py] of path) {
          cells[keyOf(px, py)] = 'corridor';
        }
      }
    }

    cells[k] = activeTool;
    saveState();
    renderColonyLayout(ctx);
  }

  function renderPalette(ctx) {
    const palEl = document.getElementById('col-layout-palette');
    if (!palEl) return;
    const { esc } = ctx;
    palEl.innerHTML = TOOLS.map((t) => {
      const isAct = t.key === activeTool;
      const kwTxt = t.kw > 0 ? `+${t.kw} kW` : (t.kw < 0 ? `${t.kw} kW` : '');
      return `
        <button type="button" class="col-tool-btn${isAct ? ' active' : ''}" data-col-tool="${esc(t.key)}" title="${esc(t.label)}${kwTxt ? ` (${kwTxt})` : ''}">
          <span class="col-tool-dot" style="background:${esc(t.color)};"></span>
          <span class="col-tool-name">${esc(t.label)}</span>
          ${kwTxt ? `<span class="col-tool-kw">${esc(kwTxt)}</span>` : ''}
        </button>
      `;
    }).join('');

    palEl.querySelectorAll('[data-col-tool]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTool = btn.dataset.colTool;
        renderPalette(ctx);
      });
    });
  }

  function renderColonyLayout(ctx) {
    const svgWrap = document.getElementById('col-layout-svg-wrap');
    if (!svgWrap) return;
    const { state, esc } = ctx;
    const cells = state.colonyLayout || {};
    const stats = summarizeLayout(cells);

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
      const hubs = stats.counts.hub || 0;
      const cors = stats.counts.corridor || 0;
      badgeNet.textContent = `Gangnetz: ${hubs}× Knoten · ${cors}× Gang`;
    }

    const warnEl = document.getElementById('col-layout-warn');
    if (warnEl) {
      if (stats.disconnectedCount > 0) {
        warnEl.textContent = `Hinweis: ${stats.disconnectedCount} Element(e) sind nicht mit dem Kolonie-Hub verbunden (rot umrandet).`;
        warnEl.hidden = false;
      } else {
        warnEl.hidden = true;
      }
    }

    const cellPx = 34;
    const sizePx = GRID_SIZE * cellPx;
    const centerPx = (CENTER + 0.5) * cellPx;
    const radiusPx = MAX_RADIUS * cellPx;

    let gridSvg = `<circle cx="${centerPx}" cy="${centerPx}" r="${radiusPx}" fill="none" stroke="rgba(34,197,94,0.35)" stroke-width="1.5" stroke-dasharray="5 4" />`;

    // Draw corridor connection lines between adjacent connectors/buildings
    for (let y = 0; y < GRID_SIZE; y++) {
      for (let x = 0; x < GRID_SIZE; x++) {
        const t = getCellType(cells, x, y);
        if (!t) continue;
        const cx = (x + 0.5) * cellPx;
        const cy = (y + 0.5) * cellPx;
        if (x + 1 < GRID_SIZE) {
          const rt = getCellType(cells, x + 1, y);
          if (rt && (isConnectorKey(t) || isConnectorKey(rt))) {
            gridSvg += `<line x1="${cx}" y1="${cy}" x2="${cx + cellPx}" y2="${cy}" stroke="#94A3B8" stroke-width="6" stroke-linecap="butt" />`;
          }
        }
        if (y + 1 < GRID_SIZE) {
          const bt = getCellType(cells, x, y + 1);
          if (bt && (isConnectorKey(t) || isConnectorKey(bt))) {
            gridSvg += `<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy + cellPx}" stroke="#94A3B8" stroke-width="6" stroke-linecap="butt" />`;
          }
        }
      }
    }

    // Draw grid cells
    for (let y = 0; y < GRID_SIZE; y++) {
      for (let x = 0; x < GRID_SIZE; x++) {
        const rx = x * cellPx;
        const ry = y * cellPx;
        const inside = inBuildRadius(x, y);
        const t = getCellType(cells, x, y);
        const k = keyOf(x, y);
        const isConn = stats.connected.has(k);

        gridSvg += `<rect class="col-grid-cell${inside ? '' : ' out'}" x="${rx + 1}" y="${ry + 1}" width="${cellPx - 2}" height="${cellPx - 2}" rx="4" data-gx="${x}" data-gy="${y}" />`;

        if (t === 'core') {
          gridSvg += `<rect x="${rx + 3}" y="${ry + 3}" width="${cellPx - 6}" height="${cellPx - 6}" rx="6" fill="#F5B700" stroke="#09090B" stroke-width="1.5" pointer-events="none" />`;
          gridSvg += `<text x="${rx + cellPx / 2}" y="${ry + cellPx / 2 + 3.5}" text-anchor="middle" font-size="9" font-weight="800" fill="#09090B" pointer-events="none">HUB</text>`;
        } else if (t === 'corridor') {
          gridSvg += `<rect x="${rx + 9}" y="${ry + 9}" width="${cellPx - 18}" height="${cellPx - 18}" rx="3" fill="#64748B" stroke="${isConn ? '#CBD5E1' : '#EF4444'}" stroke-width="1.2" pointer-events="none" />`;
        } else if (t === 'hub') {
          gridSvg += `<circle cx="${rx + cellPx / 2}" cy="${ry + cellPx / 2}" r="10" fill="#94A3B8" stroke="${isConn ? '#F8FAFC' : '#EF4444'}" stroke-width="1.8" pointer-events="none" />`;
          gridSvg += `<text x="${rx + cellPx / 2}" y="${ry + cellPx / 2 + 3}" text-anchor="middle" font-size="7.5" font-weight="800" fill="#09090B" pointer-events="none">K</text>`;
        } else if (t && TOOL_MAP[t]) {
          const tool = TOOL_MAP[t];
          gridSvg += `<rect x="${rx + 4}" y="${ry + 4}" width="${cellPx - 8}" height="${cellPx - 8}" rx="5" fill="${esc(tool.color)}" stroke="${isConn ? '#09090B' : '#EF4444'}" stroke-width="${isConn ? '1.2' : '2'}" pointer-events="none" />`;
          gridSvg += `<text x="${rx + cellPx / 2}" y="${ry + cellPx / 2 + 3}" text-anchor="middle" font-size="7.5" font-weight="800" fill="#09090B" pointer-events="none">${esc(tool.short)}</text>`;
        }
      }
    }

    svgWrap.innerHTML = `<svg viewBox="0 0 ${sizePx} ${sizePx}" class="col-layout-svg" role="img" aria-label="Virtueller Kolonie Layout Builder">${gridSvg}</svg>`;

    svgWrap.querySelectorAll('[data-gx]').forEach((el) => {
      el.addEventListener('click', () => {
        applyCellClick(ctx, Number(el.dataset.gx), Number(el.dataset.gy));
      });
    });
  }

  function initColonyLayoutUI(ctx) {
    const { state, saveState } = ctx;
    if (!state.colonyLayout || typeof state.colonyLayout !== 'object') {
      state.colonyLayout = { ...PRESET_LAYOUTS.starter };
    }

    document.querySelectorAll('[data-col-subtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (typeof ctx.switchColonySubtab === 'function') ctx.switchColonySubtab(btn.dataset.colSubtab);
      });
    });

    document.querySelectorAll('[data-col-layout-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.colLayoutPreset;
        state.colonyLayout = { ...(PRESET_LAYOUTS[key] || {}) };
        saveState();
        renderColonyLayout(ctx);
      });
    });

    const btnSync = document.getElementById('btn-col-layout-sync');
    if (btnSync) {
      btnSync.addEventListener('click', () => {
        const stats = summarizeLayout(state.colonyLayout || {});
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
        const stats = summarizeLayout(state.colonyLayout || {});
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
        const json = JSON.stringify({ v: 1, cells: state.colonyLayout || {} });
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
          const cells = parsed && parsed.cells ? parsed.cells : parsed;
          if (!cells || typeof cells !== 'object') return;
          const clean = {};
          for (const [k, v] of Object.entries(cells)) {
            if (/^\d+,\d+$/.test(k) && TOOL_MAP[v] && v !== 'erase') {
              clean[k] = v;
            }
          }
          state.colonyLayout = clean;
          saveState();
          renderColonyLayout(ctx);
        } catch {
          window.alert('Ungültiges Layout-JSON.');
        }
      });
    }

    renderPalette(ctx);
    renderColonyLayout(ctx);
  }

  root.SpaceGameColonyLayoutUI = {
    initColonyLayoutUI,
    renderColonyLayout
  };
})(window);

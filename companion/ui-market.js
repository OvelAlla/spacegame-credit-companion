// Interactive Market Exchange Chart, Stack-Sell Optimizer, Advanced Recipes & Ore Comparison
// Pure offline client module (no external requests) — exposes window.SpaceGameMarketUI.

(function (root) {
  'use strict';

  const DATA = root.SPACE_GAME_DATA;
  const Calc = root.SpaceGameCalc;

  const POPULAR_MARKET_ITEMS = [
    'mat_iron',
    'mat_silicon',
    'mat_carbon',
    'part_conductors',
    'part_barrels',
    'part_girders',
    'part_photocells',
    'asm_control_unit'
  ];

  function getNextWeeklyResetMs(nowDate) {
    const now = nowDate || new Date();
    const target = new Date(now.getTime());
    const day = target.getDay();
    const addDays = (2 - day + 7) % 7;
    target.setDate(target.getDate() + addDays);
    target.setHours(11, 0, 0, 0);
    if (target.getTime() <= now.getTime()) {
      target.setDate(target.getDate() + 7);
    }
    return target.getTime() - now.getTime();
  }

  function fmtDaysHours(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const d = Math.floor(totalSec / 86400);
    const h = Math.floor((totalSec % 86400) / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    if (d > 0) return `${d}T ${h}h ${m}m`;
    return `${h}h ${m}m`;
  }

  function buildExchangeChartSvg(opts) {
    const { mode, item, systemId, curve, stackPlan, esc, fmtCr } = opts;
    const W = 760;
    const H = 270;
    const padL = 16;
    const padR = 68;
    const padT = 24;
    const padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const plotRight = W - padR;
    const plotBottom = H - padB;

    if (!item || item.basePrice <= 0) {
      return `
        <svg class="exchange-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Kein Marktpreis verfügbar">
          <rect x="0" y="0" width="${W}" height="${H}" rx="8" fill="#0B0B0E" />
          <text x="${W / 2}" y="${H / 2}" text-anchor="middle" fill="#A1A1AA" font-size="13">Für dieses Item liegen keine Marktdaten vor.</text>
        </svg>`;
    }

    if (mode === 'curve') {
      const pts = curve.points || [];
      const prices = [];
      for (const p of pts) {
        if (p.sellPrice > 0) prices.push(p.sellPrice);
        if (p.buyPrice > 0) prices.push(p.buyPrice);
      }
      if (curve.baseSellPrice > 0) prices.push(curve.baseSellPrice);
      if (curve.currentSellPrice > 0) prices.push(curve.currentSellPrice);
      if (curve.currentBuyPrice > 0) prices.push(curve.currentBuyPrice);

      const rawMin = prices.length ? Math.min(...prices) : 0;
      const rawMax = prices.length ? Math.max(...prices) : 100;
      const span = Math.max(10, rawMax - rawMin);
      const pMin = Math.max(0, Math.floor(rawMin - span * 0.12));
      const pMax = Math.ceil(rawMax + span * 0.14);

      const xForRatio = (r) => padL + (Math.max(0, Math.min(3.0, r)) / 3.0) * plotW;
      const yForPrice = (p) => padT + ((pMax - p) / Math.max(1, pMax - pMin)) * plotH;

      const gridLines = [];
      for (let g = 0; g <= 4; g++) {
        const val = pMin + ((pMax - pMin) * g) / 4;
        const y = yForPrice(val).toFixed(1);
        gridLines.push(
          `<line x1="${padL}" y1="${y}" x2="${plotRight}" y2="${y}" stroke="rgba(255,255,255,0.07)" stroke-dasharray="3 3" />`,
          `<text x="${plotRight + 6}" y="${Number(y) + 3.5}" fill="#A1A1AA" font-size="10.5" font-family="ui-monospace,Consolas,monospace">${Math.round(val).toLocaleString('de-DE')} Cr</text>`
        );
      }

      const xLabels = [0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0].map((r) => {
        const x = xForRatio(r).toFixed(1);
        const lbl = r === 1.0 ? '100% Ziel' : `${Math.round(r * 100)}%`;
        return `
          <line x1="${x}" y1="${padT}" x2="${x}" y2="${plotBottom}" stroke="${r === 1.0 ? 'rgba(245,183,0,0.28)' : 'rgba(255,255,255,0.05)'}" stroke-dasharray="3 3" />
          <text x="${x}" y="${H - 11}" text-anchor="middle" fill="${r === 1.0 ? '#F5B700' : '#71717A'}" font-size="10.5">${lbl}</text>`;
      }).join('');

      const sellCoords = pts.filter((p) => p.sellPrice > 0).map((p) => `${xForRatio(p.ratio).toFixed(1)},${yForPrice(p.sellPrice).toFixed(1)}`);
      const buyCoords = pts.filter((p) => p.buyPrice > 0).map((p) => `${xForRatio(p.ratio).toFixed(1)},${yForPrice(p.buyPrice).toFixed(1)}`);

      const sellPoly = sellCoords.length >= 2
        ? `${xForRatio(pts[0].ratio).toFixed(1)},${plotBottom} ${sellCoords.join(' ')} ${xForRatio(pts[pts.length - 1].ratio).toFixed(1)},${plotBottom}`
        : '';

      const curRatioClamped = Math.max(0, Math.min(3.0, curve.currentRatio || 1.0));
      const curX = xForRatio(curRatioClamped).toFixed(1);
      const curSellY = curve.currentSellPrice > 0 ? yForPrice(curve.currentSellPrice).toFixed(1) : null;
      const curBuyY = curve.currentBuyPrice > 0 ? yForPrice(curve.currentBuyPrice).toFixed(1) : null;
      const x100 = xForRatio(1.0).toFixed(1);

      const dotMarks = pts.map((p) => {
        if (p.sellPrice <= 0) return '';
        const cx = xForRatio(p.ratio).toFixed(1);
        const cy = yForPrice(p.sellPrice).toFixed(1);
        return `<circle cx="${cx}" cy="${cy}" r="3.2" fill="#F5B700" stroke="#0B0B0E" stroke-width="1.2"><title>${Math.round(p.ratio * 100)}% Lager (${p.stock.toLocaleString('de-DE')} Stk): Verkauf ${fmtCr(p.sellPrice)}${p.buyPrice > 0 ? ' | Ankauf ' + fmtCr(p.buyPrice) : ''}</title></circle>`;
      }).join('');

      return `
        <svg class="exchange-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Lagerstand-Preiskurve für ${esc(item.name)}">
          <desc data-sg-build="QA-SG-0612-7F3A91">SPACE GAME Credit Companion Chart · Quiq Aerospace</desc>
          <defs>
            <linearGradient id="sgAreaCurve" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#F5B700" stop-opacity="0.28" />
              <stop offset="100%" stop-color="#F5B700" stop-opacity="0.01" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="${W}" height="${H}" rx="8" fill="#0B0B0E" />
          <rect x="${padL}" y="${padT}" width="${(Number(x100) - padL).toFixed(1)}" height="${plotH}" fill="rgba(34,197,94,0.05)" />
          <rect x="${x100}" y="${padT}" width="${(plotRight - Number(x100)).toFixed(1)}" height="${plotH}" fill="rgba(239,68,68,0.05)" />
          <text x="${padL + 8}" y="${padT + 14}" fill="#22C55E" font-size="10" font-weight="700" opacity="0.85">KNAPP · MEHR WERT ▲</text>
          <text x="${plotRight - 8}" y="${padT + 14}" text-anchor="end" fill="#EF4444" font-size="10" font-weight="700" opacity="0.85">ÜBERANGEBOT · WENIGER WERT ▼</text>
          ${gridLines.join('')}
          ${xLabels}
          ${sellPoly ? `<polygon points="${sellPoly}" fill="url(#sgAreaCurve)" />` : ''}
          ${buyCoords.length >= 2 ? `<polyline fill="none" stroke="#60A5FA" stroke-width="1.8" stroke-dasharray="5 4" points="${buyCoords.join(' ')}" />` : ''}
          ${sellCoords.length >= 2 ? `<polyline fill="none" stroke="#F5B700" stroke-width="2.6" stroke-linejoin="round" points="${sellCoords.join(' ')}" />` : ''}
          ${dotMarks}
          <line x1="${curX}" y1="${padT}" x2="${curX}" y2="${plotBottom}" stroke="#F4F4F5" stroke-width="1.4" stroke-dasharray="2 2" opacity="0.8" />
          ${curBuyY ? `<circle cx="${curX}" cy="${curBuyY}" r="4.5" fill="#60A5FA" stroke="#0B0B0E" stroke-width="1.5" />` : ''}
          ${curSellY ? `<circle cx="${curX}" cy="${curSellY}" r="5" fill="#22C55E" stroke="#F4F4F5" stroke-width="1.6" />` : ''}
          <text x="${curX}" y="${padT - 7}" text-anchor="middle" fill="#F4F4F5" font-size="10.5" font-weight="700">Aktuell ${Math.round(curRatioClamped * 100)}%: ${fmtCr(curve.currentSellPrice || curve.currentBuyPrice)}</text>
        </svg>`;
    }

    // Mode: 'cycles' (Sawtooth Market-Reset Trajectory vs Immediate Dump)
    const cycles = (stackPlan && stackPlan.cycles) || [];
    if (cycles.length === 0 || item.notBought) {
      return `
        <svg class="exchange-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Nur Ankauf möglich">
          <rect x="0" y="0" width="${W}" height="${H}" rx="8" fill="#0B0B0E" />
          <text x="${W / 2}" y="${H / 2 - 6}" text-anchor="middle" fill="#F5B700" font-size="13" font-weight="700">${esc(item.name)} wird in diesem System nicht angekauft</text>
          <text x="${W / 2}" y="${H / 2 + 14}" text-anchor="middle" fill="#A1A1AA" font-size="11.5">Wechsle oben auf „Lagerstand-Kurve (0–300 %)“ oder prüfe den 4-System-Vergleich unten.</text>
        </svg>`;
    }

    const totalQty = stackPlan.totalQty;
    const startStock = stackPlan.startStock;
    const baseSell = curve.baseSellPrice || cycles[0].startPrice;
    const floorSell = curve.minSellPrice || Math.round(baseSell * 0.4);

    // Sample immediate dump curve across totalQty steps
    const immSamples = [];
    const immBuckets = Math.min(20, Math.max(2, totalQty));
    for (let b = 0; b <= immBuckets; b++) {
      const unitsSold = Math.round((b / immBuckets) * totalQty);
      const stAfter = Math.min(curve.maxStock || 100000, startStock + unitsSold);
      const pAt = Math.round(Calc.simulateMarketSell(item.id, 1, systemId, null, stAfter, DATA).avgUnitPrice);
      immSamples.push({ frac: b / immBuckets, price: pAt, unitsSold });
    }

    // Collect cycle coordinates (sample cleanly if > 24 cycles)
    const plotCycles = cycles.length <= 24
      ? cycles.map((c, idx) => ({ ...c, slotIdx: idx, slotsTotal: cycles.length }))
      : Array.from({ length: 24 }, (_, k) => {
          const srcIdx = Math.min(cycles.length - 1, Math.round((k / 23) * (cycles.length - 1)));
          return { ...cycles[srcIdx], slotIdx: k, slotsTotal: 24 };
        });

    const allPrices = [baseSell, floorSell];
    for (const c of plotCycles) {
      allPrices.push(c.startPrice, c.endPrice, c.avgPrice);
    }
    for (const s of immSamples) allPrices.push(s.price);

    const rawMin = Math.min(...allPrices);
    const rawMax = Math.max(...allPrices);
    const span = Math.max(8, rawMax - rawMin);
    const pMin = Math.max(0, Math.floor(rawMin - span * 0.12));
    const pMax = Math.ceil(rawMax + span * 0.14);

    const yForPrice = (p) => padT + ((pMax - p) / Math.max(1, pMax - pMin)) * plotH;
    const xForFrac = (f) => padL + Math.max(0, Math.min(1, f)) * plotW;

    const gridLines = [];
    for (let g = 0; g <= 4; g++) {
      const val = pMin + ((pMax - pMin) * g) / 4;
      const y = yForPrice(val).toFixed(1);
      gridLines.push(
        `<line x1="${padL}" y1="${y}" x2="${plotRight}" y2="${y}" stroke="rgba(255,255,255,0.07)" stroke-dasharray="3 3" />`,
        `<text x="${plotRight + 6}" y="${Number(y) + 3.5}" fill="#A1A1AA" font-size="10.5" font-family="ui-monospace,Consolas,monospace">${Math.round(val).toLocaleString('de-DE')} Cr</text>`
      );
    }

    // Horizontal reference lines for 100%-Basispreis & 40%-Preisboden
    const baseY = yForPrice(baseSell).toFixed(1);
    const floorY = yForPrice(floorSell).toFixed(1);

    // Sawtooth polyline points & reset vertical markers
    const nSlots = plotCycles.length;
    const sawPts = [];
    const resetMarkers = [];
    const cycleDots = [];
    const labelStride = Math.max(1, Math.ceil(nSlots / 7));

    for (let i = 0; i < nSlots; i++) {
      const c = plotCycles[i];
      const f0 = i / nSlots;
      const f1 = (i + (nSlots > 1 ? 0.82 : 1.0)) / nSlots;
      const x0 = xForFrac(f0).toFixed(1);
      const x1 = xForFrac(f1).toFixed(1);
      const y0 = yForPrice(c.startPrice).toFixed(1);
      const y1 = yForPrice(c.endPrice).toFixed(1);
      sawPts.push(`${x0},${y0}`, `${x1},${y1}`);

      if (i % labelStride === 0 || i === nSlots - 1) {
        const tLbl = c.timeSec === 0 ? '0s' : `+${c.timeSec}s`;
        resetMarkers.push(
          `<line x1="${x0}" y1="${padT}" x2="${x0}" y2="${plotBottom}" stroke="rgba(245,183,0,0.22)" stroke-dasharray="3 3" />`,
          `<text x="${x0}" y="${H - 11}" text-anchor="${i === 0 ? 'start' : 'middle'}" fill="#A1A1AA" font-size="10">Z${c.cycle} (${tLbl})</text>`
        );
      } else {
        resetMarkers.push(
          `<line x1="${x0}" y1="${padT}" x2="${x0}" y2="${plotBottom}" stroke="rgba(255,255,255,0.05)" stroke-dasharray="2 3" />`
        );
      }

      // Highlight upward reset recovery step between cycle i and i+1
      if (i < nSlots - 1) {
        const nextC = plotCycles[i + 1];
        const xNext = xForFrac((i + 1) / nSlots).toFixed(1);
        const yNext = yForPrice(nextC.startPrice).toFixed(1);
        resetMarkers.push(
          `<line x1="${x1}" y1="${y1}" x2="${xNext}" y2="${yNext}" stroke="#22C55E" stroke-width="1.6" stroke-dasharray="2 2" opacity="0.85" />`
        );
      }

      const cxMid = xForFrac((f0 + f1) / 2).toFixed(1);
      const cyAvg = yForPrice(c.avgPrice).toFixed(1);
      cycleDots.push(
        `<circle cx="${cxMid}" cy="${cyAvg}" r="3.4" fill="#F5B700" stroke="#0B0B0E" stroke-width="1.2"><title>Zyklus Z${c.cycle} (+${c.timeSec}s): ${c.qty}× verkaufen @ Ø ${fmtCr(c.avgPrice)} = ${fmtCr(c.revenue)} (Start ${fmtCr(c.startPrice)} → Ende ${fmtCr(c.endPrice)})</title></circle>`
      );
    }

    const sawPolyArea = sawPts.length >= 2
      ? `${xForFrac(0).toFixed(1)},${plotBottom} ${sawPts.join(' ')} ${xForFrac(nSlots > 1 ? (nSlots - 1 + 0.82) / nSlots : 1).toFixed(1)},${plotBottom}`
      : '';

    const immPts = immSamples.map((s) => `${xForFrac(s.frac).toFixed(1)},${yForPrice(s.price).toFixed(1)}`).join(' ');

    return `
      <svg class="exchange-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Börsendiagramm Markt-Resets für ${esc(item.name)}">
        <desc data-sg-build="QA-SG-0612-7F3A91">SPACE GAME Credit Companion Chart · Quiq Aerospace</desc>
        <defs>
          <linearGradient id="sgAreaCycle" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#22C55E" stop-opacity="0.22" />
            <stop offset="100%" stop-color="#22C55E" stop-opacity="0.01" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="${W}" height="${H}" rx="8" fill="#0B0B0E" />
        ${gridLines.join('')}
        ${resetMarkers.join('')}
        <line x1="${padL}" y1="${baseY}" x2="${plotRight}" y2="${baseY}" stroke="rgba(255,255,255,0.22)" stroke-dasharray="6 4" />
        <text x="${padL + 6}" y="${Math.max(padT + 10, Number(baseY) - 4)}" fill="#D4D4D8" font-size="9.5">100%-Basispreis (${fmtCr(baseSell)})</text>
        <line x1="${padL}" y1="${floorY}" x2="${plotRight}" y2="${floorY}" stroke="rgba(239,68,68,0.28)" stroke-dasharray="4 4" />
        <text x="${padL + 6}" y="${Math.min(plotBottom - 4, Number(floorY) - 4)}" fill="#F87171" font-size="9.5" opacity="0.85">Preisboden 40% (${fmtCr(floorSell)})</text>
        ${sawPolyArea ? `<polygon points="${sawPolyArea}" fill="url(#sgAreaCycle)" />` : ''}
        <polyline fill="none" stroke="#EF4444" stroke-width="2" stroke-dasharray="5 4" opacity="0.88" points="${immPts}" />
        <polyline fill="none" stroke="#F5B700" stroke-width="2.4" stroke-linejoin="round" points="${sawPts.join(' ')}" />
        ${cycleDots.join('')}
      </svg>`;
  }

  function renderExchangeSubtab(ctx) {
    const { state, fmtCr, fmtDur, esc, saveState, renderAll } = ctx;
    const sysId = state.systemId || 'system_1';
    const sys = DATA.systems[sysId] || DATA.systems.system_1;
    const itemId = state.mktItemId || 'mat_iron';
    const item = DATA.items[itemId] || DATA.items.mat_iron;
    const qty = Math.max(1, Math.floor(Number(state.mktQty || 100)));
    const stackSize = Math.max(1, Math.min(qty, Math.floor(Number(state.mktStackSize || 20))));
    const resetSec = Math.max(5, Number(state.mktResetSec || 30));
    const recoveryPct = state.mktRecoveryPct != null ? Number(state.mktRecoveryPct) : 100;
    const chartMode = state.mktChartMode === 'curve' ? 'curve' : 'cycles';

    // Quick-select chips
    const chipsEl = document.getElementById('mkt-quick-chips');
    if (chipsEl) {
      chipsEl.innerHTML = POPULAR_MARKET_ITEMS
        .filter((id) => DATA.items[id])
        .map((id) => `<button type="button" class="item-chip ${id === itemId ? 'active' : ''}" data-mkt-quick="${esc(id)}">${esc(DATA.items[id].name)}</button>`)
        .join('');
      chipsEl.querySelectorAll('[data-mkt-quick]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.mktItemId = btn.dataset.mktQuick;
          const sel = document.getElementById('mkt-item-select');
          if (sel) sel.value = state.mktItemId;
          saveState();
          renderMarketSuite(ctx);
        });
      });
    }

    // Sync control states
    const selEl = document.getElementById('mkt-item-select');
    if (selEl && selEl.value !== itemId) selEl.value = itemId;
    const qtyEl = document.getElementById('mkt-item-qty');
    if (qtyEl && document.activeElement !== qtyEl) qtyEl.value = String(qty);
    const stackEl = document.getElementById('mkt-stack-size');
    if (stackEl && document.activeElement !== stackEl) stackEl.value = String(stackSize);
    const resetEl = document.getElementById('mkt-reset-sec');
    if (resetEl) resetEl.value = String(resetSec);
    const recEl = document.getElementById('mkt-recovery-pct');
    if (recEl) recEl.value = String(recoveryPct);

    document.querySelectorAll('[data-chart-mode]').forEach((b) => {
      b.classList.toggle('active', b.dataset.chartMode === chartMode);
    });

    const curve = Calc.getMarketPriceCurve(itemId, sysId, {
      stockRatio: state.stockRatio,
      itemStockRatios: state.itemStockRatios
    });
    const optComp = Calc.getStackOptimizerComparison(itemId, qty, sysId, {
      stackSize,
      resetSec,
      recoveryPct,
      stockRatio: state.stockRatio,
      itemStockRatios: state.itemStockRatios
    });
    const activePlan = optComp.plans.find((p) => p.stackSize === stackSize) || optComp.plans[optComp.plans.length - 1];

    // Check whether active item is in this system's weekly bonus demand pool
    const weeklyEntry = ((DATA.weeklyDemand && DATA.weeklyDemand[sysId]) || []).find((w) => w.item === itemId);
    const weeklyBadge = weeklyEntry
      ? `<span class="delta-pill up" title="Dieses Item kann dienstags um 11:00 Uhr als wöchentlicher Nachfrage-Bonus in ${esc(sys.name)} gewählt werden">Wochenbonus-Kandidat: +${Math.round((weeklyEntry.markup || 0) * 100)}%</span>`
      : '';

    const delta = curve.deltaPctVsBase || 0;
    const deltaCls = delta > 0.5 ? 'up' : (delta < -0.5 ? 'down' : 'flat');
    const deltaArrow = delta > 0.5 ? '▲' : (delta < -0.5 ? '▼' : '●');
    const deltaText = delta > 0 ? `+${delta} % vs. Basis` : `${delta} % vs. Basis`;

    // Ticker bar
    const tickerEl = document.getElementById('mkt-exchange-ticker');
    if (tickerEl) {
      const flagged = state.itemStockRatios && state.itemStockRatios[itemId] != null;
      tickerEl.innerHTML = `
        <div class="exchange-ticker-main">
          <div>
            <div class="hero-kicker">${esc(sys.name)} · ${esc(sys.traderName || 'Stationsmarkt')} ${flagged ? '· Eigener Flag aktiv' : ''}</div>
            <div class="exchange-item-title">${esc(item.name)} <span class="muted" style="font-weight:500;font-size:calc(12px * var(--font-scale, 1));">(${esc(item.group)} · ${item.volume} m³/Stk)</span></div>
          </div>
          <div class="exchange-price-hero">
            <span class="exchange-big-price">${item.notBought ? 'Kein Ankauf' : fmtCr(curve.currentSellPrice)}</span>
            <span class="delta-pill ${deltaCls}">${deltaArrow} ${esc(deltaText)}</span>
            ${weeklyBadge}
          </div>
        </div>
        <div class="exchange-ticker-meta">
          <span><strong>Ankauf (1×):</strong> ${curve.currentBuyPrice > 0 ? fmtCr(curve.currentBuyPrice) : 'nicht verkauft'}</span>
          <span><strong>100%-Basis:</strong> ${fmtCr(curve.baseSellPrice)}</span>
          <span><strong>Spanne:</strong> Min ${fmtCr(curve.minSellPrice)} – Max ${fmtCr(curve.maxBuyPrice)}</span>
          <span><strong>Ziel-Lager:</strong> ${curve.targetStock.toLocaleString('de-DE')} (Max ${curve.maxStock.toLocaleString('de-DE')})</span>
          <span class="ticker-flag-actions">
            <button type="button" class="btn-mini" id="btn-mkt-flag-scarce" title="Als knapp markieren (45% Lager)">Knapp (45%)</button>
            <button type="button" class="btn-mini" id="btn-mkt-flag-full" title="Als überflutet markieren (250% Lager)">Voll (250%)</button>
            ${flagged ? '<button type="button" class="btn-mini danger" id="btn-mkt-flag-clear">Flag ×</button>' : ''}
          </span>
        </div>`;

      const fScarce = document.getElementById('btn-mkt-flag-scarce');
      const fFull = document.getElementById('btn-mkt-flag-full');
      const fClear = document.getElementById('btn-mkt-flag-clear');
      if (fScarce) {
        fScarce.addEventListener('click', () => {
          if (!state.itemStockRatios) state.itemStockRatios = {};
          state.itemStockRatios[itemId] = 0.45;
          saveState();
          renderAll();
        });
      }
      if (fFull) {
        fFull.addEventListener('click', () => {
          if (!state.itemStockRatios) state.itemStockRatios = {};
          state.itemStockRatios[itemId] = 2.5;
          saveState();
          renderAll();
        });
      }
      if (fClear) {
        fClear.addEventListener('click', () => {
          delete state.itemStockRatios[itemId];
          saveState();
          renderAll();
        });
      }
    }

    // SVG Chart Panel + KPI summary
    const chartEl = document.getElementById('mkt-chart-panel');
    if (chartEl) {
      const svgHtml = buildExchangeChartSvg({
        mode: chartMode,
        item,
        systemId: sysId,
        curve,
        stackPlan: activePlan,
        esc,
        fmtCr
      });

      const legendHtml = chartMode === 'cycles'
        ? `<div class="exchange-legend">
            <span><i class="leg-dot gold"></i> Staffel-Verkauf (${activePlan.stackSize}× / Zyklus)</span>
            <span><i class="leg-dot green"></i> Erholung nach Reset (+${resetSec}s, ${recoveryPct}%)</span>
            <span><i class="leg-dot red"></i> Sofortverkauf (${qty}× auf einmal)</span>
          </div>`
        : `<div class="exchange-legend">
            <span><i class="leg-dot gold"></i> Verkaufspreis (bei Händler verkaufen)</span>
            <span><i class="leg-dot ice"></i> Ankaufspreis (vom Händler kaufen)</span>
            <span><i class="leg-dot green"></i> Aktueller Lagerstand (${Math.round((curve.currentRatio || 1) * 100)}%)</span>
          </div>`;

      const gainCls = activePlan.gainVsImmediate > 0 ? 'pos' : '';
      const kpiStrip = `
        <div class="hero-kpis" style="margin:8px 0 0;">
          <div class="kpi-box">
            <div class="kpi-label">Staffel-Erlös (${activePlan.cyclesCount}×)</div>
            <div class="kpi-val">${fmtCr(activePlan.totalRevenue)}</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-label">Sofort-Dump (${qty}×)</div>
            <div class="kpi-val ice">${fmtCr(activePlan.immediateRevenue)}</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-label">Mehrgewinn durch Resets</div>
            <div class="kpi-val ${gainCls}">+${fmtCr(activePlan.gainVsImmediate)} (+${activePlan.gainVsImmediatePct}%)</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-label">Wartezeit (${activePlan.cyclesCount} Zyklen)</div>
            <div class="kpi-val amber">${activePlan.totalWaitSec > 0 ? fmtDur(activePlan.totalWaitSec) : 'Sofort'}</div>
          </div>
        </div>`;

      chartEl.innerHTML = `<div class="exchange-chart-wrap">${svgHtml}</div>${legendHtml}${kpiStrip}`;
    }

    // Left analytics: Stack Optimizer Table
    const stackWrap = document.getElementById('mkt-stack-optimizer-wrap');
    if (stackWrap) {
      stackWrap.innerHTML = `
        <div class="panel-head">
          <h2>Stack-Verkaufs-Optimizer</h2>
          <span class="badge green">Empfohlen: ${optComp.recommendedStackSize === qty ? 'Sofort' : optComp.recommendedStackSize + '× / Zyklus'}</span>
        </div>
        <div class="muted" style="margin-bottom:8px;">
          Klicke eine Zeile an, um diese Stack-Größe sofort oben im Börsendiagramm zu simulieren.
        </div>
        <div class="table-wrap" style="max-height:290px;">
          <table>
            <thead>
              <tr>
                <th>Stack / Zyklus</th>
                <th class="num">Ø Preis</th>
                <th class="num">Zyklen</th>
                <th class="num">Dauer</th>
                <th class="num">Gesamterlös</th>
                <th class="num">Mehrgewinn</th>
              </tr>
            </thead>
            <tbody>
              ${optComp.plans.map((p) => {
                const isRec = p.stackSize === optComp.recommendedStackSize;
                const isSel = p.stackSize === stackSize;
                const isImm = p.stackSize === qty;
                return `
                  <tr class="clickable-row ${isSel ? 'selected' : ''} ${isRec ? 'recommended' : ''}" data-pick-stack="${p.stackSize}">
                    <td>
                      <strong>${isImm ? `Sofort (${p.stackSize}×)` : `${p.stackSize}×`}</strong>
                      ${isRec ? '<span class="tag good" style="margin-left:4px;">Best-ROI</span>' : ''}
                    </td>
                    <td class="num">${fmtCr(p.avgUnitPrice)}</td>
                    <td class="num">${p.cyclesCount}</td>
                    <td class="num">${p.totalWaitSec > 0 ? fmtDur(p.totalWaitSec) : '0 s'}</td>
                    <td class="num"><strong>${fmtCr(p.totalRevenue)}</strong></td>
                    <td class="num ${p.gainVsImmediate > 0 ? 'pos' : 'muted'}">
                      ${p.gainVsImmediate > 0 ? `+${fmtCr(p.gainVsImmediate)} (+${p.gainVsImmediatePct}%)` : 'Basis'}
                    </td>
                  </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>`;

      stackWrap.querySelectorAll('[data-pick-stack]').forEach((row) => {
        row.addEventListener('click', () => {
          state.mktStackSize = Number(row.dataset.pickStack);
          state.mktChartMode = 'cycles';
          saveState();
          renderMarketSuite(ctx);
        });
      });
    }

    // Right analytics: Market Reset Movers Radar
    const moversWrap = document.getElementById('mkt-movers-wrap');
    if (moversWrap) {
      const movers = Calc.getMarketResetMovers(sysId, {
        itemStockRatios: state.itemStockRatios
      });
      const weekMs = 7 * 86400 * 1000;
      const remMs = getNextWeeklyResetMs(new Date());
      const weekPct = Math.max(2, Math.min(99, Math.round(((weekMs - remMs) / weekMs) * 100)));

      moversWrap.innerHTML = `
        <div class="panel-head">
          <h2>Markt-Reset-Radar (${esc(sys.name)})</h2>
          <span class="badge">Rotation in ${esc(fmtDaysHours(remMs))}</span>
        </div>
        <div class="weekly-cycle-bar-wrap">
          <div class="weekly-cycle-meta">
            <span>Wöchentlicher Marktwechsel (Di. 11:00 CET)</span>
            <span>${weekPct}% des Zyklus</span>
          </div>
          <div class="road-bar"><div class="road-fill" style="width:${weekPct}%"></div></div>
        </div>
        <div class="movers-cols">
          <div class="movers-col">
            <div class="movers-col-head pos">▲ Mehr wert (Bonus / Knappheit)</div>
            <div class="movers-list">
              ${movers.risers.length > 0
                ? movers.risers.slice(0, 6).map((r) => `
                    <button type="button" class="mover-card up ${r.itemId === itemId ? 'active' : ''}" data-mover-item="${esc(r.itemId)}">
                      <div class="mover-top">
                        <strong>${esc(r.name)}</strong>
                        <span class="delta-pill up">▲ +${r.deltaPct}%</span>
                      </div>
                      <div class="mover-sub">${esc(r.reason)} · ${fmtCr(r.normalPrice)} → ${fmtCr(r.bonusPrice)}</div>
                    </button>`).join('')
                : '<div class="muted">Keine aktiven Preistreiber in diesem System.</div>'}
            </div>
          </div>
          <div class="movers-col">
            <div class="movers-col-head neg">▼ Preisdruck (50er-Dump / Überangebot)</div>
            <div class="movers-list">
              ${movers.fallers.length > 0
                ? movers.fallers.slice(0, 6).map((f) => `
                    <button type="button" class="mover-card down ${f.itemId === itemId ? 'active' : ''}" data-mover-item="${esc(f.itemId)}">
                      <div class="mover-top">
                        <strong>${esc(f.name)}</strong>
                        <span class="delta-pill down">▼ ${f.deltaPct}%</span>
                      </div>
                      <div class="mover-sub">${esc(f.reason)} · ${fmtCr(f.normalPrice)} → ${fmtCr(f.dumpPrice)}</div>
                    </button>`).join('')
                : '<div class="muted">Keine kritischen Preisabfälle gefunden.</div>'}
            </div>
          </div>
        </div>`;

      moversWrap.querySelectorAll('[data-mover-item]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.mktItemId = btn.dataset.moverItem;
          const sel = document.getElementById('mkt-item-select');
          if (sel) sel.value = state.mktItemId;
          saveState();
          renderMarketSuite(ctx);
        });
      });
    }

    // 4-System Price Comparison with Best-System highlight
    const sysGrid = document.getElementById('mkt-compare-grid');
    if (sysGrid) {
      const sysCards = Object.values(DATA.systems).map((s, idx) => {
        const ratios = s.id === state.systemId ? state.itemStockRatios : {};
        const sell = Calc.simulateMarketSell(itemId, qty, s.id, ratios[itemId] ?? state.stockRatio);
        const buy = Calc.simulateMarketBuy(itemId, qty, s.id, ratios[itemId] ?? state.stockRatio);
        const soldHere = Calc.isItemSoldAtSystem(itemId, s.id);
        const range = Calc.getItemPriceRange(itemId, s.id);
        const isWeeklyHere = ((DATA.weeklyDemand && DATA.weeklyDemand[s.id]) || []).some((w) => w.item === itemId);
        return { s, idx, sell, buy, soldHere, range, isWeeklyHere };
      });
      const bestSellTotal = Math.max(0, ...sysCards.map((c) => c.sell.totalCredits));

      sysGrid.innerHTML = sysCards.map(({ s, idx, sell, buy, soldHere, range, isWeeklyHere }) => {
        const isBest = bestSellTotal > 0 && Math.abs(sell.totalCredits - bestSellTotal) < 0.5;
        return `
          <div class="mkt-card ${isBest ? 'best-mkt' : ''}">
            <div class="mkt-sys" style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
              <span>S${idx + 1}: ${esc(s.name)}</span>
              ${isBest ? '<span class="tag good">Bestpreis</span>' : ''}
            </div>
            <div class="step-line"><span>Verkauf (${qty}×):</span><span class="pos">${fmtCr(sell.totalCredits)}</span></div>
            <div class="step-line"><span>Ø Verkauf/Stk:</span><span>${fmtCr(sell.avgUnitPrice)}</span></div>
            <div class="step-line"><span>Einkauf (${qty}×):</span><span>${soldHere ? fmtCr(buy.totalCredits) : 'nicht verkauft'}</span></div>
            <div class="muted" style="margin-top:4px;">Min (voll): ${fmtCr(range.minSellPrice)} · Max (leer): ${fmtCr(range.maxBuyPrice)}</div>
            ${isWeeklyHere ? '<div class="tag warn" style="margin-top:4px;display:inline-block;">Wochenbonus-Pool</div>' : ''}
          </div>`;
      }).join('');
    }
  }

  function renderRecipesSubtab(ctx) {
    const { state, fmtCr, fmtDur, esc, saveState } = ctx;
    const sysId = state.systemId || 'system_1';
    const search = (state.recipeSearch || '').trim().toLowerCase();
    const facFilter = state.recipeFacility || 'all';
    const sortBy = state.recipeSortBy || 'crPerHour';
    const valMode = state.recipeValMode || 'buy';
    const sellModel = state.recipeSellModel || 'best';
    const tierFilter = state.recipeTier || 'all';
    const allowS2 = state.recipeAllowS2 !== false;
    const onlyProfit = Boolean(state.recipeOnlyProfit);
    const onlyStock = Boolean(state.recipeOnlyStock);
    const includeMining = Boolean(state.recipeIncludeMining);
    const parallelSell = state.recipeParallelSell !== false;

    const sortEl = document.getElementById('rec-sort');
    if (sortEl) sortEl.value = sortBy;
    const valEl = document.getElementById('rec-val-mode');
    if (valEl) valEl.value = valMode;
    const sellEl = document.getElementById('rec-sell-mode');
    if (sellEl) sellEl.value = sellModel;
    const tierEl = document.getElementById('rec-tier');
    if (tierEl) tierEl.value = tierFilter;
    const s2El = document.getElementById('rec-allow-s2');
    if (s2El) s2El.checked = allowS2;
    const stockEl = document.getElementById('rec-only-stock');
    if (stockEl) stockEl.checked = onlyStock;
    const mineEl = document.getElementById('rec-inc-mining');
    if (mineEl) mineEl.checked = includeMining;
    const parEl = document.getElementById('rec-parallel-sell');
    if (parEl) parEl.checked = parallelSell;

    const selfCraftCosts = Calc.computeSelfCraftCosts(sysId, {
      stockRatio: state.stockRatio,
      itemStockRatios: state.itemStockRatios,
      rawFree: valMode === 'farmed',
      useRefinery: true,
      allowS2
    });
    const miningReqs = Calc.computeMiningRequirements(sysId, {
      shipId: state.shipId,
      laserCount: state.laserCount,
      laserTier: state.laserTier,
      lensType: state.lensType,
      miningUpgrades: 0,
      useRefinery: true,
      allowS2
    });
    const tiers = Calc.computeRecipeTiers();

    const candidateRecipes = (DATA.recipes || []).concat(
      (facFilter === 'all' || facFilter === 'direct_ore') ? Calc.getDirectOreBenchmarkRecipes() : []
    );

    const batchesForEval = Math.max(1, Math.floor(Number(state.selectedRecipeBatches || 10)));
    const resetSec = Math.max(5, Number(state.mktResetSec || 60));
    const recoveryPct = state.mktRecoveryPct != null ? Number(state.mktRecoveryPct) : 100;

    const allEvaluated = [];
    for (const r of candidateRecipes) {
      if (Object.keys(r.outputs || {}).some((o) => o.startsWith('hull_'))) continue;
      if (facFilter !== 'all' && !(r.facilities || []).includes(facFilter)) continue;

      const chosenFac = r.isDirectBenchmark
        ? 'direct_ore'
        : (facFilter !== 'all'
            ? facFilter
            : (r.facilities.includes('factory') ? 'factory' : (r.facilities.includes('refinery') ? 'refinery' : r.facilities[0])));

      const ev = Calc.evaluateRecipeAdvanced(r.id, batchesForEval, chosenFac, sysId, {
        stockRatio: state.stockRatio,
        itemStockRatios: state.itemStockRatios,
        valuationMode: valMode,
        sellModel,
        includeMining,
        parallelSell,
        resetSec,
        recoveryPct,
        allowS2,
        selfCraftCosts,
        miningReqs,
        tiers,
        inventory: state.inventory
      });
      if (!ev) continue;
      allEvaluated.push({ r, ev });
    }

    const metricVal = (ev) => {
      if (sortBy === 'crPerM3') return ev.crPerM3 != null ? ev.crPerM3 : -Infinity;
      if (sortBy === 'netGain') return ev.netGainPerBatch;
      if (sortBy === 'marginPct') return ev.marginPct;
      if (sortBy === 'duration') return -Math.round(ev.totalEffectiveSec / Math.max(1, ev.batches));
      return ev.crPerHour;
    };

    const rankSorted = allEvaluated
      .filter(({ ev }) => !ev.lockedReason && ev.netGain > 0)
      .slice()
      .sort((a, b) => metricVal(b.ev) - metricVal(a.ev));
    const rankMap = new Map();
    rankSorted.forEach((item, idx) => rankMap.set(`${item.ev.recipeId}:${item.ev.facilityId}`, idx + 1));

    const matchesTier = (tier) => {
      if (tierFilter === 'all') return true;
      if (tierFilter === '4_5') return tier >= 4;
      return String(tier) === String(tierFilter);
    };

    const rows = [];
    for (const { r, ev } of allEvaluated) {
      if (!matchesTier(ev.tier)) continue;
      if (onlyStock && ev.maxCraftableBatches < 1) continue;
      if (onlyProfit && (ev.netGain <= 0 || ev.lockedReason)) continue;

      const inIds = Object.keys(r.inputs || {}).filter((k) => k !== 'credits');
      const outIds = Object.keys(ev.outputs || {});
      const inText = inIds
        .map((k) => `${r.inputs[k]} ${DATA.items[k]?.name || k}`)
        .concat(r.inputs?.credits ? [`${r.inputs.credits.toLocaleString('de-DE')} Cr`] : [])
        .join(' + ');
      const outText = ev.outputList.map((o) => `${Math.round(o.totalQty / ev.batches)} ${o.name}`).join(', ');

      if (search) {
        const biParts = [...inIds, ...outIds].map((id) => Calc.getBilingualSearchText(id));
        const hay = `${ev.name} ${ev.facilityName} t${ev.tier} ${biParts.join(' ')}`.toLowerCase();
        if (!hay.includes(search)) continue;
      }

      const rank = rankMap.get(`${ev.recipeId}:${ev.facilityId}`) || null;
      rows.push({ ev, inText, outText, rank });
    }

    rows.sort((a, b) => metricVal(b.ev) - metricVal(a.ev));

    const validSelected = rows.find((row) => row.ev.recipeId === state.selectedRecipeId) || rows[0] || allEvaluated[0];
    if (validSelected && state.selectedRecipeId !== validSelected.ev.recipeId) {
      state.selectedRecipeId = validSelected.ev.recipeId;
    }

    const detailEl = document.getElementById('recipe-detail-panel');
    if (detailEl) {
      if (!validSelected) {
        detailEl.innerHTML = '<div class="muted">Kein Rezept passend zu diesen Filtern gefunden.</div>';
      } else {
        const batches = batchesForEval;
        const det = validSelected.ev;
        const primaryOut = det.outputList[0];
        const selRank = rankMap.get(`${det.recipeId}:${det.facilityId}`);
        const valLabel = valMode === 'buy'
          ? 'Markt-Einkaufspreis'
          : (valMode === 'sell'
              ? 'Vorhanden (Verkaufswert)'
              : (valMode === 'craft' ? 'Eigenbau-Kosten' : 'Gefarmt/Loot gratis'));
        const stratLabels = {
          base: 'Ohne Verfall',
          instant: 'Sofort (Dump)',
          reset: `Pro Reset (${det.resetCycles}×)`
        };

        detailEl.innerHTML = `
          <div class="recipe-detail-card">
            <div class="panel-head">
              <div>
                <div class="hero-kicker">
                  <span class="tier-pill t${det.tier}">T${det.tier}</span>
                  · ${esc(det.facilityName)} · Zutaten: ${esc(valLabel)}${includeMining ? ` · Abbau: ${esc(miningReqs.shipName)} (${miningReqs.m3PerHour.toLocaleString('de-DE')} m³/h)` : ''}
                </div>
                <h2 style="margin-top:4px;">
                  ${esc(det.name)}
                  ${selRank ? `<span class="rank-pill ${selRank <= 20 ? 'top20' : ''}" style="margin-left:6px;">Platz #${selRank}</span>` : ''}
                  ${det.lockedReason ? `<span class="tag bad" style="margin-left:6px;">Gesperrt: ${esc(det.lockedReason)}</span>` : ''}
                </h2>
              </div>
              <div class="btn-group">
                <label class="field compact" style="flex-direction:row;align-items:center;gap:6px;">
                  <span>Durchgänge:</span>
                  <input id="rec-detail-batches" type="number" min="1" max="500" value="${batches}" style="width:68px;" />
                </label>
                <button type="button" class="btn-mini" data-rec-batch="1">1×</button>
                <button type="button" class="btn-mini" data-rec-batch="5">5×</button>
                <button type="button" class="btn-mini" data-rec-batch="10">10×</button>
                <button type="button" class="btn-mini" data-rec-batch="20">20×</button>
              </div>
            </div>

            <div class="hero-kpis" style="margin:6px 0 10px;">
              <div class="kpi-box">
                <div class="kpi-label">Gesamtprofit (${batches}×)</div>
                <div class="kpi-val ${det.netGain >= 0 ? '' : 'red'}">${det.netGain >= 0 ? '+' : ''}${fmtCr(det.netGain)}</div>
                <div class="muted">${det.marginPct}% Marge · ${esc(stratLabels[det.chosenStrategy] || det.chosenStrategy)}</div>
              </div>
              <div class="kpi-box">
                <div class="kpi-label">Profit / Stunde</div>
                <div class="kpi-val">${det.crPerHour.toLocaleString('de-DE')} Cr/h</div>
                <div class="muted">${det.netGainPerBatch >= 0 ? '+' : ''}${fmtCr(det.netGainPerBatch)} / Run</div>
              </div>
              <div class="kpi-box">
                <div class="kpi-label">Profit / m³ Fracht</div>
                <div class="kpi-val ice">${det.crPerM3 != null ? `${det.crPerM3.toLocaleString('de-DE')} Cr/m³` : '0 m³'}</div>
                <div class="muted">Volumen: ${det.outputVolume} m³</div>
              </div>
              <div class="kpi-box">
                <div class="kpi-label">Marktsättigungs-Verlust</div>
                <div class="kpi-val ${det.saturationLossCr > 0 ? 'red' : 'ice'}">${det.saturationLossCr > 0 ? `-${fmtCr(det.saturationLossCr)}` : '0 Cr'}</div>
                <div class="muted">Basispreis: ${fmtCr(det.noDecaySellValue)}</div>
              </div>
              <div class="kpi-box">
                <div class="kpi-label">Gesamtdauer (${batches}×)</div>
                <div class="kpi-val amber">${fmtDur(det.totalEffectiveSec)}</div>
                <div class="muted">
                  ${includeMining || det.isDirectBenchmark ? `Abbau ${fmtDur(det.miningSecApplied)} · ` : ''}Prod ${fmtDur(det.durationParallelSec)}${det.resetWaitSec > 0 ? ` · Reset ${fmtDur(det.resetWaitSec)}` : ''}
                </div>
              </div>
            </div>

            <div class="strategy-matrix-wrap">
              <div class="subpanel-head" style="margin-bottom:6px;">
                <strong>Verkaufsstrategie-Vergleich (${batches}× Durchgänge · Reset alle ${resetSec} s)</strong>
                <span class="muted">Sättigung vs. Stückelung</span>
              </div>
              <div class="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Strategie</th>
                      <th class="num">Erlös</th>
                      <th class="num">Kosten + Linsen</th>
                      <th class="num">Netto-Profit</th>
                      <th class="num">Gesamtzeit</th>
                      <th class="num">Effektiv Cr/Std</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${[
                      { key: 'base', label: 'Ohne Preisverfall (Basispreis)' },
                      { key: 'instant', label: 'Sofortverkauf (1× Dump)' },
                      { key: 'reset', label: `Gestückelt pro Reset (${det.strategies.reset.cycles} Zyklen)` }
                    ].map((sDef) => {
                      const sData = det.strategies[sDef.key];
                      const isCur = det.chosenStrategy === sDef.key;
                      return `
                        <tr class="${isCur ? 'active-strat' : ''}">
                          <td><strong>${esc(sDef.label)}</strong>${isCur ? ' <span class="tag good">Aktiv</span>' : ''}</td>
                          <td class="num">${fmtCr(sData.revenue)}</td>
                          <td class="num muted">${fmtCr(sData.totalCost)}</td>
                          <td class="num ${sData.netGain >= 0 ? 'pos' : 'neg'}">${sData.netGain >= 0 ? '+' : ''}${fmtCr(sData.netGain)} (${sData.marginPct}%)</td>
                          <td class="num muted">${fmtDur(sData.totalSec)}</td>
                          <td class="num"><strong>${sData.crPerHour.toLocaleString('de-DE')}</strong></td>
                        </tr>`;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <div class="grid-2col" style="margin-top:10px;">
              <div class="subpanel">
                <div class="subpanel-head">
                  <strong>Zutaten &amp; Gebühren (Gesamt: ${fmtCr(det.totalCost)})</strong>
                  <span class="tag ${det.maxCraftableBatches >= batches ? 'good' : ''}">Aus deinem Lager: ${det.maxCraftableBatches}× möglich</span>
                </div>
                ${det.ingredients.map((ing) => `
                  <div class="step-line">
                    <span><strong>${ing.totalQty}×</strong> ${esc(ing.name)} <span class="muted">(${ing.qtyPerBatch}/Run · @ ${fmtCr(ing.unitCost)})</span></span>
                    <span class="muted">Lager: <strong>${ing.inStock}</strong> · <strong>${fmtCr(ing.totalCost)}</strong></span>
                  </div>`).join('')}
                ${det.totalFees > 0 ? `<div class="step-line"><span>Gebühren (Raffinerie/Fabrik)</span><span>${fmtCr(det.totalFees)}</span></div>` : ''}
                ${(includeMining || det.isDirectBenchmark) && det.lensWearCr > 0 ? `<div class="step-line"><span>Linsenverschleiß (${esc(miningReqs.lensName)})</span><span>${fmtCr(det.lensWearCr)}</span></div>` : ''}
              </div>

              <div class="subpanel">
                <div class="subpanel-head">
                  <strong>Ergebnis &amp; Herstellkosten (Erlös: ${fmtCr(det.outputSellValue)})</strong>
                  <span class="muted">${det.outputVolume} m³</span>
                </div>
                ${det.outputList.map((out) => `
                  <div class="step-line">
                    <span><strong>${out.totalQty}×</strong> ${esc(out.name)} <span class="muted">(HK: ${fmtCr(out.selfCraftUnitCost)}/Stk)</span></span>
                    <span class="pos">${fmtCr(out.totalSellValue)} (${fmtCr(out.unitSellPrice)}/Stk)</span>
                  </div>`).join('')}
                <div class="btn-group" style="margin-top:8px;">
                  ${primaryOut ? `<button type="button" class="btn-mini accent-btn" id="btn-rec-to-goal">Im Ziel-Rechner bauen →</button>` : ''}
                  ${primaryOut ? `<button type="button" class="btn-mini" id="btn-rec-to-chart">Im Börsen-Chart prüfen →</button>` : ''}
                </div>
              </div>
            </div>
          </div>`;

        const batchInp = document.getElementById('rec-detail-batches');
        if (batchInp) {
          batchInp.addEventListener('input', (e) => {
            state.selectedRecipeBatches = Math.max(1, Math.min(500, Math.floor(Number(e.target.value) || 1)));
            saveState();
            renderRecipesSubtab(ctx);
          });
        }
        detailEl.querySelectorAll('[data-rec-batch]').forEach((b) => {
          b.addEventListener('click', () => {
            state.selectedRecipeBatches = Number(b.dataset.recBatch);
            saveState();
            renderRecipesSubtab(ctx);
          });
        });
        const btnGoal = document.getElementById('btn-rec-to-goal');
        if (btnGoal && primaryOut) {
          btnGoal.addEventListener('click', () => ctx.openGoalItem(primaryOut.id, batches * Math.max(1, primaryOut.qtyPerBatch)));
        }
        const btnChart = document.getElementById('btn-rec-to-chart');
        if (btnChart && primaryOut) {
          btnChart.addEventListener('click', () => {
            state.mktItemId = primaryOut.id;
            state.mktQty = primaryOut.totalQty;
            saveState();
            ctx.switchMarketSubtab('exchange');
            renderMarketSuite(ctx);
          });
        }
      }
    }

    const wrap = document.getElementById('recipes-table-wrap');
    if (wrap) {
      wrap.innerHTML = `
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Stufe</th>
              <th>Rezept &amp; Anlage (${batchesForEval}× Batch)</th>
              <th>Zutaten / Run</th>
              <th>Ergebnis / Run</th>
              <th class="num">Gewinn / Run</th>
              <th class="num">Cr / m³</th>
              <th class="num">Marge</th>
              <th class="num">Cr / Std</th>
              <th>Strategie / Sättigung</th>
              <th class="num">Lager</th>
            </tr>
          </thead>
          <tbody>
            ${rows.slice(0, 120).map(({ ev, inText, outText, rank }) => {
              const isSel = ev.recipeId === state.selectedRecipeId;
              const rankBadge = rank
                ? `<span class="rank-pill ${rank <= 20 ? 'top20' : ''}">#${rank}</span>`
                : '<span class="muted">—</span>';
              const stratTag = ev.chosenStrategy === 'reset'
                ? `<span class="tag good">Reset ${ev.resetCycles}×</span>`
                : (ev.chosenStrategy === 'base' ? '<span class="tag">Basis</span>' : '<span class="tag">Sofort</span>');
              return `
                <tr class="clickable-row ${isSel ? 'selected' : ''}" data-pick-recipe="${esc(ev.recipeId)}">
                  <td>${rankBadge}</td>
                  <td><span class="tier-pill t${ev.tier}">T${ev.tier}</span></td>
                  <td>
                    <strong>${esc(ev.name)}</strong>
                    ${ev.lockedReason ? `<span class="tag bad" style="margin-left:4px;">${esc(ev.lockedReason)}</span>` : ''}
                    <br><span class="muted">${esc(ev.facilityName)} · ${fmtDur(ev.totalEffectiveSec)}${includeMining && ev.miningSecApplied > 0 ? ` (inkl. ${fmtDur(ev.miningSecApplied)} Abbau)` : ''}</span>
                  </td>
                  <td>${esc(inText)}</td>
                  <td>${esc(outText)}</td>
                  <td class="num ${ev.netGainPerBatch >= 0 ? 'pos' : 'neg'}">${ev.netGainPerBatch >= 0 ? '+' : ''}${fmtCr(ev.netGainPerBatch)}</td>
                  <td class="num muted">${ev.crPerM3 != null ? `${ev.crPerM3.toLocaleString('de-DE')}` : '0 m³'}</td>
                  <td class="num ${ev.marginPct >= 0 ? 'pos' : 'neg'}">${ev.marginPct}%</td>
                  <td class="num"><strong>${ev.crPerHour.toLocaleString('de-DE')}</strong></td>
                  <td>${stratTag}${ev.saturationLossCr > 0 ? `<br><span class="muted">-${fmtCr(ev.saturationLossCr)} Sätt.</span>` : ''}</td>
                  <td class="num muted">${ev.maxCraftableBatches > 0 ? `${ev.maxCraftableBatches}×` : '—'}</td>
                </tr>`;
            }).join('')}
          </tbody>
        </table>`;

      wrap.querySelectorAll('[data-pick-recipe]').forEach((tr) => {
        tr.addEventListener('click', () => {
          state.selectedRecipeId = tr.dataset.pickRecipe;
          saveState();
          renderRecipesSubtab(ctx);
        });
      });
    }
  }

  function renderOresComparisonSubtab(ctx) {
    const { state, fmtCr, esc, saveState } = ctx;
    const sysId = state.systemId || 'system_1';
    const sys = DATA.systems[sysId] || DATA.systems.system_1;
    const rows = Calc.getOreRefiningComparison(sysId, {
      stockRatio: state.stockRatio,
      itemStockRatios: state.itemStockRatios
    });

    const summaryEl = document.getElementById('ore-compare-summary');
    if (summaryEl) {
      const worthRefining = rows.filter((r) => r.recommendation !== 'sell_raw').length;
      const sellRawList = rows.filter((r) => r.recommendation === 'sell_raw').map((r) => r.inputName);
      summaryEl.innerHTML = `
        <strong>${esc(sys.name)} · Rohwert vs. Raffinerie (90 % − Gebühr) vs. Bord-Schmelze (70 %, 0 Gebühr):</strong>
        ${worthRefining} von ${rows.length} Rohstoffen lohnen sich zu verarbeiten${sellRawList.length ? ` · <span class="neg">Nicht schmelzen (Verlust): ${esc(sellRawList.join(', '))}</span>` : ''}.`;
    }

    const wrap = document.getElementById('ore-compare-table-wrap');
    if (wrap) {
      wrap.innerHTML = `
        <table>
          <thead>
            <tr>
              <th>Erz / Schrott (Charge)</th>
              <th class="num">Roh verkauft</th>
              <th>Raffinerie / Fabrik (Netto)</th>
              <th>Bord-Schmelze (70 %)</th>
              <th class="num">Mehrwert / Stk</th>
              <th class="num">Best Cr/Std</th>
              <th>Empfehlung</th>
              <th>Chart</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map((r) => {
              const refText = r.refPath
                ? `<span class="${r.refPath.netGain >= 0 ? 'pos' : 'neg'}">${r.refPath.netGain >= 0 ? '+' : ''}${fmtCr(r.refPath.netGain)}</span><br><span class="muted">${esc(r.refPath.outputsText)}${r.refPath.fee > 0 ? ` · Gebühr ${fmtCr(r.refPath.fee)}` : ''}</span>`
                : '<span class="muted">—</span>';
              const shipText = r.shipPath
                ? `<span class="${r.shipPath.netGain >= 0 ? 'pos' : 'neg'}">${r.shipPath.netGain >= 0 ? '+' : ''}${fmtCr(r.shipPath.netGain)}</span><br><span class="muted">${esc(r.shipPath.outputsText)}</span>`
                : '<span class="muted">nur Station</span>';

              let recBadge = '<span class="tag bad">Roh verkaufen!</span>';
              if (r.recommendation === 'refinery') recBadge = '<span class="tag good">Raffinerie</span>';
              else if (r.recommendation === 'ship_smelter') recBadge = '<span class="tag warn">Bord-Schmelze</span>';
              else if (r.recommendation === 'factory') recBadge = '<span class="tag good">Fabrik</span>';

              return `
                <tr>
                  <td><strong>${esc(r.inputName)}</strong><br><span class="muted">${r.inputQty}× pro Charge</span></td>
                  <td class="num">${fmtCr(r.rawSellBatch)}</td>
                  <td>${refText}</td>
                  <td>${shipText}</td>
                  <td class="num ${r.bestGainPerUnit >= 0 ? 'pos' : 'neg'}">${r.bestGainPerUnit >= 0 ? '+' : ''}${r.bestGainPerUnit.toLocaleString('de-DE')} Cr</td>
                  <td class="num"><strong>${r.bestCrPerHour.toLocaleString('de-DE')}</strong></td>
                  <td>${recBadge}</td>
                  <td><button type="button" class="btn-mini" data-ore-chart="${esc(r.inputId)}">Chart →</button></td>
                </tr>`;
            }).join('')}
          </tbody>
        </table>`;

      wrap.querySelectorAll('[data-ore-chart]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.mktItemId = btn.dataset.oreChart;
          saveState();
          ctx.switchMarketSubtab('exchange');
          renderMarketSuite(ctx);
        });
      });
    }
  }

  function renderLogisticsSubtab(ctx) {
    const { state, fmtCr, fmtDur, fmtMass, esc } = ctx;
    const sumEl = document.getElementById('logistics-summary-panel');
    const contEl = document.getElementById('logistics-containers-panel');
    if (!sumEl || !contEl) return;

    const sourceMode = state.logSourceMode === 'inventory' ? 'inventory' : 'single';
    document.querySelectorAll('[data-log-source]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.logSource === sourceMode);
    });
    const singleRow = document.getElementById('log-single-item-row');
    if (singleRow) singleRow.hidden = sourceMode === 'inventory';

    const plan = Calc.calculateLogisticsPlan({
      sourceMode,
      itemId: state.logItemId || 'ore_silicate',
      qty: state.logQty || 500,
      inventory: state.inventory,
      shipId: state.logShipId || state.shipId || 'hull_allrounder',
      expanderPreset: state.logExpanderPreset || 'none',
      customCargoM3: state.logCustomCargoM3 || 0,
      cargoReserve: state.cargoReserve || 0,
      fromSystemId: state.logFromSystemId || state.systemId || 'system_1',
      toSystemId: state.logToSystemId || state.systemId || 'system_1',
      warpDistAu: state.logWarpDistAu != null ? state.logWarpDistAu : 2.5,
      handlingSec: state.logHandlingSec != null ? state.logHandlingSec : 60,
      driveId: state.logDriveId || 'auto',
      includeMining: state.logIncludeMining !== false,
      miningShipId: state.shipId,
      laserCount: state.laserCount,
      laserTier: state.laserTier,
      lensType: state.lensType,
      stockRatio: state.stockRatio,
      itemStockRatios: state.itemStockRatios,
      allowS2: state.recipeAllowS2 !== false
    });

    const isEmptyInv = sourceMode === 'inventory' && plan.totalUnits <= 0;
    sumEl.innerHTML = isEmptyInv
      ? '<div class="panel"><div class="muted">Dein Optimierer-Lager ist aktuell leer. Füge dort Items hinzu oder wechsle oben auf „Einzel-Item / Farm-Ziel“.</div></div>'
      : `
        <div class="panel">
          <div class="panel-head">
            <div>
              <div class="hero-kicker">${esc(plan.shipName)} · ${esc(plan.driveName)} · ${esc(plan.fromSystemName)} → ${esc(plan.toSystemName)}${plan.jumpsOneWay > 0 ? ` (${plan.jumpsOneWay} Sprung / Weg)` : ' (In-System)'}</div>
              <h2 style="margin-top:2px;">Transport-Auswertung: ${esc(plan.itemName)} (${plan.totalUnits.toLocaleString('de-DE')} Stk)</h2>
            </div>
            <span class="badge ${plan.tripsNeeded <= 1 ? 'green' : 'amber'}">${plan.tripsNeeded} ${plan.tripsNeeded === 1 ? 'Rundfahrt' : 'Rundfahrten'}</span>
          </div>

          ${plan.jumpWarning ? `<div class="alert-banner" style="margin-bottom:8px;"><strong>Schiffs-Hinweis:</strong> ${esc(plan.jumpWarning)} — für interstellare Routen mindestens die Weasel (oder Armadillo / GX3) wählen.</div>` : ''}
          ${plan.expanderCapped ? `<div class="muted" style="margin-bottom:8px;">Hinweis: Die ${esc(plan.shipName)} begrenzt Frachtraumerweiterungen automatisch auf ${plan.appliedExpanderCount} Low-Slots.</div>` : ''}

          <div class="hero-kpis">
            <div class="kpi-box">
              <div class="kpi-label">Fracht &amp; Gesamtgewicht</div>
              <div class="kpi-val ice">${plan.totalVolumeM3.toLocaleString('de-DE')} m³</div>
              <div class="muted">${fmtMass(plan.totalMassKg)} (${plan.totalMassKg.toLocaleString('de-DE')} kg)</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">Eff. Frachtraum / Tempo</div>
              <div class="kpi-val amber">${plan.effectiveCargoM3.toLocaleString('de-DE')} m³</div>
              <div class="muted">${plan.speedDeltaPct < 0 ? `${plan.speedDeltaPct}% Flugtempo` : '100 % Basis-Tempo'}</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">Transportzeit &amp; Kosten</div>
              <div class="kpi-val ${plan.totalTransportCostCr > 0 ? 'red' : 'ice'}">${fmtDur(plan.totalTransportSec)} · ${fmtCr(plan.totalTransportCostCr)}</div>
              <div class="muted">${fmtCr(plan.costPerM3)} / m³ · ${fmtCr(plan.roundTripCostCr)} / Fahrt</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">Ziel-Erlös (Netto n. Transport)</div>
              <div class="kpi-val ${plan.destNetAfterTransportCr >= 0 ? '' : 'red'}">${fmtCr(plan.destNetAfterTransportCr)}</div>
              <div class="muted">Brutto: ${fmtCr(plan.destSellGrossCr)}${plan.lensWearCr > 0 ? ` · Linsen: -${fmtCr(plan.lensWearCr)}` : ''}</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">${plan.miningSec > 0 ? 'End-to-End (Abbau+Flug)' : 'Transport-Rate'}</div>
              <div class="kpi-val">${(plan.miningSec > 0 ? plan.endToEndCrPerHour : plan.transportCrPerHour).toLocaleString('de-DE')} Cr/h</div>
              <div class="muted">${plan.miningSec > 0 ? `Abbau: ${fmtDur(plan.miningSec)} · Gesamt: ${fmtDur(plan.endToEndSec)}` : `Reiner Transport: ${fmtDur(plan.totalTransportSec)}`}</div>
            </div>
          </div>
        </div>`;

    contEl.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>Container-Typ</th>
            <th class="num">Fassungsvermögen</th>
            <th class="num">Benötigt (Füllgrad)</th>
            <th class="num">Schiffsfahrten / vollen Cont.</th>
            <th class="num">Kaufpreis (${esc(plan.fromSystemName)})</th>
            <th class="num">Eigenbau-Wert</th>
            <th>Bauen</th>
          </tr>
        </thead>
        <tbody>
          ${plan.containers.map((c) => `
            <tr>
              <td><strong>${esc(c.name)}</strong><br><span class="muted">${esc(c.kind)}container</span></td>
              <td class="num">${c.capacityM3.toLocaleString('de-DE')} m³</td>
              <td class="num"><strong>${c.containersNeeded}×</strong> <span class="muted">(${c.fillPct} %)</span></td>
              <td class="num">${c.tripsPerFullContainer}× ${esc(plan.shipName)}</td>
              <td class="num">${c.buyEach > 0 ? fmtCr(c.buyEach) : '—'}</td>
              <td class="num pos">${c.craftEach > 0 ? fmtCr(c.craftEach) : '—'}</td>
              <td><button type="button" class="btn-mini accent-btn" data-cont-goal="${esc(c.id)}">Bauen →</button></td>
            </tr>`).join('')}
        </tbody>
      </table>`;

    contEl.querySelectorAll('[data-cont-goal]').forEach((btn) => {
      btn.addEventListener('click', () => ctx.openGoalItem(btn.dataset.contGoal, 1));
    });
  }

  function renderMarketSuite(ctx) {
    renderExchangeSubtab(ctx);
    renderRecipesSubtab(ctx);
    renderOresComparisonSubtab(ctx);
    renderLogisticsSubtab(ctx);
  }

  function initMarketUI(ctx) {
    const { state, saveState } = ctx;

    const bindVal = (id, eventName, handler) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener(eventName, () => {
        handler(el);
        saveState();
        renderMarketSuite(ctx);
      });
    };

    bindVal('mkt-item-select', 'change', (el) => { state.mktItemId = el.value; });
    bindVal('mkt-item-qty', 'input', (el) => {
      state.mktQty = Math.max(1, Math.floor(Number(el.value) || 1));
    });
    bindVal('mkt-stack-size', 'input', (el) => {
      state.mktStackSize = Math.max(1, Math.floor(Number(el.value) || 1));
      state.mktChartMode = 'cycles';
    });
    bindVal('mkt-reset-sec', 'change', (el) => {
      state.mktResetSec = Math.max(5, Number(el.value) || 30);
      state.mktChartMode = 'cycles';
    });
    bindVal('mkt-recovery-pct', 'change', (el) => {
      state.mktRecoveryPct = Math.max(0, Math.min(100, Number(el.value) || 100));
      state.mktChartMode = 'cycles';
    });

    document.querySelectorAll('[data-chart-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mktChartMode = btn.dataset.chartMode === 'curve' ? 'curve' : 'cycles';
        saveState();
        renderExchangeSubtab(ctx);
      });
    });

    bindVal('rec-search', 'input', (el) => { state.recipeSearch = el.value; });
    bindVal('rec-facility', 'change', (el) => { state.recipeFacility = el.value; });
    bindVal('rec-sort', 'change', (el) => { state.recipeSortBy = el.value; });
    bindVal('rec-val-mode', 'change', (el) => { state.recipeValMode = el.value; });
    bindVal('rec-sell-mode', 'change', (el) => { state.recipeSellModel = el.value; });
    bindVal('rec-tier', 'change', (el) => { state.recipeTier = el.value; });
    bindVal('rec-allow-s2', 'change', (el) => { state.recipeAllowS2 = el.checked; });
    bindVal('rec-only-profit', 'change', (el) => { state.recipeOnlyProfit = el.checked; });
    bindVal('rec-only-stock', 'change', (el) => { state.recipeOnlyStock = el.checked; });
    bindVal('rec-inc-mining', 'change', (el) => { state.recipeIncludeMining = el.checked; });
    bindVal('rec-parallel-sell', 'change', (el) => { state.recipeParallelSell = el.checked; });

    document.querySelectorAll('[data-log-source]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.logSourceMode = btn.dataset.logSource === 'inventory' ? 'inventory' : 'single';
        saveState();
        renderLogisticsSubtab(ctx);
      });
    });

    document.querySelectorAll('[data-log-qty]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.logQty;
        if (val === 'container_s') {
          const it = DATA.items[state.logItemId || 'ore_silicate'];
          const unitVol = Math.max(0.01, Number(it?.volume || 1));
          state.logQty = Math.max(1, Math.floor(2000 / unitVol));
        } else {
          state.logQty = Math.max(1, Math.floor(Number(val) || 100));
        }
        const qtyInp = document.getElementById('log-qty');
        if (qtyInp) qtyInp.value = String(state.logQty);
        saveState();
        renderLogisticsSubtab(ctx);
      });
    });

    bindVal('log-item-select', 'change', (el) => { state.logItemId = el.value; });
    bindVal('log-qty', 'input', (el) => {
      state.logQty = Math.max(1, Math.floor(Number(el.value) || 1));
    });
    bindVal('log-ship', 'change', (el) => { state.logShipId = el.value; });
    bindVal('log-expander', 'change', (el) => { state.logExpanderPreset = el.value; });
    bindVal('log-custom-cargo', 'input', (el) => {
      state.logCustomCargoM3 = Math.max(0, Math.floor(Number(el.value) || 0));
    });
    bindVal('log-from-sys', 'change', (el) => { state.logFromSystemId = el.value; });
    bindVal('log-to-sys', 'change', (el) => { state.logToSystemId = el.value; });
    bindVal('log-warp-au', 'input', (el) => {
      state.logWarpDistAu = Math.max(0.2, Math.min(25, Number(el.value) || 2.5));
    });
    bindVal('log-handling-sec', 'input', (el) => {
      state.logHandlingSec = Math.max(0, Math.min(1200, Math.floor(Number(el.value) || 0)));
    });
    bindVal('log-drive', 'change', (el) => { state.logDriveId = el.value; });
    bindVal('log-inc-mining', 'change', (el) => { state.logIncludeMining = el.checked; });
  }

  root.SpaceGameMarketUI = {
    initMarketUI,
    renderMarketSuite,
    renderLogisticsSubtab
  };
})(window);

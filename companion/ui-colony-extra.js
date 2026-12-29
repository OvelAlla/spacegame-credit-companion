// Erweiterte Kolonie-Funktionen: Besetzung je Gebäude, Vergleich, Warenkorb & Alt/Shift-Tooltips
(function (root) {
  'use strict';

  const COLONY_LABELS = {
    admin: 'Verwaltungszentrum',
    bluedome: 'Luftkuppel',
    clonecenter: 'Klonzentrum',
    clonepod: 'Klonkammer',
    solar: 'Solarfeld',
    greenhouse_herb: 'Gewächshaus: Heilkraut',
    greenhouse_wheat: 'Gewächshaus: Weizen',
    greenhouse_hemp: 'Gewächshaus: Hanf',
    insects: 'Insektenfarm',
    pump: 'Wasserpumpe',
    mixer: 'Mischanlage (Dünger)',
    mixer_slag: 'Mischanlage (Schlacke)',
    mill: 'Mühle',
    excavator: 'Abbau-Fahrzeug',
    research: 'Forschungsstation',
    hub: 'Gangknoten',
    corridor: 'Gangstück'
  };

  const COLONY_BUILDING_ITEMS = {
    admin: 'bld_admin_center',
    bluedome: 'bld_air_dome',
    clonecenter: 'bld_clone_center',
    clonepod: 'bld_clone_pod',
    solar: 'bld_solar_field',
    greenhouse_herb: 'bld_greenhouse',
    greenhouse_wheat: 'bld_greenhouse',
    greenhouse_hemp: 'bld_greenhouse',
    insects: 'bld_insect_farm',
    pump: 'bld_water_pump',
    mixer: 'bld_soil_mixer',
    mixer_slag: 'bld_soil_mixer',
    mill: 'bld_mill',
    excavator: 'bld_excavator',
    research: 'bld_research_station',
    hub: 'bld_corridor_hub',
    corridor: 'bld_corridor'
  };

  const BUILDING_TOOLTIP_INFO = {
    admin: { kw: -8, slots: 0, effects: ['Zentrale der Kolonie (Pflichtgebäude)'] },
    bluedome: { kw: -2, slots: 0, effects: ['Sauerstoff-Versorgung (kein hartes Gebäudelimit, Reichweite beachten)'] },
    clonecenter: { kw: -10, slots: 0, effects: ['Verbindet bis zu 5 Klonkammern, Pool bis 30 Klone'] },
    clonepod: { kw: -6, slots: 0, effects: ['Erzeugt +3,9 Klone/h (max. 5 je Klonzentrum)'] },
    solar: { kw: 135, slots: 0, effects: ['Liefert +135 kW Strom'] },
    greenhouse_herb: { kw: -25, slots: 12, effects: ['Je Platz/h: +0,6 Heilkraut, +0,6 Pflanzenreste', 'Je Platz/h Verbrauch: 0,6 Fruchtbare Erde, 0,216 Wasser'] },
    greenhouse_wheat: { kw: -25, slots: 12, effects: ['Je Platz/h: +1,0 Weizen, +1,0 Pflanzenreste', 'Je Platz/h Verbrauch: 1,0 Fruchtbare Erde, 0,361 Wasser'] },
    greenhouse_hemp: { kw: -25, slots: 12, effects: ['Je Platz/h: +1,2 Hanf, +1,2 Pflanzenreste', 'Je Platz/h Verbrauch: 1,2 Fruchtbare Erde, 0,433 Wasser'] },
    insects: { kw: -12, slots: 6, effects: ['Je Platz/h: +4,333 Protein, +2,8 Dünger', 'Je Platz/h Verbrauch: 5,6 Pflanzenreste'] },
    pump: { kw: -15, slots: 8, effects: ['Je Platz/h: +1,515 Wasser'] },
    mixer: { kw: -18, slots: 4, effects: ['Je Platz/h: +16,8 Fruchtbare Erde', 'Je Platz/h Verbrauch: 16,8 Rohboden, 4,2 Dünger'] },
    mixer_slag: { kw: -18, slots: 4, effects: ['Je Platz/h: +16,8 Fruchtbare Erde', 'Je Platz/h Verbrauch: 16,8 Rohboden, 16,8 Schlacke'] },
    mill: { kw: -10, slots: 3, effects: ['Je Platz/h: +4,0 Weizenschrot', 'Je Platz/h Verbrauch: 4,0 Weizen'] },
    excavator: { kw: -20, slots: 2, effects: ['Je Platz/h: +33,6 Rohboden'] },
    research: { kw: -20, slots: 8, effects: ['Forschung & Datenproduktion'] },
    hub: { kw: 0, slots: 0, effects: ['Verteiler für Gangstücke & 90°-Abbiegungen (zählt nicht ins 35er-Limit)'] },
    corridor: { kw: 0, slots: 0, effects: ['Verbindungsstück bis max. 10 geradeaus (zählt nicht ins 35er-Limit)'] }
  };

  const RESOURCE_SOURCES = {
    bio_raw_soil: 'Abbau-Fahrzeug',
    mat_water: 'Wasserpumpe',
    bio_fertilizer: 'Insektenfarm',
    bio_humus: 'Mischanlage (Dünger / Schlacke)',
    bio_plant_waste: 'Gewächshäuser (Nebenprodukt)',
    bio_protein: 'Insektenfarm',
    bio_herb: 'Gewächshaus: Heilkraut',
    bio_wheat: 'Gewächshaus: Weizen',
    bio_wheat_grist: 'Mühle',
    bio_hemp: 'Gewächshaus: Hanf'
  };

  const EXTRA_PRESETS = {
    self35: {
      label: 'Selbstversorgend (35)',
      counts: { admin: 1, bluedome: 2, clonecenter: 3, clonepod: 11, solar: 4, greenhouse_herb: 5, greenhouse_hemp: 2, insects: 2, pump: 3, mixer: 1, excavator: 1 }
    },
    rob_mini: {
      label: 'Rob mini (19)',
      counts: { admin: 1, bluedome: 1, clonecenter: 1, clonepod: 5, solar: 2, greenhouse_herb: 3, greenhouse_hemp: 1, insects: 1, pump: 2, mixer: 1, excavator: 1 }
    }
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtNum(n) {
    const v = Number(n || 0);
    return Number.isFinite(v) ? v.toLocaleString('de-DE') : '0';
  }

  function fmtCr(n) {
    return fmtNum(Math.round(Number(n || 0))) + ' Cr';
  }

  function ensureColonyExtraState(state) {
    if (!state.colonyOccupancy || typeof state.colonyOccupancy !== 'object') state.colonyOccupancy = {};
    if (!Array.isArray(state.savedColonies)) state.savedColonies = [];
    if (!state.colonyCompareBase) state.colonyCompareBase = 'preset:rob_mini';
    if (typeof state.colonyCompareVisible !== 'boolean') state.colonyCompareVisible = false;
    if (typeof state.colonyCartOnlyUpgrade !== 'boolean') state.colonyCartOnlyUpgrade = false;
    if (!state.colonyCartDone || typeof state.colonyCartDone !== 'object') state.colonyCartDone = {};
    if (!state.colonyCartBuyMode || typeof state.colonyCartBuyMode !== 'object') state.colonyCartBuyMode = {};
    if (!state.colonyCartChecked || typeof state.colonyCartChecked !== 'object') state.colonyCartChecked = {};
  }

  function getBaseCountsById(state, baseKey) {
    if (!baseKey) return {};
    if (baseKey.startsWith('preset:')) {
      const id = baseKey.slice(7);
      if (EXTRA_PRESETS[id]) return { ...EXTRA_PRESETS[id].counts };
    }
    if (baseKey.startsWith('saved:')) {
      const name = baseKey.slice(6);
      const found = (state.savedColonies || []).find((s) => s.name === name);
      if (found && found.counts) return { ...found.counts };
    }
    return {};
  }

  function buildDiscordMarkdown(counts, sim, systemId) {
    const sysName = systemId === 'system_4a' ? 'Sirius' : 'tau Ceti h';
    const lines = [
      `**🏭 Kolonie-Setup (${sysName}) · ${sim.totalBuildings}/35 Gebäude**`,
      `• Strom: \`${sim.powerNetKw >= 0 ? '+' : ''}${sim.powerNetKw} kW\` (${sim.powerGenKw}/${sim.powerUseKw} kW)`,
      `• Klone: \`${sim.clonesProducedPerHr} / ${sim.clonesNeededPerHr} pro h\` · Arbeiter: \`${sim.activeWorkSlots} / ${sim.workerCapacity}\``,
      `• Veredelter Ertrag: \`${fmtCr(sim.refinedHourly)}/h\``,
      '',
      '**Gebäude:**'
    ];
    for (const [k, label] of Object.entries(COLONY_LABELS)) {
      const c = Number(counts[k] || 0);
      if (c > 0) lines.push(`- ${c}× ${label}`);
    }
    if (sim.warnings && sim.warnings.length > 0) {
      lines.push('', '**Hinweise:** ' + sim.warnings.join(' | '));
    }
    return lines.join('\n');
  }

  function renderColonyExtras(ctx) {
    const container = document.getElementById('col-extra-sections');
    if (!container) return;

    const Calc = root.SpaceGameCalc;
    const { state, saveState } = ctx;
    ensureColonyExtraState(state);

    const counts = state.colonyCounts || {};
    const sysId = state.colonySystem || 'system_1';
    const boost = Boolean(state.colonyBoost);
    const sim = Calc.simulateColony(counts, {
      systemId: sysId,
      boostActive: boost,
      stockRatio: state.stockRatio,
      occupancy: state.colonyOccupancy
    });

    const cloneCenters = Number(counts.clonecenter || 0);
    const clonePods = Number(counts.clonepod || 0);
    const maxPods = cloneCenters * 5;
    const podStatusOk = clonePods <= maxPods;

    // 1. Besetzung je Gebäude-Instanz
    const instRows = [];
    for (const [typeKey, slotsArr] of Object.entries(sim.instanceSlots || {})) {
      if (!Array.isArray(slotsArr) || slotsArr.length === 0) continue;
      const maxPer = slotsArr.length > 0 ? Math.max(...slotsArr, 1) : 1;
      const specMax = {
        greenhouse_hemp: 12, greenhouse_wheat: 12, greenhouse_herb: 12,
        insects: 6, pump: 8, mixer: 4, mixer_slag: 4, mill: 3, excavator: 2, research: 8
      }[typeKey] || maxPer;
      slotsArr.forEach((val, idx) => {
        instRows.push({
          typeKey,
          idx,
          label: `${COLONY_LABELS[typeKey] || typeKey} #${idx + 1}`,
          val,
          max: specMax
        });
      });
    }

    const occHtml = `
      <div class="panel" style="margin-top:12px;">
        <div class="panel-head">
          <div>
            <h2>Besetzung je Gebäude</h2>
            <div class="muted" style="font-size:12px;">
              Klonkammern: <strong>${clonePods}</strong> an <strong>${cloneCenters}</strong> Zentrum/Zentren (max. 5 je Zentrum)
              <span class="tag ${podStatusOk ? 'good' : 'bad'}" style="margin-left:4px;">${podStatusOk ? 'ok' : 'Limit überschritten!'}</span>
              · Arbeiter: <strong>${sim.activeWorkSlots}</strong> belegt / <strong>${sim.workerCapacity}</strong> Kapazität (Klone × 3 h)
            </div>
          </div>
          <span class="badge ${sim.activeWorkSlots <= sim.workerCapacity ? 'green' : 'amber'}">Klone: ${sim.clonesNeededPerHr} / ${sim.clonesProducedPerHr} pro h</span>
        </div>
        <div class="btn-group" style="margin:8px 0 10px;flex-wrap:wrap;gap:6px;">
          <button type="button" id="btn-col-occ-suggest" class="btn-mini accent-btn">Vorschlag setzen</button>
          <button type="button" id="btn-col-occ-full" class="btn-mini">Alle voll</button>
          <button type="button" id="btn-col-copy-json" class="btn-mini">JSON kopieren</button>
          <button type="button" id="btn-col-copy-discord" class="btn-mini">Discord kopieren</button>
          <button type="button" id="btn-col-load-self35" class="btn-mini">Preset: Selbstversorgend (35)</button>
        </div>
        <div id="col-occ-feedback" class="muted" style="font-size:12px;margin-bottom:6px;"></div>
        <div class="col-occ-list">
          ${instRows.length === 0
            ? '<div class="muted">Keine Arbeitsgebäude ausgewählt.</div>'
            : instRows.map((r) => `
              <div class="step-line col-occ-row" data-col-tip-kind="building" data-col-tip-id="${esc(r.typeKey)}">
                <span>${esc(r.label)}</span>
                <div class="col-counter">
                  <span class="${r.val < r.max ? 'amber' : ''}" style="min-width:44px;text-align:right;">${r.val} / ${r.max}</span>
                  <button type="button" class="btn-mini" data-occ-dec="${esc(r.typeKey)}" data-occ-idx="${r.idx}">−</button>
                  <button type="button" class="btn-mini" data-occ-inc="${esc(r.typeKey)}" data-occ-idx="${r.idx}" data-occ-max="${r.max}">+</button>
                </div>
              </div>
            `).join('')}
        </div>
      </div>
    `;

    // 2. Kolonien speichern & vergleichen (Basis -> Ziel)
    const baseOptions = [
      ...Object.entries(EXTRA_PRESETS).map(([k, p]) => `<option value="preset:${esc(k)}"${state.colonyCompareBase === 'preset:' + k ? ' selected' : ''}>Preset: ${esc(p.label)}</option>`),
      ...(state.savedColonies || []).map((s) => `<option value="saved:${esc(s.name)}"${state.colonyCompareBase === 'saved:' + s.name ? ' selected' : ''}>Gespeichert: ${esc(s.name)}</option>`)
    ].join('');

    let compareBodyHtml = '';
    if (state.colonyCompareVisible) {
      const baseCounts = getBaseCountsById(state, state.colonyCompareBase);
      const baseSim = Calc.simulateColony(baseCounts, { systemId: sysId, boostActive: boost, stockRatio: state.stockRatio });
      const diffRows = Object.keys(COLONY_LABELS).map((k) => {
        if (k === 'hub' || k === 'corridor') return null;
        const bVal = Number(baseCounts[k] || 0);
        const tVal = Number(counts[k] || 0);
        const d = tVal - bVal;
        if (bVal === 0 && tVal === 0) return null;
        const tag = d > 0 ? `<span class="pos">+${d} ergänzen</span>` : (d < 0 ? `<span class="neg">${d} entfernen</span>` : '<span class="muted">unverändert</span>');
        return `<div class="step-line"><span>${esc(COLONY_LABELS[k])}</span><span>${bVal} → <strong>${tVal}</strong> · ${tag}</span></div>`;
      }).filter(Boolean).join('');

      compareBodyHtml = `
        <div class="step-block" style="margin-top:8px;">
          <div class="step-line"><span>Gebäude (ohne Gänge)</span><span>${baseSim.totalBuildings} → <strong>${sim.totalBuildings}</strong></span></div>
          <div class="step-line"><span>Strom</span><span>${baseSim.powerNetKw} → <strong>${sim.powerNetKw} kW</strong></span></div>
          <div class="step-line"><span>Klone /h (Bedarf / Angebot)</span><span>${baseSim.clonesNeededPerHr} / ${baseSim.clonesProducedPerHr} → <strong>${sim.clonesNeededPerHr} / ${sim.clonesProducedPerHr}</strong></span></div>
          <div class="step-line"><span>Ertrag (Veredelt)</span><span>${fmtCr(baseSim.refinedHourly)}/h → <strong>${fmtCr(sim.refinedHourly)}/h</strong></span></div>
          <div class="step-line"><span>Heilkraut /h</span><span>${baseSim.balances.bio_herb || 0} → <strong>${sim.balances.bio_herb || 0}</strong></span></div>
          <div class="step-line"><span>Hanf /h</span><span>${baseSim.balances.bio_hemp || 0} → <strong>${sim.balances.bio_hemp || 0}</strong></span></div>
        </div>
        <div class="step-block">
          <h3>Gebäude-Unterschiede (Basis → Ziel)</h3>
          ${diffRows || '<div class="muted">Keine Unterschiede.</div>'}
        </div>
      `;
    }

    const saveCompareHtml = `
      <div class="panel" style="margin-top:12px;">
        <div class="panel-head">
          <h2>Kolonien speichern &amp; vergleichen</h2>
          <span class="badge">Basis → Ziel</span>
        </div>
        <div class="btn-group" style="flex-wrap:wrap;gap:6px;margin-bottom:8px;">
          <input id="col-save-name" type="text" placeholder="Name (z. B. Rob Full)" maxlength="32" style="max-width:190px;" />
          <button type="button" id="btn-col-save" class="btn-mini accent-btn">Speichern</button>
          <button type="button" id="btn-col-import-json" class="btn-mini">JSON importieren</button>
        </div>
        ${(state.savedColonies || []).length > 0 ? `
          <div class="chips-wrap" style="margin-bottom:8px;">
            ${state.savedColonies.map((s) => `
              <span class="item-chip" style="display:inline-flex;align-items:center;gap:6px;">
                <button type="button" class="btn-link" data-col-load-saved="${esc(s.name)}" style="background:none;border:none;color:inherit;cursor:pointer;padding:0;">${esc(s.name)}</button>
                <button type="button" data-col-del-saved="${esc(s.name)}" title="Löschen" style="background:none;border:none;color:var(--red);cursor:pointer;padding:0;">✕</button>
              </span>
            `).join('')}
          </div>
        ` : ''}
        <div class="form-row" style="align-items:center;gap:10px;">
          <label class="check-chip" style="margin:0;">
            <input id="col-compare-toggle" type="checkbox"${state.colonyCompareVisible ? ' checked' : ''} />
            <span>Vergleich einblenden</span>
          </label>
          <select id="col-compare-base" style="flex:1;min-width:180px;">${baseOptions}</select>
        </div>
        ${compareBodyHtml}
      </div>
    `;

    // 3. Erweiterungs-Warenkorb & Bauliste
    const baseCountsForCart = getBaseCountsById(state, state.colonyCompareBase);
    const plan = Calc.calculateColonyBuildPlan(counts, {
      onlyUpgrade: state.colonyCartOnlyUpgrade,
      baseCounts: baseCountsForCart,
      doneCounts: state.colonyCartDone,
      buyMode: state.colonyCartBuyMode,
      systemId: sysId === 'system_4a' ? 'system_4a' : 'system_2',
      stockRatio: state.stockRatio
    });

    const totalKitsNeeded = plan.kits.reduce((s, k) => s + k.needed, 0);
    const totalKitsDone = plan.kits.reduce((s, k) => s + k.done, 0);

    let remainingMatCost = 0;
    for (const m of plan.t1Materials) {
      if (!state.colonyCartChecked['t1:' + m.itemId]) {
        remainingMatCost += m.totalCost;
      }
    }
    const buildDisplayCost = plan.buildFeeCost + remainingMatCost;

    const cartHtml = `
      <div class="panel" style="margin-top:12px;">
        <div class="panel-head">
          <div>
            <h2>Kolonie-Erweiterung · Warenkorb</h2>
            <div class="muted" style="font-size:12px;">Fertig ${totalKitsDone} / ${totalKitsNeeded} · − / + zählt, was du schon gebaut/gekauft hast</div>
          </div>
          <label class="check-chip" style="margin:0;">
            <input id="col-cart-only-upgrade" type="checkbox"${state.colonyCartOnlyUpgrade ? ' checked' : ''} />
            <span>Nur Upgrade (Basis → Ziel)</span>
          </label>
        </div>

        <div class="col-cart-kits" style="margin-top:8px;">
          ${plan.kits.length === 0
            ? '<div class="muted">Keine offenen Bausätze in diesem Setup.</div>'
            : plan.kits.map((k) => `
              <div class="step-line" data-col-tip-kind="item" data-col-tip-id="${esc(k.itemId)}">
                <span style="${k.open === 0 ? 'opacity:0.55;text-decoration:line-through;' : ''}">${esc(k.label)}</span>
                <div class="col-counter">
                  <button type="button" class="btn-mini" data-cart-dec="${esc(k.itemId)}">−</button>
                  <span style="min-width:42px;text-align:center;">${k.done} / ${k.needed}</span>
                  <button type="button" class="btn-mini" data-cart-inc="${esc(k.itemId)}" data-cart-max="${k.needed}">+</button>
                  <select class="col-cart-mode" data-cart-mode="${esc(k.itemId)}" style="width:auto;padding:2px 6px;">
                    <option value="build"${!k.isBuy ? ' selected' : ''}>bauen</option>
                    <option value="buy"${k.isBuy ? ' selected' : ''}>kaufen</option>
                  </select>
                </div>
              </div>
            `).join('')}
        </div>

        <div class="hero-kpis" style="margin-top:10px;">
          <div class="kpi-box">
            <div class="kpi-label">Kaufen (Markt)</div>
            <div class="kpi-val amber">${fmtCr(plan.buyTotalCost)}</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-label">Bauen (Fabrik + offene Rohstoffe)</div>
            <div class="kpi-val">${fmtCr(buildDisplayCost)}</div>
            <div class="muted">Fabrik-Gebühr: ${fmtCr(plan.buildFeeCost)}</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-label">Bauzeit (Seriell)</div>
            <div class="kpi-val ice">${(plan.serialDurationSec / 3600).toFixed(1)} h</div>
            <div class="muted">${Math.round(plan.serialDurationSec / 60)} Min.</div>
          </div>
        </div>

        ${plan.refineryFeeNote > 0 ? `<div class="muted" style="font-size:12px;margin-top:6px;">Mining-Weg (Erz → Raffinerie): zusätzlich ${fmtCr(plan.refineryFeeNote)} Raffinerie-Gebühr (nicht in Bausumme)</div>` : ''}

        <div class="grid-2col" style="margin-top:10px;">
          <div>
            <h3>T1 · Rohstoffe (Markt)</h3>
            ${plan.t1Materials.length === 0 ? '<div class="muted">Keine offenen Rohstoffe.</div>' : plan.t1Materials.map((m) => {
              const checked = Boolean(state.colonyCartChecked['t1:' + m.itemId]);
              return `
                <div class="step-line" data-col-tip-kind="item" data-col-tip-id="${esc(m.itemId)}">
                  <label class="checkbox-label" style="margin:0;cursor:pointer;${checked ? 'opacity:0.5;text-decoration:line-through;' : ''}">
                    <input type="checkbox" class="col-cart-check" data-check-key="t1:${esc(m.itemId)}"${checked ? ' checked' : ''} />
                    <span>${esc(m.name)}</span>
                  </label>
                  <span>${fmtNum(m.qty)}</span>
                </div>
              `;
            }).join('')}
          </div>
          <div>
            <h3>T2/T3 · Zwischenprodukte</h3>
            ${plan.t2t3Intermediates.length === 0 ? '<div class="muted">Keine Zwischenprodukte.</div>' : plan.t2t3Intermediates.map((p) => {
              const checked = Boolean(state.colonyCartChecked['t2:' + p.itemId]);
              return `
                <div class="step-line" data-col-tip-kind="item" data-col-tip-id="${esc(p.itemId)}">
                  <label class="checkbox-label" style="margin:0;cursor:pointer;${checked ? 'opacity:0.5;text-decoration:line-through;' : ''}">
                    <input type="checkbox" class="col-cart-check" data-check-key="t2:${esc(p.itemId)}"${checked ? ' checked' : ''} />
                    <span>${esc(p.name)}</span>
                  </label>
                  <span>${fmtNum(p.qty)}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
        <div class="muted" style="font-size:11px;margin-top:8px;">Tipp: Halte <strong>Alt</strong> oder <strong>Shift</strong> und fahre über ein Gebäude, Erzeugnis oder Bauteil für Rezepte &amp; Kostenvergleich.</div>
      </div>
    `;

    container.innerHTML = occHtml + saveCompareHtml + cartHtml;

    // Bind events
    document.getElementById('btn-col-occ-suggest')?.addEventListener('click', () => {
      const res = Calc.suggestColonyOccupancy(counts, { boostActive: boost });
      state.colonyOccupancy = res.occupancy;
      saveState();
      if (typeof ctx.renderColony === 'function') ctx.renderColony(ctx);
      else renderColonyExtras(ctx);
    });

    document.getElementById('btn-col-occ-full')?.addEventListener('click', () => {
      state.colonyOccupancy = {};
      saveState();
      if (typeof ctx.renderColony === 'function') ctx.renderColony(ctx);
      else renderColonyExtras(ctx);
    });

    document.getElementById('btn-col-load-self35')?.addEventListener('click', () => {
      state.colonyCounts = { ...EXTRA_PRESETS.self35.counts };
      state.colonyOccupancy = {};
      saveState();
      if (typeof ctx.renderColony === 'function') ctx.renderColony(ctx);
    });

    document.getElementById('btn-col-copy-json')?.addEventListener('click', () => {
      const payload = JSON.stringify({ counts, occupancy: state.colonyOccupancy, systemId: sysId, boost }, null, 2);
      navigator.clipboard?.writeText(payload).catch(() => {});
      const fb = document.getElementById('col-occ-feedback');
      if (fb) fb.textContent = '✓ Kolonie-Setup als JSON in die Zwischenablage kopiert.';
    });

    document.getElementById('btn-col-copy-discord')?.addEventListener('click', () => {
      const md = buildDiscordMarkdown(counts, sim, sysId);
      navigator.clipboard?.writeText(md).catch(() => {});
      const fb = document.getElementById('col-occ-feedback');
      if (fb) fb.textContent = '✓ Kolonie-Setup als Discord-Markdown kopiert.';
    });

    container.querySelectorAll('[data-occ-dec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.occDec;
        const idx = Number(btn.dataset.occIdx);
        const curArr = (sim.instanceSlots[k] || []).slice();
        curArr[idx] = Math.max(0, (curArr[idx] || 0) - 1);
        state.colonyOccupancy[k] = curArr;
        saveState();
        if (typeof ctx.renderColony === 'function') ctx.renderColony(ctx);
      });
    });

    container.querySelectorAll('[data-occ-inc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.occInc;
        const idx = Number(btn.dataset.occIdx);
        const max = Number(btn.dataset.occMax || 12);
        const curArr = (sim.instanceSlots[k] || []).slice();
        curArr[idx] = Math.min(max, (curArr[idx] || 0) + 1);
        state.colonyOccupancy[k] = curArr;
        saveState();
        if (typeof ctx.renderColony === 'function') ctx.renderColony(ctx);
      });
    });

    document.getElementById('btn-col-save')?.addEventListener('click', () => {
      const nameInput = document.getElementById('col-save-name');
      const name = (nameInput ? nameInput.value : '').trim();
      if (!name) return;
      const list = (state.savedColonies || []).filter((s) => s.name !== name);
      list.unshift({ name, counts: { ...counts }, occupancy: JSON.parse(JSON.stringify(state.colonyOccupancy || {})) });
      state.savedColonies = list.slice(0, 20);
      saveState();
      renderColonyExtras(ctx);
    });

    document.getElementById('btn-col-import-json')?.addEventListener('click', () => {
      const raw = root.prompt('Kolonie-JSON hier einfügen:');
      if (!raw) return;
      try {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.counts && typeof parsed.counts === 'object') {
          state.colonyCounts = parsed.counts;
          state.colonyOccupancy = parsed.occupancy || {};
          saveState();
          if (typeof ctx.renderColony === 'function') ctx.renderColony(ctx);
        }
      } catch {}
    });

    container.querySelectorAll('[data-col-load-saved]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = (state.savedColonies || []).find((s) => s.name === btn.dataset.colLoadSaved);
        if (!found) return;
        state.colonyCounts = { ...found.counts };
        state.colonyOccupancy = JSON.parse(JSON.stringify(found.occupancy || {}));
        saveState();
        if (typeof ctx.renderColony === 'function') ctx.renderColony(ctx);
      });
    });

    container.querySelectorAll('[data-col-del-saved]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.savedColonies = (state.savedColonies || []).filter((s) => s.name !== btn.dataset.colDelSaved);
        saveState();
        renderColonyExtras(ctx);
      });
    });

    document.getElementById('col-compare-toggle')?.addEventListener('change', (e) => {
      state.colonyCompareVisible = e.target.checked;
      saveState();
      renderColonyExtras(ctx);
    });

    document.getElementById('col-compare-base')?.addEventListener('change', (e) => {
      state.colonyCompareBase = e.target.value;
      saveState();
      renderColonyExtras(ctx);
    });

    document.getElementById('col-cart-only-upgrade')?.addEventListener('change', (e) => {
      state.colonyCartOnlyUpgrade = e.target.checked;
      saveState();
      renderColonyExtras(ctx);
    });

    container.querySelectorAll('[data-cart-dec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.cartDec;
        state.colonyCartDone[id] = Math.max(0, (state.colonyCartDone[id] || 0) - 1);
        saveState();
        renderColonyExtras(ctx);
      });
    });

    container.querySelectorAll('[data-cart-inc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.cartInc;
        const max = Number(btn.dataset.cartMax || 99);
        state.colonyCartDone[id] = Math.min(max, (state.colonyCartDone[id] || 0) + 1);
        saveState();
        renderColonyExtras(ctx);
      });
    });

    container.querySelectorAll('[data-cart-mode]').forEach((sel) => {
      sel.addEventListener('change', () => {
        state.colonyCartBuyMode[sel.dataset.cartMode] = sel.value === 'buy';
        saveState();
        renderColonyExtras(ctx);
      });
    });

    container.querySelectorAll('.col-cart-check').forEach((cb) => {
      cb.addEventListener('change', () => {
        state.colonyCartChecked[cb.dataset.checkKey] = cb.checked;
        saveState();
        renderColonyExtras(ctx);
      });
    });
  }

  // 4. Alt / Shift Hover Infoboxen
  let tooltipEl = null;
  let modHeld = false;
  let lastHoverTarget = null;
  let lastMouse = { x: 0, y: 0 };

  function ensureTooltipEl() {
    if (tooltipEl) return tooltipEl;
    tooltipEl = document.createElement('div');
    tooltipEl.id = 'col-alt-tooltip';
    tooltipEl.style.cssText = 'position:fixed;z-index:9999;display:none;max-width:340px;padding:12px 14px;border-radius:12px;background:rgba(12,16,26,0.96);border:1px solid rgba(255,193,7,0.35);box-shadow:0 12px 32px rgba(0,0,0,0.65);backdrop-filter:blur(12px);color:#eef2ff;font-size:12px;pointer-events:none;line-height:1.45;';
    document.body.appendChild(tooltipEl);
    return tooltipEl;
  }

  function buildItemTooltipHtml(itemId) {
    const D = root.SPACE_GAME_DATA || {};
    const Calc = root.SpaceGameCalc;
    const it = (D.items || {})[itemId];
    if (!it || !Calc) return '';

    const buyPrice = Math.round(Calc.simulateMarketBuy(itemId, 1, 'system_2', 1.0, null, D).avgUnitPrice);
    const prodRecipes = (D.recipes || []).filter((r) => r.outputs && r.outputs[itemId]);
    const usedInRecipes = (D.recipes || []).filter((r) => r.inputs && r.inputs[itemId]).slice(0, 6);
    const tree = prodRecipes.length > 0 ? Calc.calculateCraftingTree(itemId, { qty: 1, facility: 'factory', systemId: 'system_2', useRefinery: false, valuationMode: 'buy' }, D) : null;

    const recipeRows = prodRecipes.slice(0, 3).map((r) => {
      const ins = Object.entries(r.inputs || {}).map(([k, q]) => `${q}× ${esc((D.items[k] && D.items[k].name) || k)}`).join(' + ');
      const outQ = r.outputs[itemId];
      return `<div style="margin-bottom:4px;">${ins} → <strong>${outQ}×</strong> <span class="muted">(${r.duration}s · ${esc((r.facilities || []).join('/'))})</span></div>`;
    }).join('');

    const usedHtml = usedInRecipes.length > 0
      ? `<div style="margin-top:6px;border-top:1px solid rgba(255,255,255,0.1);padding-top:6px;"><div class="muted" style="font-size:10px;text-transform:uppercase;">Verwendet für</div><div>${usedInRecipes.map((r) => esc(r.name)).join(' · ')}</div></div>`
      : '';

    const craftHtml = tree ? `
      <div style="margin-top:6px;border-top:1px solid rgba(255,255,255,0.1);padding-top:6px;">
        <div class="muted" style="font-size:10px;text-transform:uppercase;">Je 1 Stück</div>
        <div style="display:flex;justify-content:space-between;"><span>Rohstoffe (Markt):</span><strong>${fmtCr(tree.totalRawBuyCost)}</strong></div>
        <div style="display:flex;justify-content:space-between;"><span>Gebühren (Fabrik):</span><strong>${fmtCr(tree.totalCreditFees)}</strong></div>
        <div style="display:flex;justify-content:space-between;"><span>Herstellen gesamt:</span><strong style="color:var(--amber,#fbbf24);">${fmtCr(tree.totalCraftCost)}</strong></div>
        <div class="muted">Zeit: ${(tree.singleDurationSec / 60).toFixed(1)} Min.</div>
      </div>
    ` : '';

    return `
      <div style="font-weight:700;color:#fbbf24;font-size:14px;margin-bottom:4px;">${esc(it.name)}</div>
      ${recipeRows ? `<div class="muted" style="font-size:10px;text-transform:uppercase;margin-bottom:2px;">Rezept</div>${recipeRows}` : ''}
      ${usedHtml}
      ${craftHtml}
      <div style="margin-top:6px;border-top:1px solid rgba(255,255,255,0.1);padding-top:6px;display:flex;justify-content:space-between;">
        <span>Direkt kaufen (Markt):</span><strong style="color:#fbbf24;">${fmtCr(buyPrice)}</strong>
      </div>
    `;
  }

  function buildBuildingTooltipHtml(colKey) {
    const info = BUILDING_TOOLTIP_INFO[colKey];
    const itemId = COLONY_BUILDING_ITEMS[colKey];
    const D = root.SPACE_GAME_DATA || {};
    const Calc = root.SpaceGameCalc;
    if (!info) return '';

    const buyPrice = (itemId && Calc) ? Math.round(Calc.simulateMarketBuy(itemId, 1, 'system_2', 1.0, null, D).avgUnitPrice) : 0;
    const tree = (itemId && Calc) ? Calc.calculateCraftingTree(itemId, { qty: 1, facility: 'factory', systemId: 'system_2', useRefinery: false, valuationMode: 'buy' }, D) : null;

    return `
      <div style="font-weight:700;color:#fbbf24;font-size:14px;margin-bottom:2px;">${esc(COLONY_LABELS[colKey] || colKey)}</div>
      <div class="muted" style="margin-bottom:6px;">${info.slots > 0 ? `${info.slots} Plätze · ` : ''}Strom ${info.kw >= 0 ? '+' : ''}${info.kw} kW</div>
      <div class="muted" style="font-size:10px;text-transform:uppercase;">Wirkung</div>
      ${info.effects.map((e) => `<div>• ${esc(e)}</div>`).join('')}
      ${tree ? `
        <div style="margin-top:6px;border-top:1px solid rgba(255,255,255,0.1);padding-top:6px;">
          <div class="muted" style="font-size:10px;text-transform:uppercase;">Je 1 Bausatz</div>
          <div style="display:flex;justify-content:space-between;"><span>Rohstoffe (Markt):</span><strong>${fmtCr(tree.totalRawBuyCost)}</strong></div>
          <div style="display:flex;justify-content:space-between;"><span>Fabrik-Gebühr:</span><strong>${fmtCr(tree.totalCreditFees)}</strong></div>
          <div style="display:flex;justify-content:space-between;"><span>Herstellen gesamt:</span><strong style="color:#fbbf24;">${fmtCr(tree.totalCraftCost)}</strong></div>
          <div class="muted">Bauzeit: ${(tree.singleDurationSec / 60).toFixed(1)} Min.</div>
        </div>
      ` : ''}
      ${buyPrice > 0 ? `
        <div style="margin-top:6px;border-top:1px solid rgba(255,255,255,0.1);padding-top:6px;display:flex;justify-content:space-between;">
          <span>Direkt kaufen (Markt):</span><strong style="color:#fbbf24;">${fmtCr(buyPrice)}</strong>
        </div>
      ` : ''}
    `;
  }

  function buildResourceTooltipHtml(resId) {
    const D = root.SPACE_GAME_DATA || {};
    const Calc = root.SpaceGameCalc;
    const it = (D.items || {})[resId];
    const buyPrice = Calc ? Math.round(Calc.simulateMarketBuy(resId, 1, 'system_1', 1.0, null, D).avgUnitPrice) : 0;
    const src = RESOURCE_SOURCES[resId] || 'Kolonie-Produktion';
    return `
      <div style="font-weight:700;color:#fbbf24;font-size:14px;margin-bottom:4px;">${esc((it && it.name) || resId)}</div>
      <div class="muted" style="font-size:10px;text-transform:uppercase;">Hergestellt in</div>
      <div style="margin-bottom:6px;">${esc(src)}</div>
      <div style="border-top:1px solid rgba(255,255,255,0.1);padding-top:6px;display:flex;justify-content:space-between;">
        <span>Direkt kaufen (Markt):</span><strong style="color:#fbbf24;">${fmtCr(buyPrice)}</strong>
      </div>
    `;
  }

  function updateTooltipDisplay() {
    const el = ensureTooltipEl();
    if (!modHeld || !lastHoverTarget) {
      el.style.display = 'none';
      return;
    }
    const kind = lastHoverTarget.getAttribute('data-col-tip-kind');
    const id = lastHoverTarget.getAttribute('data-col-tip-id');
    let html = '';
    if (kind === 'building') html = buildBuildingTooltipHtml(id);
    else if (kind === 'item') html = buildItemTooltipHtml(id);
    else if (kind === 'resource') html = buildResourceTooltipHtml(id);

    if (!html) {
      el.style.display = 'none';
      return;
    }
    el.innerHTML = html;
    el.style.display = 'block';
    const x = Math.min(window.innerWidth - 360, lastMouse.x + 16);
    const y = Math.min(window.innerHeight - el.offsetHeight - 16, lastMouse.y + 16);
    el.style.left = Math.max(8, x) + 'px';
    el.style.top = Math.max(8, y) + 'px';
  }

  function initColonyTooltips() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Alt' || e.key === 'Shift') {
        modHeld = true;
        updateTooltipDisplay();
      }
    });
    document.addEventListener('keyup', (e) => {
      if (!e.altKey && !e.shiftKey) {
        modHeld = false;
        updateTooltipDisplay();
      }
    });
    window.addEventListener('blur', () => {
      modHeld = false;
      updateTooltipDisplay();
    });
    document.addEventListener('mousemove', (e) => {
      lastMouse = { x: e.clientX, y: e.clientY };
      modHeld = e.altKey || e.shiftKey;
      lastHoverTarget = e.target && e.target.closest ? e.target.closest('[data-col-tip-kind]') : null;
      updateTooltipDisplay();
    });
  }

  initColonyTooltips();

  root.SpaceGameColonyExtraUI = {
    renderColonyExtras
  };
})(window);

// Multibox-Flotten-Rechner (1-3 Accounts) für Mining-Logistik & 3er-Kampf-Squads
(function (root) {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtNum(val) {
    const n = Number(val || 0);
    return Number.isFinite(n) ? n.toLocaleString('de-DE') : '0';
  }

  function fmtCr(val) {
    return fmtNum(Math.round(Number(val || 0))) + ' Cr';
  }

  function getDefaultConfig(Calc) {
    const presets = Calc && typeof Calc.getMultiboxPresets === 'function' ? Calc.getMultiboxPresets() : [];
    const first = presets[0];
    return {
      presetId: first ? first.id : 'start_minmax',
      mode: first ? first.mode : 'mining',
      systemId: 'system_1',
      stockRatio: 1.0,
      oreId: 'ore_iron_nickel',
      distAu: 2.5,
      useRefinery: true,
      combatSiteId: '',
      accounts: first
        ? first.accounts.map((a) => ({ ...a }))
        : [
            { enabled: true, role: 'miner', shipId: 'hull_sr6', laserCount: 2, laserTier: 1, cargoCapacity: 200 },
            { enabled: true, role: 'miner', shipId: 'hull_sr6', laserCount: 2, laserTier: 1, cargoCapacity: 200 },
            { enabled: true, role: 'hauler', shipId: 'hull_rts42', laserCount: 0, laserTier: 1, cargoCapacity: 2010 }
          ]
    };
  }

  function ensureConfig(ctx) {
    const state = ctx.state;
    const Calc = root.SpaceGameCalc;
    if (!state.multiboxConfig || !Array.isArray(state.multiboxConfig.accounts) || state.multiboxConfig.accounts.length < 3) {
      state.multiboxConfig = getDefaultConfig(Calc);
    }
    state.multiboxConfig.accounts[0].enabled = true;
    return state.multiboxConfig;
  }

  function renderMultibox(ctx) {
    const container = document.getElementById('multibox-content');
    if (!container) return;

    const Calc = root.SpaceGameCalc;
    const D = root.SPACE_GAME_DATA || (Calc && typeof Calc.getData === 'function' ? Calc.getData() : null) || {};
    if (!Calc || typeof Calc.simulateMultiboxFleet !== 'function') {
      container.innerHTML = '<div class="panel"><div class="muted">Multibox-Rechner wird geladen...</div></div>';
      return;
    }

    const cfg = ensureConfig(ctx);
    const presets = Calc.getMultiboxPresets();
    const sim = Calc.simulateMultiboxFleet(cfg, D);
    const systemsList = Object.values(D.systems || {});
    const ores = [
      { id: 'ore_iron_nickel', name: 'Eisen-Nickel-Erz (40 m³)' },
      { id: 'ore_carbon_chondrite', name: 'Kohlenstoff-Chondrit (40 m³)' },
      { id: 'ore_silicate', name: 'Silikatgestein (60 m³)' },
      { id: 'ore_comet_ice', name: 'Kometeneis (20 m³)' }
    ];
    const combatSites = D.combatSites || [];
    if (!cfg.combatSiteId && combatSites.length > 0) {
      cfg.combatSiteId = combatSites[0].id;
    }

    const presetButtons = presets.map((p) => {
      const activeCls = cfg.presetId === p.id ? ' active' : '';
      return `<button type="button" class="btn-mini mb-preset-btn${activeCls}" data-preset-id="${esc(p.id)}" title="${esc(p.desc)}">${esc(p.name)}</button>`;
    }).join('');

    const accountCardsHtml = cfg.accounts.map((acc, idx) => {
      const isLeader = idx === 0;
      const enabled = isLeader || acc.enabled !== false;
      const ship = (D.ships || []).find((s) => s.id === acc.shipId) || (D.ships && D.ships[0]) || { id: 'hull_sr6', name: 'Maulwurf', cargoCapacity: 200, slots: { high: [1, 2] } };
      const highSlots = ship.slots && Array.isArray(ship.slots.high) ? ship.slots.high.length : 2;
      const bd = (sim.accountBreakdown || []).find((b) => b.accountNo === idx + 1);

      const shipOptions = (D.ships || []).map((s) => {
        const sel = s.id === ship.id ? ' selected' : '';
        return `<option value="${esc(s.id)}"${sel}>${esc(s.name)} (${fmtNum(s.cargoCapacity)} m³)</option>`;
      }).join('');

      const roleOptions = [
        { id: 'miner', label: '⛏️ Miner' },
        { id: 'hauler', label: '📦 Hauler / Transporter' },
        { id: 'combat', label: '⚔️ Kampf / Eskorte' }
      ].map((r) => `<option value="${r.id}"${acc.role === r.id ? ' selected' : ''}>${r.label}</option>`).join('');

      let statBadge = '<span class="tag">Inaktiv (2er-Setup)</span>';
      if (enabled && bd) {
        if (sim.mode === 'combat') {
          statBadge = `<span class="tag good">${fmtNum(bd.dps)} DPS · ${fmtNum(bd.ehp)} EHP</span>`;
        } else if (bd.role === 'miner') {
          statBadge = `<span class="tag good">${fmtNum(bd.m3PerMin)} m³/min (${bd.lasers}× T${bd.tier})</span>`;
        } else if (bd.role === 'hauler') {
          statBadge = `<span class="tag warn">${fmtNum(bd.cargo)} m³ · ${bd.roundTripMin} Min/Tour</span>`;
        } else {
          statBadge = `<span class="tag">Eskorte · ${fmtNum(bd.cargo)} m³</span>`;
        }
      }

      return `
        <div class="panel mb-account-card${enabled ? '' : ' mb-disabled'}" data-acc-idx="${idx}" style="margin-bottom:0;${enabled ? '' : 'opacity:0.55;'}">
          <div class="panel-head" style="margin-bottom:8px;">
            <div>
              <strong>Account ${idx + 1}${isLeader ? ' (Leader)' : ''}</strong>
              <div class="muted" style="font-size:11px;">${isLeader ? 'Haupt-Account / Solo-Referenz' : 'Optionaler Multibox-Slot'}</div>
            </div>
            ${isLeader
              ? '<span class="badge green">Aktiv</span>'
              : `<label class="checkbox-label" style="margin:0;cursor:pointer;"><input type="checkbox" class="mb-acc-enable" data-acc-idx="${idx}"${enabled ? ' checked' : ''} /><span>Aktiv</span></label>`}
          </div>
          <div style="margin-bottom:8px;">${statBadge}</div>
          <div class="field-group" style="margin-bottom:8px;">
            <label>Rolle</label>
            <select class="mb-acc-role" data-acc-idx="${idx}"${enabled ? '' : ' disabled'}>${roleOptions}</select>
          </div>
          <div class="field-group" style="margin-bottom:8px;">
            <label>Schiff</label>
            <select class="mb-acc-ship" data-acc-idx="${idx}"${enabled ? '' : ' disabled'}>${shipOptions}</select>
          </div>
          <div class="grid-2col" style="gap:8px;">
            <div class="field-group" style="margin-bottom:0;">
              <label>${acc.role === 'combat' ? 'Waffen' : 'Laser'} (max. ${highSlots})</label>
              <input type="number" class="mb-acc-lasers" data-acc-idx="${idx}" min="0" max="${Math.max(0, highSlots)}" value="${Math.min(highSlots, Number(acc.laserCount || 0))}"${enabled && acc.role !== 'hauler' ? '' : ' disabled'} />
            </div>
            <div class="field-group" style="margin-bottom:0;">
              <label>Stufe</label>
              <select class="mb-acc-tier" data-acc-idx="${idx}"${enabled && acc.role !== 'hauler' ? '' : ' disabled'}>
                <option value="1"${Number(acc.laserTier || 1) === 1 ? ' selected' : ''}>Stufe I</option>
                <option value="2"${Number(acc.laserTier || 1) >= 2 ? ' selected' : ''}>Stufe II</option>
              </select>
            </div>
          </div>
          <div class="field-group" style="margin-top:8px;margin-bottom:0;">
            <label>Frachtraum (m³)</label>
            <input type="number" class="mb-acc-cargo" data-acc-idx="${idx}" min="10" max="50000" step="10" value="${Number(acc.cargoCapacity || ship.cargoCapacity || 120)}"${enabled ? '' : ' disabled'} />
          </div>
        </div>
      `;
    }).join('');

    let kpiHtml = '';
    if (sim.mode === 'mining') {
      const syncBadge = sim.haulerCount === 0
        ? '<span class="badge warn">Kein Hauler (Miner müssen selbst warpen)</span>'
        : (sim.zeroDowntime
            ? `<span class="badge green">✓ Zero-Downtime (${sim.haulerUtilizationPct} % Hauler-Last)</span>`
            : `<span class="badge red">⚠️ Hauler-Engpass (${sim.haulerUtilizationPct} % Last)</span>`);

      kpiHtml = `
        <div class="panel" style="margin-bottom:14px;">
          <div class="panel-head">
            <div>
              <h2>Mining &amp; Logistik-Auswertung (${esc(sim.systemName)} · ${esc(sim.oreName)})</h2>
              <div class="muted">${sim.activeCount} aktive Accounts (${sim.minerCount}× Miner, ${sim.haulerCount}× Hauler) · Aufwand: <strong>${esc(sim.haulerCount > 0 ? 'Entspannt (Container-Abholung)' : 'Manuelles Warpen')}</strong></div>
            </div>
            ${syncBadge}
          </div>
          <div class="hero-kpis" style="margin-top:10px;">
            <div class="kpi-box">
              <div class="kpi-label">Flotten-Ertrag / Stunde</div>
              <div class="kpi-val">${esc(fmtCr(sim.fleetCrPerHour))}</div>
              <div class="kpi-sub">${esc(fmtCr(sim.perAccountCrPerHour))} pro Account · Warpkosten: -${esc(fmtCr(sim.warpCostPerHour))}/h</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">Vorteil vs. Solo-Spiel</div>
              <div class="kpi-val">${fmtNum(sim.efficiencyMultiplier)}×</div>
              <div class="kpi-sub">Solo-Referenz (1× Miner): ${esc(fmtCr(sim.soloCrPerHour))}/h</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">Effektiver Durchsatz</div>
              <div class="kpi-val">${fmtNum(sim.effectiveM3PerMin)} m³/min</div>
              <div class="kpi-sub">Miner-Rohleistung: ${fmtNum(sim.minerTotalM3PerMin)} m³/min</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">Hauler-Kapazität</div>
              <div class="kpi-val">${sim.haulerCount > 0 ? fmtNum(sim.haulerThroughputM3PerMin) + ' m³/min' : '—'}</div>
              <div class="kpi-sub">${sim.haulerCount > 0 ? fmtNum(sim.totalHaulerCargo) + ' m³ Flotten-Frachtraum' : 'Kein dedizierter Hauler aktiv'}</div>
            </div>
          </div>
        </div>
      `;
    } else {
      const dreadBadge = sim.dreadnoughtReady
        ? '<span class="badge green">✓ Dreadnought-Ready (Austrini / Wolf 359 / Luytens)</span>'
        : '<span class="badge warn">⚠️ Unter Richtwert (Empfohlen: ≥ 900 DPS &amp; ≥ 30.000 EHP)</span>';

      kpiHtml = `
        <div class="panel" style="margin-bottom:14px;">
          <div class="panel-head">
            <div>
              <h2>3er-Kampf-Squad Auswertung (${esc(sim.siteName)})</h2>
              <div class="muted">${sim.activeCount} aktive Kampfschiffe · Aufwand: <strong>${esc(sim.effortLabel)}</strong></div>
            </div>
            ${dreadBadge}
          </div>
          <div class="hero-kpis" style="margin-top:10px;">
            <div class="kpi-box">
              <div class="kpi-label">Gesamt-DPS &amp; EHP</div>
              <div class="kpi-val">${fmtNum(sim.totalDps)} DPS</div>
              <div class="kpi-sub">Flotten-Tank: ${fmtNum(sim.totalEhp)} EHP</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">Clear-Zeit vs. Solo</div>
              <div class="kpi-val">${fmtNum(sim.fleetClearMin)} Min.</div>
              <div class="kpi-sub">Solo: ${fmtNum(sim.soloClearMin)} Min. (+${fmtNum(sim.speedGainPct)} % schneller)</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">Flotten-Ertrag / Stunde</div>
              <div class="kpi-val">${esc(fmtCr(sim.fleetCrPerHour))}</div>
              <div class="kpi-sub">${esc(fmtCr(sim.perAccountCrPerHour))} pro Account (Solo: ${esc(fmtCr(sim.soloCrPerHour))}/h)</div>
            </div>
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="panel" style="margin-bottom:14px;">
        <div class="panel-head">
          <div>
            <h2>Multibox-Flotte (Bis zu 3 Accounts · MinMax-Planer)</h2>
            <div class="muted">Vom Entwickler ausdrücklich erlaubt &amp; gewünscht: Plane deine 2er- oder 3er-Flotte für Mining-Logistik oder 3-Piloten-Kampfgebiete.</div>
          </div>
          <span class="badge green">Bis 3 Accounts</span>
        </div>

        <div style="margin-top:10px;">
          <div class="muted" style="font-size:12px;margin-bottom:6px;">Schnell-Presets laden:</div>
          <div class="btn-group" style="flex-wrap:wrap;gap:6px;">${presetButtons}</div>
        </div>

        <div class="btn-group" style="margin-top:12px;gap:8px;">
          <button type="button" id="mb-mode-mining" class="btn-mini${cfg.mode === 'mining' ? ' accent-btn' : ''}">⛏️ Mining &amp; Logistik</button>
          <button type="button" id="mb-mode-combat" class="btn-mini${cfg.mode === 'combat' ? ' accent-btn' : ''}">⚔️ 3er-Kampf-Squad</button>
        </div>

        <div class="grid-3col" style="margin-top:12px;align-items:end;">
          <div class="field-group">
            <label for="mb-system">System</label>
            <select id="mb-system">
              ${systemsList.map((s) => `<option value="${esc(s.id)}"${s.id === cfg.systemId ? ' selected' : ''}>${esc(s.name)}</option>`).join('')}
            </select>
          </div>
          ${cfg.mode === 'mining' ? `
            <div class="field-group">
              <label for="mb-ore">Ziel-Erz</label>
              <select id="mb-ore">
                ${ores.map((o) => `<option value="${esc(o.id)}"${o.id === cfg.oreId ? ' selected' : ''}>${esc(o.name)}</option>`).join('')}
              </select>
            </div>
            <div class="field-group">
              <label for="mb-dist-au">Gürtel-Distanz (AU)</label>
              <input id="mb-dist-au" type="number" min="0.5" max="25" step="0.5" value="${Number(cfg.distAu || 2.5)}" />
            </div>
          ` : `
            <div class="field-group" style="grid-column:span 2;">
              <label for="mb-combat-site">Ziel-Kampfgebiet</label>
              <select id="mb-combat-site">
                ${combatSites.map((cs) => `<option value="${esc(cs.id)}"${cs.id === cfg.combatSiteId ? ' selected' : ''}>${esc(cs.systemName || cs.systemId)} · ${esc(cs.name)}</option>`).join('')}
              </select>
            </div>
          `}
        </div>
        ${cfg.mode === 'mining' ? `
          <label class="checkbox-label" style="margin-top:6px;">
            <input id="mb-use-refinery" type="checkbox"${cfg.useRefinery !== false ? ' checked' : ''} />
            <span>Erze in der Stations-Raffinerie (90 %) veredeln statt roh verkaufen</span>
          </label>
        ` : ''}
      </div>

      <div class="grid-3col" style="gap:12px;margin-bottom:14px;">
        ${accountCardsHtml}
      </div>

      ${kpiHtml}

      <div class="panel">
        <div class="panel-head">
          <div>
            <h2>Warum Multiboxing effektiver ist (MinMax-Guide)</h2>
            <div class="muted">Ehrliche Übersicht: Wo 2–3 Accounts dem Solo-Spiel überlegen sind — und wie hoch der Steuerungsaufwand ausfällt.</div>
          </div>
          <span class="badge">MinMax · Tipps</span>
        </div>
        <div class="grid-2col" style="gap:10px;margin-top:10px;">
          <div class="act-card">
            <div class="act-head"><strong>1. Zero-Downtime (Container-Trick)</strong><span class="tag good">+35–55 % Ertrag</span></div>
            <p class="muted" style="margin:6px 0 0;">Miner bleiben dauerhaft im Asteroidengürtel und werfen Erze ins All/Container ab. Ein dedizierter Hauler (z. B. <em>Argonaut</em> mit -50 % Warpkosten &amp; 2.010 m³) pendelt zur Station — keine Laser-Unterbrechung.</p>
          </div>
          <div class="act-card">
            <div class="act-head"><strong>2. Spezialisierung statt Kompromiss</strong><span class="tag good">Reine Rollen</span></div>
            <p class="muted" style="margin:6px 0 0;">Solo-Allrounder müssen CPU &amp; Netz zwischen Lasern, Frachtraum und Antrieb aufteilen. Im Multibox nutzt jeder Account das beste Spezialschiff (<em>Maulwurf/Armadillo</em>, <em>Argonaut/GX3</em>, <em>Moskva</em>).</p>
          </div>
          <div class="act-card">
            <div class="act-head"><strong>3. 3-Piloten-Endgame &amp; Notfall-Backup</strong><span class="tag">Austrini · Wolf 359</span></div>
            <p class="muted" style="margin:6px 0 0;">Schwere Alien-Zonen &amp; Dreadnoughts sind auf 3 Piloten ausgelegt. Zudem können sich Schiffe der eigenen Flotte per <code>1 kWh</code> Energie-Transfer oder Warp-Reparaturmodul gegenseitig aus einem Blackout retten.</p>
          </div>
          <div class="act-card">
            <div class="act-head"><strong>4. Ehrliche Aufwand-Einschätzung</strong><span class="tag warn">Entspannt vs. Hardcore</span></div>
            <p class="muted" style="margin:6px 0 0;"><strong>Mining + Hauler</strong> ist sehr entspannt (Container alle paar Minuten abholen). <strong>3× Kampf gleichzeitig</strong> erfordert aktives Mikromanagement und Zielwechsel — echtes Hardcore-MinMaxing.</p>
          </div>
        </div>
      </div>
    `;

    // Bind events
    container.querySelectorAll('.mb-preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.getAttribute('data-preset-id');
        const found = presets.find((p) => p.id === pid);
        if (!found) return;
        cfg.presetId = found.id;
        cfg.mode = found.mode;
        cfg.accounts = found.accounts.map((a) => ({ ...a }));
        ctx.saveState();
        renderMultibox(ctx);
      });
    });

    const btnMining = document.getElementById('mb-mode-mining');
    const btnCombat = document.getElementById('mb-mode-combat');
    if (btnMining) {
      btnMining.addEventListener('click', () => {
        cfg.mode = 'mining';
        ctx.saveState();
        renderMultibox(ctx);
      });
    }
    if (btnCombat) {
      btnCombat.addEventListener('click', () => {
        cfg.mode = 'combat';
        ctx.saveState();
        renderMultibox(ctx);
      });
    }

    const sysSel = document.getElementById('mb-system');
    if (sysSel) {
      sysSel.addEventListener('change', () => {
        cfg.systemId = sysSel.value;
        ctx.saveState();
        renderMultibox(ctx);
      });
    }
    const oreSel = document.getElementById('mb-ore');
    if (oreSel) {
      oreSel.addEventListener('change', () => {
        cfg.oreId = oreSel.value;
        ctx.saveState();
        renderMultibox(ctx);
      });
    }
    const distIn = document.getElementById('mb-dist-au');
    if (distIn) {
      distIn.addEventListener('change', () => {
        cfg.distAu = Math.max(0.5, Number(distIn.value || 2.5));
        ctx.saveState();
        renderMultibox(ctx);
      });
    }
    const refCb = document.getElementById('mb-use-refinery');
    if (refCb) {
      refCb.addEventListener('change', () => {
        cfg.useRefinery = refCb.checked;
        ctx.saveState();
        renderMultibox(ctx);
      });
    }
    const siteSel = document.getElementById('mb-combat-site');
    if (siteSel) {
      siteSel.addEventListener('change', () => {
        cfg.combatSiteId = siteSel.value;
        ctx.saveState();
        renderMultibox(ctx);
      });
    }

    container.querySelectorAll('.mb-acc-enable').forEach((el) => {
      el.addEventListener('change', () => {
        const idx = Number(el.getAttribute('data-acc-idx'));
        if (idx > 0 && cfg.accounts[idx]) {
          cfg.accounts[idx].enabled = el.checked;
          cfg.presetId = '';
          ctx.saveState();
          renderMultibox(ctx);
        }
      });
    });

    container.querySelectorAll('.mb-acc-role').forEach((el) => {
      el.addEventListener('change', () => {
        const idx = Number(el.getAttribute('data-acc-idx'));
        if (cfg.accounts[idx]) {
          cfg.accounts[idx].role = el.value;
          cfg.presetId = '';
          ctx.saveState();
          renderMultibox(ctx);
        }
      });
    });

    container.querySelectorAll('.mb-acc-ship').forEach((el) => {
      el.addEventListener('change', () => {
        const idx = Number(el.getAttribute('data-acc-idx'));
        const ship = (D.ships || []).find((s) => s.id === el.value);
        if (cfg.accounts[idx] && ship) {
          cfg.accounts[idx].shipId = ship.id;
          cfg.accounts[idx].cargoCapacity = ship.cargoCapacity || 120;
          const highSlots = ship.slots && Array.isArray(ship.slots.high) ? ship.slots.high.length : 2;
          cfg.accounts[idx].laserCount = cfg.accounts[idx].role === 'hauler' ? 0 : highSlots;
          cfg.presetId = '';
          ctx.saveState();
          renderMultibox(ctx);
        }
      });
    });

    container.querySelectorAll('.mb-acc-lasers').forEach((el) => {
      el.addEventListener('change', () => {
        const idx = Number(el.getAttribute('data-acc-idx'));
        if (cfg.accounts[idx]) {
          cfg.accounts[idx].laserCount = Math.max(0, Number(el.value || 0));
          cfg.presetId = '';
          ctx.saveState();
          renderMultibox(ctx);
        }
      });
    });

    container.querySelectorAll('.mb-acc-tier').forEach((el) => {
      el.addEventListener('change', () => {
        const idx = Number(el.getAttribute('data-acc-idx'));
        if (cfg.accounts[idx]) {
          cfg.accounts[idx].laserTier = Number(el.value || 1);
          cfg.presetId = '';
          ctx.saveState();
          renderMultibox(ctx);
        }
      });
    });

    container.querySelectorAll('.mb-acc-cargo').forEach((el) => {
      el.addEventListener('change', () => {
        const idx = Number(el.getAttribute('data-acc-idx'));
        if (cfg.accounts[idx]) {
          cfg.accounts[idx].cargoCapacity = Math.max(10, Number(el.value || 120));
          cfg.presetId = '';
          ctx.saveState();
          renderMultibox(ctx);
        }
      });
    });
  }

  function initMultiboxUI(ctx) {
    renderMultibox(ctx);
  }

  root.SpaceGameMultiboxUI = {
    initMultiboxUI,
    renderMultibox
  };
})(window);

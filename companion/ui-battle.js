/* SPACE GAME Credit Companion - Pocket Battle Minigame (Offline, Local Top List) */
(function (root) {
  'use strict';

  const DATA = root.SpaceGameData || { ships: [] };

  const SHIP_SPRITES = {
    hull_starter_utility: 'ships/pixel_starter.png',
    hull_allrounder: 'ships/pixel_allrounder.png',
    hull_miner: 'ships/pixel_miner.png',
    hull_combat: 'ships/pixel_combat.png',
    hull_hauler: 'ships/pixel_hauler.png',
    hull_luxus: 'ships/pixel_luxus.png'
  };

  // Balanced base combat profiles so every ship has a fair, tactical shot
  const SHIP_PROFILES = {
    hull_starter_utility: { hull: 115, shield: 85, energy: 100, atk: 24, speed: 12, trait: 'Wendiger Starter' },
    hull_allrounder: { hull: 120, shield: 95, energy: 100, atk: 26, speed: 15, trait: 'Allrounder-Korvette' },
    hull_miner: { hull: 140, shield: 90, energy: 95, atk: 23, speed: 9, trait: 'Gepanzerter Miner' },
    hull_combat: { hull: 125, shield: 90, energy: 105, atk: 28, speed: 13, trait: 'Gefechts-Fregatte' },
    hull_hauler: { hull: 150, shield: 85, energy: 95, atk: 22, speed: 8, trait: 'Schwerer Frachter' },
    hull_luxus: { hull: 115, shield: 110, energy: 115, atk: 25, speed: 14, trait: 'Hightech-Kreuzer' }
  };

  const ENEMY_PREFIXES = [
    'Piraten', 'Syndikat', 'Schrott', 'Gürtel', 'Kopfgeld', 'Sektor', 'Outlaw', 'Vanguard'
  ];

  const ENEMY_TINTS = [
    'hue-rotate(25deg) saturate(1.15)',
    'hue-rotate(-35deg) saturate(1.1)',
    'hue-rotate(140deg) saturate(1.05)',
    'hue-rotate(210deg) saturate(1.15)',
    'sepia(0.35) saturate(1.2)'
  ];

  let battle = null;
  let busyTurn = false;

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function randInt(lo, hi) {
    return Math.floor(Math.random() * (hi - lo + 1)) + lo;
  }

  function getShipMeta(shipId) {
    const s = (DATA.ships || []).find((x) => x.id === shipId) || (DATA.ships || [])[0] || { id: 'hull_allrounder', name: 'Weasel' };
    const prof = SHIP_PROFILES[s.id] || SHIP_PROFILES.hull_allrounder;
    const sprite = SHIP_SPRITES[s.id] || 'ships/pixel_allrounder.png';
    return { ...s, ...prof, sprite };
  }

  function createPlayerFighter(shipId) {
    const m = getShipMeta(shipId);
    return {
      shipId: m.id,
      name: m.name,
      sprite: m.sprite,
      trait: m.trait,
      maxHull: m.hull,
      hull: m.hull,
      maxShield: m.shield,
      shield: m.shield,
      maxEnergy: m.energy,
      energy: m.energy,
      atk: m.atk,
      speed: m.speed,
      dmgMult: 1.0,
      overloadCd: 0,
      shielded: false,
      evadeBoost: false,
      critBoost: false
    };
  }

  function createBalancedEnemy(player, streak) {
    const ships = DATA.ships && DATA.ships.length ? DATA.ships : [{ id: 'weasel', name: 'Weasel' }];
    const pick = ships[randInt(0, ships.length - 1)];
    const m = getShipMeta(pick.id);
    // Fair balanced scaling: starts ~92% of player base power, gently rises up to ~106% on high streaks
    const scale = clamp(0.92 + Math.min(streak, 10) * 0.014, 0.92, 1.06);
    const prefix = ENEMY_PREFIXES[randInt(0, ENEMY_PREFIXES.length - 1)];
    const tint = ENEMY_TINTS[randInt(0, ENEMY_TINTS.length - 1)];

    const maxHull = Math.round(m.hull * scale);
    const maxShield = Math.round(m.shield * scale);
    const atk = Math.round(m.atk * scale);

    return {
      shipId: m.id,
      name: `${prefix}-${m.name}`,
      baseName: m.name,
      sprite: m.sprite,
      tint,
      maxHull,
      hull: maxHull,
      maxShield,
      shield: maxShield,
      atk,
      speed: m.speed,
      charging: false,
      shielded: false
    };
  }

  function startNewRun(shipId) {
    const chosenId = shipId || 'weasel';
    const player = createPlayerFighter(chosenId);
    const enemy = createBalancedEnemy(player, 0);
    battle = {
      phase: 'fighting', // 'fighting' | 'victory_pick' | 'defeat'
      streak: 0,
      turn: 1,
      player,
      enemy,
      upgradeChoices: [],
      logs: [`Ein wilder ${enemy.name} taucht auf dem Scanner auf!`]
    };
  }

  function pushLog(msg) {
    if (!battle) return;
    battle.logs.push(msg);
    if (battle.logs.length > 4) battle.logs = battle.logs.slice(-4);
  }

  function applyDamage(target, rawDmg, shieldBypassRatio) {
    let dmg = Math.max(1, Math.round(rawDmg));
    if (target.shielded) dmg = Math.max(1, Math.round(dmg * 0.45));
    const bypass = Math.round(dmg * (shieldBypassRatio || 0));
    const toShieldPool = dmg - bypass;

    let shieldDmg = 0;
    let hullDmg = bypass;
    if (target.shield > 0) {
      shieldDmg = Math.min(target.shield, toShieldPool);
      target.shield -= shieldDmg;
      hullDmg += (toShieldPool - shieldDmg);
    } else {
      hullDmg += toShieldPool;
    }
    target.hull = Math.max(0, target.hull - hullDmg);
    return { total: shieldDmg + hullDmg, shieldDmg, hullDmg };
  }

  function triggerFx(kind) {
    const arena = document.getElementById('battle-arena');
    if (!arena) return;
    arena.classList.remove('fx-player-atk', 'fx-enemy-atk', 'fx-shield');
    void arena.offsetWidth;
    if (kind === 'player') arena.classList.add('fx-player-atk');
    else if (kind === 'enemy') arena.classList.add('fx-enemy-atk');
    else if (kind === 'shield') arena.classList.add('fx-shield');
  }

  function recordStreakToLeaderboard(ctx) {
    if (!battle || battle.streak <= 0) return;
    const { state, saveState } = ctx;
    if (!Array.isArray(state.battleLeaderboard)) state.battleLeaderboard = [];
    const pilot = (state.battlePilotName || 'Quiq Pilot').trim() || 'Quiq Pilot';
    state.battleLeaderboard.push({
      pilot,
      shipId: battle.player.shipId,
      shipName: battle.player.name,
      streak: battle.streak,
      ts: Date.now()
    });
    state.battleLeaderboard.sort((a, b) => (b.streak - a.streak) || (b.ts - a.ts));
    state.battleLeaderboard = state.battleLeaderboard.slice(0, 10);
    saveState();
  }

  function buildVictoryUpgrades() {
    return [
      { id: 'repair', label: '🛡️ +45 % Schild & +25 % Hülle reparieren', desc: 'Stellt sofort Verteidigung für den nächsten Kampf her.' },
      { id: 'damage', label: '⚡ +15 % Waffenschaden (Run-Bonus)', desc: 'Erhöht dauerhaft deinen Schaden in dieser Serie.' },
      { id: 'energy', label: '🔋 +35 Max-Energie & voll aufladen', desc: 'Mehr Reserven für Überladungen und Taktik.' }
    ];
  }

  function executeEnemyTurn(ctx) {
    if (!battle || battle.phase !== 'fighting') return;
    const p = battle.player;
    const e = battle.enemy;

    e.shielded = false;

    if (e.charging) {
      e.charging = false;
      const dodged = p.evadeBoost && Math.random() < 0.45;
      if (dodged) {
        triggerFx('shield');
        pushLog(`${p.name} weicht der überladenen Salve von ${e.name} komplett aus!`);
      } else {
        const raw = e.atk * 1.55 * (0.94 + Math.random() * 0.14);
        const hit = applyDamage(p, raw, 0.2);
        triggerFx('enemy');
        pushLog(`${e.name} feuert Überladung! −${hit.total} Schaden${p.shielded ? ' (abgewehrt!)' : ''}.`);
      }
    } else {
      const roll = Math.random();
      if (roll < 0.24 && e.hull < e.maxHull * 0.85) {
        e.charging = true;
        pushLog(`⚠ ${e.name} lädt seine Hauptgeschütze für nächste Runde!`);
      } else if (roll < 0.40 && e.shield < e.maxShield * 0.5) {
        e.shielded = true;
        const gain = Math.round(e.maxShield * 0.22);
        e.shield = Math.min(e.maxShield, e.shield + gain);
        pushLog(`${e.name} aktiviert Schild-Booster (+${gain} Schild).`);
      } else {
        const dodged = p.evadeBoost && Math.random() < 0.35;
        if (dodged) {
          triggerFx('shield');
          pushLog(`${p.name} manövriert geschickt und weicht aus!`);
        } else {
          const raw = e.atk * (0.9 + Math.random() * 0.2);
          const hit = applyDamage(p, raw, 0);
          triggerFx('enemy');
          pushLog(`${e.name} trifft mit Laser (−${hit.total} Schaden).`);
        }
      }
    }

    p.shielded = false;
    p.evadeBoost = false;
    p.energy = Math.min(p.maxEnergy, p.energy + 8);
    if (p.overloadCd > 0) p.overloadCd -= 1;

    if (p.hull <= 0) {
      battle.phase = 'defeat';
      pushLog(`💥 ${p.name} wurde zerstört! Erreichte Win Streak: ${battle.streak}.`);
      recordStreakToLeaderboard(ctx);
    } else {
      battle.turn += 1;
    }
  }

  function handlePlayerMove(moveId, ctx) {
    if (!battle || battle.phase !== 'fighting' || busyTurn) return;
    const p = battle.player;
    const e = battle.enemy;

    p.shielded = false;
    p.evadeBoost = false;

    if (moveId === 'primary') {
      const crit = p.critBoost || Math.random() < 0.14;
      p.critBoost = false;
      const mult = p.dmgMult * (crit ? 1.45 : 1.0) * (0.92 + Math.random() * 0.16);
      const hit = applyDamage(e, p.atk * mult, 0);
      p.energy = Math.min(p.maxEnergy, p.energy + 12);
      triggerFx('player');
      pushLog(`${p.name} feuert Primärlaser${crit ? ' (KRIT!)' : ''}: −${hit.total} Schaden!`);
    } else if (moveId === 'overload') {
      if (p.energy < 35 || p.overloadCd > 0) return;
      p.energy -= 35;
      p.overloadCd = 1;
      const crit = p.critBoost || Math.random() < 0.2;
      p.critBoost = false;
      const mult = p.dmgMult * 1.65 * (crit ? 1.35 : 1.0);
      const hit = applyDamage(e, p.atk * mult, 0.4);
      triggerFx('player');
      pushLog(`⚡ Überladung${crit ? ' (KRIT!)' : ''} durchschlägt Schilde: −${hit.total} Schaden!`);
    } else if (moveId === 'shield') {
      p.shielded = true;
      const gain = Math.round(p.maxShield * 0.28);
      p.shield = Math.min(p.maxShield, p.shield + gain);
      p.energy = Math.min(p.maxEnergy, p.energy + 6);
      triggerFx('shield');
      pushLog(`🛡️ ${p.name} verstärkt Schilde (+${gain} Schild, −55 % Schaden diese Runde).`);
    } else if (moveId === 'tactic') {
      if (p.energy < 15) return;
      p.energy -= 15;
      p.evadeBoost = true;
      p.critBoost = true;
      triggerFx('shield');
      pushLog(`🔥 Ausweichmanöver! Nächster Angriff trifft kritisch & hohe Ausweichchance.`);
    }

    if (e.hull <= 0) {
      battle.streak += 1;
      battle.phase = 'victory_pick';
      battle.upgradeChoices = buildVictoryUpgrades();
      pushLog(`🏆 Sieg gegen ${e.name}! Neue Win Streak: ${battle.streak}!`);
      renderBattleUI(ctx);
      return;
    }

    busyTurn = true;
    renderBattleUI(ctx);
    setTimeout(() => {
      busyTurn = false;
      executeEnemyTurn(ctx);
      renderBattleUI(ctx);
    }, 360);
  }

  function applyVictoryUpgrade(upId, ctx) {
    if (!battle || battle.phase !== 'victory_pick') return;
    const p = battle.player;
    if (upId === 'repair') {
      p.shield = Math.min(p.maxShield, p.shield + Math.round(p.maxShield * 0.45));
      p.hull = Math.min(p.maxHull, p.hull + Math.round(p.maxHull * 0.25));
    } else if (upId === 'damage') {
      p.dmgMult = Number((p.dmgMult + 0.15).toFixed(2));
    } else if (upId === 'energy') {
      p.maxEnergy += 35;
      p.energy = p.maxEnergy;
    }
    p.overloadCd = 0;
    p.shielded = false;
    p.evadeBoost = false;
    battle.enemy = createBalancedEnemy(p, battle.streak);
    battle.phase = 'fighting';
    battle.turn = 1;
    battle.logs = [`Runde #${battle.streak + 1}: ${battle.enemy.name} greift an!`];
    renderBattleUI(ctx);
  }

  function barPct(val, max) {
    return clamp(Math.round((val / Math.max(1, max)) * 100), 0, 100);
  }

  function barColorClass(pct, kind) {
    if (kind === 'shield') return 'shield';
    if (kind === 'energy') return 'energy';
    if (pct <= 25) return 'crit';
    if (pct <= 55) return 'mid';
    return 'ok';
  }

  function initBattleUI(ctx) {
    const { state, saveState } = ctx;
    if (!battle) startNewRun(state.battleShipId || state.shipId || 'weasel');

    const pilotInp = document.getElementById('battle-pilot-name');
    if (pilotInp) {
      pilotInp.value = state.battlePilotName || 'Quiq Pilot';
      pilotInp.addEventListener('input', (e) => {
        state.battlePilotName = e.target.value;
        saveState();
      });
    }

    const shipSel = document.getElementById('battle-ship-select');
    if (shipSel) {
      shipSel.innerHTML = (DATA.ships || []).map((s) => `<option value="${ctx.esc(s.id)}">${ctx.esc(s.name)}</option>`).join('');
      shipSel.value = battle.player.shipId;
      shipSel.addEventListener('change', (e) => {
        state.battleShipId = e.target.value;
        saveState();
        startNewRun(e.target.value);
        renderBattleUI(ctx);
      });
    }

    const randBtn = document.getElementById('btn-battle-random-ship');
    if (randBtn) {
      randBtn.addEventListener('click', () => {
        const ships = DATA.ships || [];
        if (!ships.length) return;
        const pick = ships[randInt(0, ships.length - 1)];
        state.battleShipId = pick.id;
        if (shipSel) shipSel.value = pick.id;
        saveState();
        startNewRun(pick.id);
        renderBattleUI(ctx);
      });
    }

    const newRunBtn = document.getElementById('btn-battle-new-run');
    if (newRunBtn) {
      newRunBtn.addEventListener('click', () => {
        if (battle && battle.streak > 0 && battle.phase !== 'defeat') {
          recordStreakToLeaderboard(ctx);
        }
        startNewRun(state.battleShipId || (shipSel && shipSel.value) || 'weasel');
        renderBattleUI(ctx);
      });
    }

    const clearLbBtn = document.getElementById('btn-battle-clear-lb');
    if (clearLbBtn) {
      clearLbBtn.addEventListener('click', () => {
        state.battleLeaderboard = [];
        saveState();
        renderBattleUI(ctx);
      });
    }

    const timerOpenBtn = document.getElementById('btn-timers-open-battle');
    if (timerOpenBtn) {
      timerOpenBtn.addEventListener('click', () => {
        if (typeof ctx.switchTab === 'function') ctx.switchTab('battle');
      });
    }

    renderBattleUI(ctx);
  }

  function renderBattleUI(ctx) {
    const arenaWrap = document.getElementById('battle-stage-wrap');
    const lbEl = document.getElementById('battle-leaderboard-list');
    if (!arenaWrap) return;
    if (!battle) startNewRun(ctx.state.battleShipId || 'weasel');

    const { esc, state } = ctx;
    const p = battle.player;
    const e = battle.enemy;
    const pHullPct = barPct(p.hull, p.maxHull);
    const pShieldPct = barPct(p.shield, p.maxShield);
    const pEnergyPct = barPct(p.energy, p.maxEnergy);
    const eHullPct = barPct(e.hull, e.maxHull);
    const eShieldPct = barPct(e.shield, e.maxShield);

    let actionPanelHtml = '';
    if (battle.phase === 'fighting') {
      const ovDisabled = p.energy < 35 || p.overloadCd > 0 || busyTurn;
      const tacDisabled = p.energy < 15 || busyTurn;
      actionPanelHtml = `
        <div class="battle-move-grid">
          <button type="button" class="battle-move-btn" data-b-move="primary" ${busyTurn ? 'disabled' : ''}>
            <strong>⚔️ Primärlaser</strong>
            <span>Zuverlässig · +12 Energie</span>
          </button>
          <button type="button" class="battle-move-btn" data-b-move="overload" ${ovDisabled ? 'disabled' : ''}>
            <strong>⚡ Überladung</strong>
            <span>40 % Schild-Durchschlag · 35 En.${p.overloadCd > 0 ? ' (CD)' : ''}</span>
          </button>
          <button type="button" class="battle-move-btn" data-b-move="shield" ${busyTurn ? 'disabled' : ''}>
            <strong>🛡️ Schild-Boost</strong>
            <span>+Schild &amp; −55 % Schaden</span>
          </button>
          <button type="button" class="battle-move-btn" data-b-move="tactic" ${tacDisabled ? 'disabled' : ''}>
            <strong>🔥 Taktik-Manöver</strong>
            <span>Nächster Crit + Ausweichen · 15 En.</span>
          </button>
        </div>
      `;
    } else if (battle.phase === 'victory_pick') {
      actionPanelHtml = `
        <div class="battle-upgrade-list">
          <div class="muted" style="margin-bottom:4px;">Sieg! Wähle 1 Bonus für Kampf #${battle.streak + 1}:</div>
          ${battle.upgradeChoices.map((u) => `
            <button type="button" class="battle-upgrade-btn" data-b-up="${esc(u.id)}">
              <strong>${esc(u.label)}</strong>
              <span>${esc(u.desc)}</span>
            </button>
          `).join('')}
        </div>
      `;
    } else {
      actionPanelHtml = `
        <div class="battle-defeat-box">
          <div><strong>Run beendet!</strong> Erreichte Win Streak: <span class="badge accent">${battle.streak}</span></div>
          <button type="button" class="btn-primary" id="btn-battle-retry">🔄 Neuen Run starten</button>
        </div>
      `;
    }

    arenaWrap.innerHTML = `
      <div id="battle-arena" class="battle-arena">
        <div class="battle-stars"></div>

        <div class="battle-hud battle-hud-enemy">
          <div class="battle-hud-head">
            <strong>${esc(e.name)}</strong>
            ${e.charging ? '<span class="badge warn">⚡ LÄDT ANGRIFF!</span>' : '<span class="badge">Gegner</span>'}
          </div>
          <div class="battle-bar-row"><span>HÜLLE</span><div class="battle-bar"><div class="battle-bar-fill ${barColorClass(eHullPct, 'hull')}" style="width:${eHullPct}%"></div></div><span>${e.hull}/${e.maxHull}</span></div>
          <div class="battle-bar-row"><span>SCHILD</span><div class="battle-bar"><div class="battle-bar-fill shield" style="width:${eShieldPct}%"></div></div><span>${e.shield}/${e.maxShield}</span></div>
        </div>

        <div class="battle-sprite-slot battle-sprite-enemy">
          <div class="battle-pad"></div>
          <img src="${esc(e.sprite)}" alt="${esc(e.name)}" class="battle-pixel-img enemy-flip" style="filter:${esc(e.tint)};" />
        </div>

        <div class="battle-sprite-slot battle-sprite-player">
          <div class="battle-pad"></div>
          <img src="${esc(p.sprite)}" alt="${esc(p.name)}" class="battle-pixel-img" />
        </div>

        <div class="battle-hud battle-hud-player">
          <div class="battle-hud-head">
            <strong>${esc(p.name)}</strong>
            <span class="badge accent">🔥 Streak: ${battle.streak}</span>
          </div>
          <div class="battle-bar-row"><span>HÜLLE</span><div class="battle-bar"><div class="battle-bar-fill ${barColorClass(pHullPct, 'hull')}" style="width:${pHullPct}%"></div></div><span>${p.hull}/${p.maxHull}</span></div>
          <div class="battle-bar-row"><span>SCHILD</span><div class="battle-bar"><div class="battle-bar-fill shield" style="width:${pShieldPct}%"></div></div><span>${p.shield}/${p.maxShield}</span></div>
          <div class="battle-bar-row"><span>ENERGIE</span><div class="battle-bar"><div class="battle-bar-fill energy" style="width:${pEnergyPct}%"></div></div><span>${p.energy}/${p.maxEnergy}</span></div>
        </div>
      </div>

      <div class="battle-controls-box">
        <div class="battle-log-box">
          ${battle.logs.map((l, i) => `<div class="battle-log-line${i === battle.logs.length - 1 ? ' latest' : ''}">${esc(l)}</div>`).join('')}
        </div>
        <div class="battle-actions-box">
          ${actionPanelHtml}
        </div>
      </div>
    `;

    arenaWrap.querySelectorAll('[data-b-move]').forEach((btn) => {
      btn.addEventListener('click', () => handlePlayerMove(btn.dataset.bMove, ctx));
    });
    arenaWrap.querySelectorAll('[data-b-up]').forEach((btn) => {
      btn.addEventListener('click', () => applyVictoryUpgrade(btn.dataset.bUp, ctx));
    });
    const retryBtn = document.getElementById('btn-battle-retry');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        startNewRun(ctx.state.battleShipId || 'weasel');
        renderBattleUI(ctx);
      });
    }

    if (lbEl) {
      const lb = Array.isArray(state.battleLeaderboard) ? state.battleLeaderboard : [];
      if (lb.length === 0) {
        lbEl.innerHTML = '<div class="muted" style="padding:8px;">Noch keine abgeschlossenen Runs gespeichert. Gewinne Kämpfe in Folge, um deine erste Win Streak aufzustellen!</div>';
      } else {
        lbEl.innerHTML = lb.map((entry, idx) => {
          const medal = idx === 0 ? '🥇' : (idx === 1 ? '🥈' : (idx === 2 ? '🥉' : `#${idx + 1}`));
          const sprite = SHIP_SPRITES[entry.shipId] || 'ships/pixel_allrounder.png';
          const dt = entry.ts ? new Date(entry.ts).toLocaleDateString('de-DE') : '';
          return `
            <div class="battle-lb-row">
              <span class="battle-lb-rank">${medal}</span>
              <img src="${esc(sprite)}" alt="${esc(entry.shipName)}" class="battle-lb-sprite" />
              <div style="flex:1;">
                <strong>${esc(entry.pilot)}</strong>
                <div class="muted">${esc(entry.shipName)}${dt ? ` · ${esc(dt)}` : ''}</div>
              </div>
              <span class="badge accent">🔥 ${entry.streak} Wins</span>
            </div>
          `;
        }).join('');
      }
    }
  }

  root.SpaceGameBattleUI = {
    initBattleUI,
    renderBattleUI
  };
})(window);

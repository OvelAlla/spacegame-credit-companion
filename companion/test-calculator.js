'use strict';

const assert = require('assert');
const DATA = require('./game-data.js');
const Calc = require('./calculator.js');

console.log('Running SPACE GAME Credit Companion tests...');

// 1. Game Data completeness (0.7.2-alpha)
assert.strictEqual(Object.keys(DATA.systems).length, 9, 'Should have 9 systems');
assert.strictEqual(DATA.ships.length, 9, 'Should have 9 player ships');
assert.ok(DATA.recipes.length >= 130, 'Should have >= 130 recipes');
assert.strictEqual(DATA.items.hull_luxus.name, 'Märzbach', 'Placeholder ship_luxury must resolve to Märzbach');
assert.strictEqual(DATA.systems.system_1.name, 'tau Ceti', 'System 1 must resolve to tau Ceti');
assert.strictEqual(DATA.systems.system_4a.name, 'Sirius', 'System 4a must resolve to Sirius');
assert.strictEqual(DATA.systems.system_1.warpRepairPerPercent, 140, 'S1 warp repair cost must be 140');
assert.strictEqual(DATA.systems.system_2.warpRepairPerPercent, 110, 'S2 warp repair cost must be 110');
assert.strictEqual(DATA.systems.system_3.warpRepairPerPercent, 140, 'S3 warp repair cost must be 140');
assert.strictEqual(DATA.systems.system_4.warpRepairPerPercent, 130, 'S4 warp repair cost must be 130');

// 2. Market pricing curve behavior
const sellIron1 = Calc.simulateMarketSell('mat_iron', 1, 'system_1', 1.0);
assert.ok(Math.abs(sellIron1.totalCredits - 185 * 0.85) < 1.0, 'First unit at target stock should sell at ~0.85 * basePrice');
const sellIron200 = Calc.simulateMarketSell('mat_iron', 200, 'system_1', 1.0);
assert.ok(sellIron200.endUnitPrice < sellIron200.startUnitPrice, 'Unit sell price must decrease as stock rises');
const buyIron1 = Calc.simulateMarketBuy('mat_iron', 1, 'system_1', 1.0);
assert.ok(Math.abs(buyIron1.totalCredits - 185 * 1.15) < 1.0, 'First unit buy at target stock should cost ~1.15 * basePrice');

// Fixed-price jump fuel must ignore stock/markup and not be bought by NPCs
assert.strictEqual(Calc.simulateMarketSell('fuel_jump_tank', 5, 'system_1', 1.0).totalCredits, 0, 'fuel_jump_tank cannot be sold to trader');
assert.strictEqual(Calc.getSystemBasePrice('fuel_jump_tank', 'system_4', DATA), DATA.items.fuel_jump_tank.basePrice, 'fuel_jump_tank has fixed basePrice');

// 3. Optimize user's exact example inventory: 175 Eisen, 49 Nickel, 20 Eisen-Nickel-Erz
const optRes = Calc.optimizeInventory(
  { mat_iron: 175, mat_nickel: 49, ore_iron_nickel: 20 },
  { systemId: 'system_1', stockRatio: 1.0, useRefinery: true, includeSmelting: true, cargoCapacity: 160 }
);

console.log('  Sample optimize (175 Iron, 49 Nickel, 20 Ore):');
console.log('    Raw sell:', optRes.rawSellTotal, 'Cr');
console.log('    Optimized net:', optRes.netAfterFees, 'Cr (+' + optRes.netGainCredits + ' Cr / +' + optRes.netGainPercent + '%)');
console.log('    Factory steps:', optRes.factorySteps.map((s) => `${s.batches}x ${s.name}`).join(', '));
console.log('    Total volume:', optRes.totalVolume, 'm3');

assert.ok(optRes.netGainCredits > 10000, 'Factory optimization must add > 10.000 Cr net over raw sell');
assert.ok(optRes.fitsInCargo, 'Resulting items must fit into 160 m³ cargo');
assert.ok(optRes.factorySteps.length >= 2, 'Optimizer must diversify across multiple factory recipes due to market curve');
const craftedIds = new Set(optRes.factorySteps.map((s) => s.recipeId));
assert.ok(craftedIds.has('make_barrels') || craftedIds.has('make_conductors'), 'Must craft barrels and/or conductors');

// Ensure no negative quantities anywhere in final sell items
for (const item of optRes.sellItems) {
  assert.ok(item.qty > 0, `Sell item ${item.id} must have positive qty`);
}

// 4. Activity ranking for Matsushima (160 m³, System 1, with 5 m³ reserve -> 155 m³ free)
const ranked = Calc.rankActivities({
  shipId: 'hull_starter_utility',
  cargoCapacity: 160,
  cargoReserve: 5,
  systemId: 'system_1',
  laserCount: 1,
  laserTier: 1,
  lensType: 'part_focus_lens',
  hasSmelter: true,
  hasScrapCutter: false,
  hasSolar: false,
  stockRatio: 1.0
});

console.log('  Top activities for Matsushima 160 m3 (5 m3 Reserve -> 155 m3 frei):');
for (const a of ranked.slice(0, 4)) {
  console.log(`    - ${a.title}: ${a.crPerHour.toLocaleString('de-DE')} Cr/h (${a.crPerTrip.toLocaleString('de-DE')} Cr/Trip, ${a.tripMinutes} min)`);
}
assert.ok(ranked.length >= 4, 'Should rank >= 4 activities in System 1');
assert.ok(ranked.every((a) => a.crPerHour > 0), 'All ranked activities should yield positive Cr/h');
const ironRef = ranked.find((a) => a.id === 'mine_ref_ore_iron_nickel');
assert.strictEqual(ironRef.cargoFit.fullBatches, 3, 'With 155 m3 free, only 3 full 40er batches (120 m3) fit');
assert.strictEqual(ironRef.cargoFit.cyclesForFullBatches, 8, '120 m3 at 15 m3/cycle takes exactly 8 cycles');
assert.ok(ironRef.cargoWarning && ironRef.cargoWarning.includes('Chargen-Falle'), 'Must warn about 35 m3 unused / missing 5 m3');
assert.ok(ironRef.details && ironRef.details.factorySteps.length > 0 && ironRef.details.sellItems.length > 0, 'ironRef must include factorySteps and sellItems in details');
const carbShip = ranked.find((a) => a.id === 'mine_ship_ore_carbonaceous');
assert.ok(carbShip && carbShip.details && carbShip.details.factorySteps.length === 0, 'Carbonaceous ship-smelt uses no factory recipes');
assert.ok(!carbShip.title.includes('+ Fabrik'), 'Activity without factorySteps must not show + Fabrik in title');
const scrapLarge = ranked.find((a) => a.id === 'scrap_large_hunt');
assert.ok(scrapLarge && scrapLarge.details && scrapLarge.details.factorySteps.length > 0 && scrapLarge.details.sellItems.length > 0, 'scrap_large_hunt must include factorySteps and sellItems in details');
const scrapRaw = ranked.find((a) => a.id === 'scrap_raw_vacuum');
assert.ok(scrapRaw && scrapRaw.details && Array.isArray(scrapRaw.details.sellItems) && scrapRaw.details.sellItems.length > 0, 'scrap_raw_vacuum must include details with sellItems');

// 5. Inter-system trade routes for Weasel (250 m³)
const trade = Calc.rankInterSystemTradeRoutes({ shipId: 'hull_allrounder', cargoCapacity: 250, stockRatio: 1.0 });
console.log('  Top Weasel trade routes (jump cost=' + trade.costPerJump + ' Cr):');
for (const r of trade.routes.slice(0, 3)) {
  console.log(`    - ${r.itemName}: ${r.fromName} -> ${r.toName} (${r.jumps} Sprung/Sprünge): +${r.netProfit.toLocaleString('de-DE')} Cr`);
}
assert.strictEqual(trade.shipSupportsJump, true, 'Weasel (114 CPU / 175 PG) supports Jump Drive I');
assert.ok(trade.routes.length > 0 && trade.routes[0].netProfit > 50000, 'Should find highly profitable inter-system routes');

// 6. Upgrade roadmap
const road = Calc.getUpgradeRoadmap(72000, ranked[0].crPerHour, 'hull_starter_utility');
const weaselStep = road.find((m) => m.id === 'hull_allrounder');
assert.strictEqual(weaselStep.remaining, 428000, 'Remaining Credits to Weasel (500.000 Cr) from 72.000 must be 428.000');

// 7. New game-data datasets
assert.ok(DATA.damageTypes && DATA.damageTypes.ion, 'Must have damageTypes');
assert.ok(DATA.enemyHulls && DATA.enemyHulls.npc_dreadnought, 'Must have enemyHulls including Dreadnought');
assert.ok(DATA.waveSets && DATA.waveSets.waves_alien_group, 'Must have waveSets');
assert.ok(Array.isArray(DATA.combatSites) && DATA.combatSites.length >= 13, 'Must have >= 13 combatSites');
assert.ok(DATA.colonyConfig && DATA.colonyConfig.maxBuildings === 35, 'Must have colonyConfig');

// 8. Fitting Simulator
const presets = Calc.getFittingPresets();
assert.ok(presets.length >= 5, 'Should have >= 5 fitting presets');
const mMiner = presets.find((p) => p.id === 'matsushima_miner');
const fitM = Calc.evaluateFitting(mMiner.shipId, mMiner.fitting, { auDistance: 1.5 });
assert.strictEqual(fitM.cpuUsed, 37, 'Matsushima Dauer-Miner must use exactly 37 CPU');
assert.strictEqual(fitM.pgUsed, 52, 'Matsushima Dauer-Miner must use exactly 52 PG');
assert.strictEqual(fitM.fitsCpu, true);
assert.strictEqual(fitM.fitsPg, true);
assert.strictEqual(fitM.fitsHarnessSize, true);
assert.strictEqual(fitM.powerStableMoving, true, 'Matsushima Dauer-Miner with Solar I must be power stable while moving');

const overloadFit = Calc.evaluateFitting('hull_starter_utility', {
  drive: 'mod_drive_1',
  harness: 'mod_harness_1',
  high: ['mod_mining_laser_1', 'mod_mining_laser_1'],
  mid: ['mod_smelter_1', null],
  low: ['mod_battery_1', null]
}, { auDistance: 1.5 });
assert.strictEqual(overloadFit.harnessOk, false, '2x Laser I + Smelter on Starter Harness I must exceed 175 kW throughput');

// 9. Backward Crafting Tree
const jumpTree = Calc.calculateCraftingTree('mod_jump_drive_1', { qty: 1, cargoCapacity: 250 });
const oreIdsJump = jumpTree.rawOres.map((o) => o.id);
assert.ok(oreIdsJump.includes('ore_iron_nickel'), 'Jump drive tree needs Eisen-Nickel-Erz');
assert.ok(oreIdsJump.includes('ore_silicate'), 'Jump drive tree needs Silikatgestein');
assert.ok(oreIdsJump.includes('ore_helium3_ice'), 'Jump drive tree needs Helium-3-Eis');
assert.ok(jumpTree.otherRaw.some((x) => x.id === 'blueprint_jump_drive'), 'Jump drive tree needs blueprint_jump_drive');

const luxTree = Calc.calculateCraftingTree('hull_luxus', { qty: 1, cargoCapacity: 800 });
const oreIdsLux = luxTree.rawOres.map((o) => o.id);
assert.ok(oreIdsLux.includes('ore_comet_ice') && oreIdsLux.includes('ore_helium3_ice'), 'Märzbach tree must include comet ice and helium-3 ice');
assert.ok(luxTree.totalTrips > 5, 'Märzbach raw ore volume must require > 5 trips');

// 10. Agrarkolonie Simulator
const colRes = Calc.simulateColony({
  admin: 1,
  bluedome: 2,
  clonecenter: 1,
  clonepod: 2,
  greenhouse_herb: 2,
  insects: 1,
  pump: 1,
  mixer: 1,
  excavator: 1,
  solar: 2,
  hub: 2,
  corridor: 5
}, { boostActive: true, systemId: 'system_1' });
assert.ok(colRes.totalBuildings <= 35, 'Balanced colony must stay within 35 buildings');
assert.ok(colRes.powerNetKw >= 0, 'Balanced colony must have positive net power');
assert.ok(colRes.refinedHourly > 0, 'Balanced colony must produce positive refined Credits/h');

const overCol = Calc.simulateColony({ solar: 40 }, {});
assert.ok(overCol.warnings.some((w) => w.includes('Gebäudelimit')), 'Over 35 buildings must trigger warning');

// 11. Combat Site Evaluator
const s1Site = Calc.evaluateCombatSite('loc_alien_ship');
const s3Group = Calc.evaluateCombatSite('loc_group_site_s3');
const s4Temple = Calc.evaluateCombatSite('loc_alien_temple_4');
assert.strictEqual(s1Site.waves.length, 3, 'S1 light site has 3 waves');
assert.ok(s3Group.waves[4].enemies.some((e) => e.id === 'npc_dreadnought'), 'S3 group site W5 must have Dreadnought');
assert.ok(s3Group.roundLoot.some((r) => r.item === 'blueprint_luxus'), 'S3 group site drops blueprint_luxus');
assert.ok(s4Temple.totalBounty > s3Group.totalBounty, 'S4 PvP temple has 2x bounty factor');

// 12. Per-item stock ratio override shifts optimizer
const floodedConductors = Calc.optimizeInventory(
  { mat_iron: 175, mat_nickel: 49 },
  { systemId: 'system_1', stockRatio: 1.0, itemStockRatios: { part_conductors: 2.8, part_coils: 2.8 }, cargoCapacity: 160 }
);
const normalCondStep = optRes.factorySteps.find((s) => s.recipeId === 'make_conductors')?.batches || 0;
const floodedCondStep = floodedConductors.factorySteps.find((s) => s.recipeId === 'make_conductors')?.batches || 0;
assert.ok(floodedCondStep < normalCondStep, 'Overstocked part_conductors must shift optimizer away from making conductors');

// 13. Cargo & Cycle trap analysis across ships
const fitMatsushimaFe1 = Calc.analyzeCargoFit(155, 40, 15, 30);
assert.strictEqual(fitMatsushimaFe1.fullBatches, 3);
assert.strictEqual(fitMatsushimaFe1.oreForFullBatches, 120);
assert.strictEqual(fitMatsushimaFe1.leftoverM3, 35);
assert.strictEqual(fitMatsushimaFe1.missingForNextBatch, 5);
assert.strictEqual(fitMatsushimaFe1.hasBatchTrap, true);

const fitWeaselBase = Calc.analyzeCargoFit(245, 40, 15, 30);
assert.strictEqual(fitWeaselBase.fullBatches, 6, 'Weasel Basis (250 - 5 = 245 m3) fits 6x 40 = 240 m3 cleanly');
assert.strictEqual(fitWeaselBase.cyclesForFullBatches, 16, '240 m3 at 15 m3/cycle = 16 exact cycles');
assert.strictEqual(fitWeaselBase.lastCycleFill, 15);
assert.strictEqual(fitWeaselBase.hasBatchTrap, false);
assert.strictEqual(fitWeaselBase.hasCycleWaste, false);

const fitArmadilloBase = Calc.analyzeCargoFit(798, 40, 31.25, 30);
assert.strictEqual(fitArmadilloBase.fullBatches, 19, 'Armadillo Basis (800 - 2 = 798 m3) only fits 19x 40 = 760 m3');
assert.strictEqual(fitArmadilloBase.missingForNextBatch, 2);
assert.strictEqual(fitArmadilloBase.hasBatchTrap, true);

const overview = Calc.getCargoFitOverview(155, 15);
assert.strictEqual(overview.length, 4, 'Cargo overview covers 40/60/20/120 batch sizes');

// 14. Warp & Jump Calculator
const warpMat = Calc.calculateWarpAndJump({
  shipId: 'hull_starter_utility',
  systemId: 'system_1',
  distAu: 2.5,
  roundTrip: true,
  jumps: 0
});
const d1Mat = warpMat.drives.find((d) => d.id === 'mod_drive_1');
const spMat = warpMat.drives.find((d) => d.id === 'mod_jump_drive_1');
assert.ok(d1Mat.warpFuel > 5 && d1Mat.warpFuel < 7, 'Matsushima Drive I 2.5 AU round-trip must take ~5.9 E fuel (0.7.0 1/3 fuel)');
assert.ok(d1Mat.warpWearPct > 2 && d1Mat.warpWearPct < 4, 'Matsushima Drive I 2.5 AU round-trip wear must be ~2.9% (0.7.0 1/4 wear)');
assert.strictEqual(d1Mat.repairCostCr, Math.round(d1Mat.warpWearPct * 140), 'tau Ceti repair at 140 Cr/%');
assert.strictEqual(d1Mat.fitsShip, true);
assert.strictEqual(spMat.fitsShip, false, 'Jump Drive I (45 CPU / 90 PG) must not fit Matsushima');

const warpWeasel = Calc.calculateWarpAndJump({
  shipId: 'hull_allrounder',
  systemId: 'system_1',
  distAu: 2.5,
  roundTrip: true,
  jumps: 2
});
const spWeasel = warpWeasel.drives.find((d) => d.id === 'mod_jump_drive_1');
assert.strictEqual(spWeasel.fitsShip, true, 'Jump Drive I must fit Weasel');
assert.strictEqual(spWeasel.jumpWearPct, 20, '2 interstellar jumps must cause 20% jump wear (10% each in 0.7.0+)');
assert.strictEqual(spWeasel.jumpTanksNeeded, 2, '2 interstellar jumps must require 2 jump tanks');
assert.ok(spWeasel.jumpCostCr > 35000, '2 interstellar jumps cost jump tanks + repair mats');

// 15. Fitting idleDraw metrics + Weasel Wiki combat preset
assert.strictEqual(fitM.idleDrawKw, 8, 'Matsushima idle draw without passive power modules is 8 kW');
assert.strictEqual(fitM.harnessLossPct, 8, 'Starter harness I loss is 8%');
assert.ok(Math.abs(fitM.idleDrawWithLossKw - 8.6) < 0.2, 'Matsushima idle draw with 8% loss is ~8.6 kW');

const weaselStarterPreset = presets.find((p) => p.id === 'weasel_combat_starter');
assert.ok(weaselStarterPreset, 'Must expose weasel_combat_starter Wiki preset');
const fitWStarter = Calc.evaluateFitting(weaselStarterPreset.shipId, weaselStarterPreset.fitting, { auDistance: 1.5 });
assert.strictEqual(fitWStarter.cpuUsed, 57, '0.7.3-alpha Weasel 2-gun combat fit uses exactly 57 CPU');
assert.strictEqual(fitWStarter.pgUsed, 119, '0.7.3-alpha Weasel 2-gun combat fit uses exactly 119 PG');
assert.strictEqual(fitWStarter.fitsCpu, true);
assert.strictEqual(fitWStarter.fitsPg, true);
assert.strictEqual(fitWStarter.harnessOk, true);
const weaselHull = DATA.ships.find((s) => s.id === 'hull_allrounder');
assert.strictEqual(weaselHull.slots.high.length, 2, '0.7.3-alpha Weasel must have 2 high slots');
assert.strictEqual(DATA.meta.gameVersion, '0.7.3-alpha', 'game-data.js must reflect 0.7.3-alpha');

// 16. Crafting tree 1 vs 3 lines duration, rawOres sourceSystems & multi-target
const solarTree = Calc.calculateCraftingTree('mod_solar_1', { qty: 1, cargoCapacity: 160 });
assert.ok(solarTree.singleDurationSec >= solarTree.parallelDurationSec, '1-line build time must be >= 3-line parallel time');
assert.ok(solarTree.rawOres.length > 0 && solarTree.rawOres.every((o) => Array.isArray(o.sourceSystems) && o.sourceSystems.length > 0), 'Raw ores must include sourceSystems');
const multiTree = Calc.calculateCraftingTree([
  { itemId: 'mod_solar_1', qty: 1 },
  { itemId: 'mod_cargo_expander_1', qty: 1 }
], { cargoCapacity: 160 });
assert.strictEqual(multiTree.targets.length, 2, 'Multi-target tree must keep both targets');

// 17. Module Comparison List
const allMods = Calc.getModuleComparisonList('all');
const drivesList = Calc.getModuleComparisonList('drive');
const harnessesList = Calc.getModuleComparisonList('harness');
assert.ok(allMods.length >= 68, 'All modules list must contain >= 68 modules');
assert.strictEqual(drivesList.length, 2, 'Drive filter must return 2 drives (Jump Drive now uses jump slot)');
assert.strictEqual(harnessesList.length, 6, 'Harness filter must return 6 harnesses');
assert.ok(allMods.every((m) => typeof m.summary === 'string' && m.summary.length > 0), 'Every module must have a non-empty summary');

// 18. Item Price Range
const ironRange = Calc.getItemPriceRange('mat_iron', 'system_1');
assert.ok(ironRange.minSellPrice > 0 && ironRange.minSellPrice < ironRange.basePrice && ironRange.basePrice < ironRange.maxBuyPrice, 'Iron minSellPrice < basePrice < maxBuyPrice');

// 19. Loadout Statistics Aggregation
const sampleLoadouts = [
  { id: 'lo_1', name: 'Matsushima Miner 160', shipId: 'hull_starter_utility', roleTag: 'mining', source: 'local', verified: false },
  { id: 'lo_2', name: 'Weasel Doppel-Miner', shipId: 'hull_allrounder', roleTag: 'mining', source: 'local', verified: false },
  { id: 'lo_unused', name: 'Armadillo Neu', shipId: 'hull_miner', roleTag: 'mining', source: 'local', verified: false }
];
const sampleRuns = [
  { id: 'r1', loadoutId: 'lo_1', routeName: 'Silikat → Raffinerie', durationSec: 600, earnedCredits: 15000, crPerHour: 90000 },
  { id: 'r2', loadoutId: 'lo_1', routeName: 'Eisen → Raffinerie', durationSec: 600, earnedCredits: 17000, crPerHour: 102000 },
  { id: 'r3', loadoutId: 'lo_2', routeName: 'Silikat → Raffinerie', durationSec: 900, earnedCredits: 35000, crPerHour: 140000 }
];
const loStats = Calc.computeLoadoutStats(sampleRuns, sampleLoadouts);
assert.strictEqual(loStats.totalRuns, 3, 'Total runs must equal 3');
assert.strictEqual(loStats.totalCredits, 67000, 'Total credits must sum to 67.000');
assert.strictEqual(loStats.overallCrPerHour, Math.round((67000 / 2100) * 3600), 'Overall Cr/h must aggregate across total duration');
assert.strictEqual(loStats.byLoadout[0].loadoutId, 'lo_2', 'Highest avgCrPerHour loadout must rank first');
assert.strictEqual(loStats.byLoadout[0].avgCrPerHour, 140000);
assert.strictEqual(loStats.byLoadout[0].topRoute, 'Silikat → Raffinerie');
assert.strictEqual(loStats.byLoadout[1].loadoutId, 'lo_1');
assert.strictEqual(loStats.byLoadout[1].avgCrPerHour, 96000);
assert.strictEqual(loStats.byLoadout[1].bestCrPerHour, 102000);
assert.strictEqual(loStats.byLoadout[1].topRoute, 'Eisen → Raffinerie');
assert.strictEqual(loStats.byLoadout[2].loadoutId, 'lo_unused', 'Loadout with 0 runs must appear after ranked active loadouts');
assert.strictEqual(loStats.byLoadout[2].runCount, 0);

// 20. Extract Ship Config From Fitting
const armPreset = presets.find((p) => p.id === 'armadillo_miner');
const matCfg = Calc.extractShipConfigFromFitting(mMiner.shipId, mMiner.fitting);
assert.strictEqual(matCfg.shipId, 'hull_starter_utility');
assert.strictEqual(matCfg.cargoCapacity, 161, 'Matsushima + FE1 cargo resolves to 161 m3');
assert.strictEqual(matCfg.laserCount, 1);
assert.strictEqual(matCfg.laserTier, 1);
assert.strictEqual(matCfg.hasSmelter, true);
assert.strictEqual(matCfg.hasScrapCutter, false);
assert.strictEqual(matCfg.hasSolar, true);

const armCfg = Calc.extractShipConfigFromFitting(armPreset.shipId, armPreset.fitting);
assert.strictEqual(armCfg.shipId, 'hull_miner');
assert.strictEqual(armCfg.cargoCapacity, 1200, 'Armadillo + 1x FE2 + Batterie II cargo resolves to 1200 m3');
assert.strictEqual(armCfg.laserCount, 3);
assert.strictEqual(armCfg.laserTier, 2);
assert.strictEqual(armCfg.hasSmelter, true);
assert.strictEqual(armCfg.hasSolar, true);

// 21. Dynamic high-slot ships: Moskva (4 lasers) and GX3 (0 high-slots)
const moskva3 = Calc.rankActivities({
  shipId: 'hull_combat',
  cargoCapacity: 80,
  cargoReserve: 5,
  systemId: 'system_1',
  laserCount: 3,
  laserTier: 1,
  hasSmelter: false,
  hasScrapCutter: false
});
const moskva4 = Calc.rankActivities({
  shipId: 'hull_combat',
  cargoCapacity: 80,
  cargoReserve: 5,
  systemId: 'system_1',
  laserCount: 4,
  laserTier: 1,
  hasSmelter: false,
  hasScrapCutter: false
});
const sil3 = moskva3.find((a) => a.id === 'mine_ref_ore_silicate');
const sil4 = moskva4.find((a) => a.id === 'mine_ref_ore_silicate');
assert.ok(sil3 && sil4, 'Moskva must evaluate silicate refinery activity for 3 and 4 lasers');
assert.ok(sil4.cargoFit.cyclesForFullBatches < sil3.cargoFit.cyclesForFullBatches, 'Moskva 4x laser must take fewer cycles than 3x laser');
assert.ok(sil4.crPerHour > sil3.crPerHour, 'Moskva 4x laser must beat 3x laser in Cr/h');

const moskvaFitCfg = Calc.extractShipConfigFromFitting('hull_combat', {
  drive: 'mod_drive_1',
  harness: 'mod_harness_2',
  high: ['mod_mining_laser_1', 'mod_mining_laser_1', 'mod_mining_laser_1', 'mod_mining_laser_1'],
  mid: ['mod_smelter_1', null, null],
  low: [null, null, null]
});
assert.strictEqual(moskvaFitCfg.shipId, 'hull_combat');
assert.strictEqual(moskvaFitCfg.laserCount, 4, 'Moskva with 4 fitted mining lasers must extract laserCount === 4');

const gx3Ranked = Calc.rankActivities({
  shipId: 'hull_hauler',
  cargoCapacity: 3000,
  cargoReserve: 5,
  systemId: 'system_1',
  laserCount: 1,
  hasScrapCutter: true
});
assert.ok(gx3Ranked.length >= 1 && gx3Ranked.every((a) => Number.isFinite(a.crPerHour)), 'GX3 (0 high slots) must still rank valid finite activities');
assert.ok(!gx3Ranked.some((a) => a.type === 'mining' || a.type === 'mining_smelt' || a.id === 'scrap_large_hunt'), 'GX3 (0 high slots) must exclude ore mining and scrap cutter activities');

// 22. Exchange Charts, Stack Optimizer, Ore Comparison & Advanced Recipe Analytics
const selfSell = Calc.computeSelfCraftCosts('system_1', { rawFree: false });
const selfFarm = Calc.computeSelfCraftCosts('system_1', { rawFree: true });
assert.ok(Number.isFinite(selfSell.costs.mat_iron) && selfSell.costs.mat_iron < selfSell.baseSellPrices.mat_iron, 'Self-craft Eisen cost must be below station sell price');
assert.strictEqual(selfFarm.costs.ore_silicate, 0, 'Raw ores must cost 0 in rawFree mode');

const evCraft = Calc.evaluateRecipeAdvanced('make_conductors', 5, 'factory', 'system_1', {
  valuationMode: 'craft',
  inventory: { mat_iron: 25, mat_nickel: 6 }
});
assert.strictEqual(evCraft.batches, 5);
assert.strictEqual(evCraft.maxCraftableBatches, 6, '25 Eisen (3/Run) + 6 Nickel (1/Run) allows 6 batches');
const evDeutLocked = Calc.evaluateRecipeAdvanced('fill_jump_tank', 1, 'refinery', 'system_1', { allowS2: false });
assert.strictEqual(evDeutLocked.lockedReason, '40 Eridani B gesperrt', 'Deuterium recipe must lock when 40 Eridani B is disabled');

const oreComp = Calc.getOreRefiningComparison('system_1');
assert.strictEqual(oreComp.length, 9, 'Should compare all 9 ore/scrap/shard refining recipes');
assert.strictEqual(oreComp.find((o) => o.recipeId === 'melt_alien_metal').recommendation, 'sell_raw', 'Metallsplitter einschmelzen must recommend sell_raw');
assert.strictEqual(oreComp.find((o) => o.recipeId === 'smelt_scrap_large').recommendation, 'refinery', 'Große Schrottteile must recommend refinery');

const stackOpt = Calc.getStackOptimizerComparison('mat_iron', 200, 'system_1', { resetSec: 30, recoveryPct: 100 });
const stack10 = Calc.simulateStackSellPlan('mat_iron', 200, 10, 'system_1', { resetSec: 30, recoveryPct: 100 });
assert.ok(stack10.totalRevenue > stack10.immediateRevenue, 'Stack selling with reset recovery must earn more than dumping 200 Iron immediately');
assert.ok(stackOpt.plans.length >= 4 && stackOpt.recommendedStackSize <= 200);

const priceCurve = Calc.getMarketPriceCurve('mat_iron', 'system_1', { stockRatio: 1.0 });
assert.strictEqual(priceCurve.points.length, 11, 'Market curve must have 11 sampled stock ratio points');
assert.ok(priceCurve.points[0].sellPrice > priceCurve.points[5].sellPrice && priceCurve.points[5].sellPrice > priceCurve.points[10].sellPrice, 'Sell price must strictly decrease as market stock rises from 0% to 300%');

const movers = Calc.getMarketResetMovers('system_1', { itemStockRatios: { mat_iron: 0.45 } });
assert.ok(movers.risers.length >= 2 && movers.risers[0].itemId === 'mat_iron' && movers.risers[0].deltaPct > 0, 'Scarce user flag must surface at top of risers');
assert.ok(movers.fallers.length >= 2 && movers.fallers[0].deltaPct < 0, 'Fallers must report steepest bulk-dump price drops');

// 23. GitHub Release Tag SemVer + Prerelease Comparison
const orderedTags = [
  'v0.6.1-alpha',
  'v0.6.1-alpha.2',
  'v0.6.1-alpha.3',
  'v0.6.1-alpha.4',
  'v0.6.1-alpha.10',
  'v0.6.1-beta.1',
  'v0.6.1',
  'v0.6.2-alpha',
  'v0.7.0'
];
for (let i = 0; i < orderedTags.length - 1; i++) {
  assert.strictEqual(Calc.compareReleaseTags(orderedTags[i], orderedTags[i + 1]), -1, `${orderedTags[i]} must be < ${orderedTags[i + 1]}`);
  assert.strictEqual(Calc.compareReleaseTags(orderedTags[i + 1], orderedTags[i]), 1, `${orderedTags[i + 1]} must be > ${orderedTags[i]}`);
}
assert.strictEqual(Calc.compareReleaseTags('v0.6.1-alpha.4', '0.6.1-alpha.4'), 0, 'Leading v must not change equality');

// 24. v0.6.1-alpha.6 Upgrades: Bilingual DE/EN Dictionary, Tiers, End-to-End Mining/Strategies & Logistics
const GAME_DATA = require('./game-data.js');
const missingEn = Object.keys(GAME_DATA.items).filter((id) => !Calc.getEnglishItemName(id));
assert.strictEqual(missingEn.length, 0, `Every item must have an English name (missing: ${missingEn.join(', ')})`);
assert.ok(Calc.getBilingualSearchText('mat_silicon').includes('silicon'), 'Bilingual search text must include EN name');

const tiers = Calc.computeRecipeTiers();
assert.strictEqual(tiers.recipeTiers.smelt_iron_nickel, 1, 'Ore refining must be Tier 1');
assert.ok((tiers.recipeTiers.make_conductors || 0) >= 2, 'Component crafting must be Tier >= 2');

const directBenchmarks = Calc.getDirectOreBenchmarkRecipes();
assert.strictEqual(directBenchmarks.length, 5, 'Should expose all 5 Tier-0 direct ore benchmarks');

const mineMatsu = Calc.computeMiningRequirements('system_1', { shipId: 'hull_starter_utility', laserCount: 1, laserTier: 1 });
const mineArm = Calc.computeMiningRequirements('system_1', { shipId: 'hull_miner', laserCount: 3, laserTier: 2, lensType: 'part_focus_lens_precision' });
assert.ok(mineArm.m3PerHour > mineMatsu.m3PerHour * 2, 'Armadillo 3x Laser II must mine far faster than Matsushima 1x Laser I');
assert.ok(mineMatsu.miningSec.mat_iron > 0 && mineMatsu.miningSec.part_conductors > 0, 'Mining time must propagate through refining & factory recipes');

const evEndToEnd = Calc.evaluateRecipeAdvanced('make_conductors', 20, 'factory', 'system_1', {
  valuationMode: 'sell',
  sellModel: 'best',
  includeMining: true,
  miningReqs: mineMatsu,
  resetSec: 60,
  recoveryPct: 100
});
assert.ok(evEndToEnd.tier >= 2, 'Recipe evaluation must return tier');
assert.ok(evEndToEnd.saturationLossCr >= 0 && evEndToEnd.strategies && evEndToEnd.strategies.reset.revenue >= evEndToEnd.strategies.instant.revenue, 'Reset strategy revenue must be >= instant dump');
assert.ok(evEndToEnd.miningSecApplied > 0 && evEndToEnd.totalEffectiveSec > evEndToEnd.durationParallelSec, 'includeMining must add mining duration');
assert.ok(evEndToEnd.crPerM3 != null && Number.isFinite(evEndToEnd.crPerM3), 'Volumetric outputs must compute finite crPerM3');

const evDirect = Calc.evaluateRecipeAdvanced('direct_ore_silicate', 1, 'direct_ore', 'system_1', {
  sellModel: 'instant',
  includeMining: true,
  miningReqs: mineMatsu
});
assert.strictEqual(evDirect.tier, 0, 'Direct ore benchmark must be Tier 0');
assert.ok(evDirect.crPerHour > 20000, 'Direct ore benchmark must yield positive Cr/h');

const invLog = Calc.summarizeInventoryLogistics({ ore_iron_nickel: 200, mat_iron: 100 }, { systemId: 'system_1', effectiveCargoM3: 250 });
assert.strictEqual(invLog.totalUnits, 300);
assert.strictEqual(invLog.totalMassKg, 200 * GAME_DATA.items.ore_iron_nickel.mass + 100 * GAME_DATA.items.mat_iron.mass, 'Mass summary must sum kg accurately');
assert.strictEqual(invLog.tripsNeeded, 1, '215 m3 must fit in 1 trip of 250 m3');
assert.strictEqual(Calc.summarizeInventoryLogistics({ ore_iron_nickel: 300 }, { systemId: 'system_1', effectiveCargoM3: 250 }).tripsNeeded, 2, '300 m3 in 250 m3 hold must require 2 trips');

const logBase = Calc.calculateLogisticsPlan({
  sourceMode: 'single',
  itemId: 'ore_iron_nickel',
  qty: 1000,
  shipId: 'hull_hauler',
  expanderPreset: 'none',
  fromSystemId: 'system_1',
  toSystemId: 'system_1'
});
const logExp = Calc.calculateLogisticsPlan({
  sourceMode: 'single',
  itemId: 'ore_iron_nickel',
  qty: 1000,
  shipId: 'hull_hauler',
  expanderPreset: 'fe2_2',
  fromSystemId: 'system_1',
  toSystemId: 'system_2'
});
assert.ok(logExp.effectiveCargoM3 > logBase.effectiveCargoM3, '2x FE II must increase cargo capacity');
assert.ok(logExp.speedDeltaPct < 0, 'FE expanders must apply negative velocity delta');
assert.ok(logExp.roundTripCostCr > logBase.roundTripCostCr, 'Interstellar S1->S2 trip must include jump fuel/repair costs');
assert.strictEqual(logExp.containers.length, 6, 'Container comparison must cover all 6 container types');

// 25. Provenance Guard, Canary Watermarks & Anti-Clone Fingerprints
const Guard = require('./guard.js');
assert.strictEqual(Guard.PROVENANCE.buildId, GAME_DATA.canary.id, 'Data canary id must match guard build id');
assert.strictEqual(Calc.getProvenanceSignature().build, Guard.PROVENANCE.buildId, 'Calculator signature must match guard build id');
assert.strictEqual(GAME_DATA.meta.catalogSchemaHash, '7f3a91c4-061a-4e2b-9d17-c0ffee06127f', 'Stealth schemaHash must be present in meta');
assert.strictEqual(GAME_DATA.marketConfig.calibrationSeed, 0.35200731, 'Stealth calibrationSeed must be present in marketConfig');
assert.strictEqual(GAME_DATA.marketConfig.equilibriumEpsilon, 1.7391e-7, 'Stealth equilibriumEpsilon must be present in marketConfig');
assert.strictEqual(Calc.getProvenanceSignature().schemaHash, GAME_DATA.meta.catalogSchemaHash, 'Calculator schemaHash must match meta');
assert.strictEqual(Calc.getProvenanceSignature().calibrationSeed, GAME_DATA.marketConfig.calibrationSeed, 'Calculator calibrationSeed must match marketConfig');
assert.strictEqual(GAME_DATA.canary.ghostItems.length, 5, 'Should contain 5 canary ghost items (including neutral prototype IDs)');
for (const gi of GAME_DATA.canary.ghostItems) {
  assert.ok(!GAME_DATA.items[gi.id], `Ghost item ${gi.id} must NOT be a live item (never shown to players)`);
}
assert.ok(!GAME_DATA.recipes.some((r) => r.id === GAME_DATA.canary.ghostRecipe.id), 'Ghost recipe must stay out of the live recipe list');

const fp = Guard.encodeFingerprint(Guard.PROVENANCE.buildId);
assert.ok(/^\u2060[\u200B\u200C]+\u2060$/.test(fp), 'Fingerprint must consist only of invisible zero-width characters');
assert.strictEqual(Guard.decodeFingerprint(`© 2026 Quiq Aerospace · Inoffizielles Fan-Tool${fp}`), Guard.PROVENANCE.buildId, 'Fingerprint must survive text concatenation / copy-paste');
assert.strictEqual(Guard.decodeFingerprint('ohne Fingerabdruck'), '', 'Plain text must decode to empty string');

const mkLoc = (protocol, hostname) => ({ protocol, hostname });
assert.ok(Guard.isOfficialOrigin(mkLoc('https:', 'ovelalla.github.io')), 'Official GitHub Pages host must be accepted');
assert.ok(Guard.isOfficialOrigin(mkLoc('https:', 'app.spacegame.local')), 'Embedded WebView2 host must be accepted');
assert.ok(Guard.isOfficialOrigin(mkLoc('http:', 'localhost')) && Guard.isOfficialOrigin(mkLoc('http:', '127.0.0.1')), 'Localhost must be accepted');
assert.ok(Guard.isOfficialOrigin(mkLoc('file:', '')), 'file:// must be accepted');
assert.ok(Guard.isOfficialOrigin(mkLoc('http:', '192.168.178.20')) && Guard.isOfficialOrigin(mkLoc('http:', '10.0.0.5')) && Guard.isOfficialOrigin(mkLoc('http:', '172.20.1.9')), 'Private LAN hosts (tablet/phone) must be accepted');
assert.ok(!Guard.isOfficialOrigin(mkLoc('https:', 'fakeuser.github.io')), 'Foreign GitHub Pages must be flagged');
assert.ok(!Guard.isOfficialOrigin(mkLoc('https:', 'my-space-game-tool.com')), 'Foreign domains must be flagged');
assert.ok(!Guard.isOfficialOrigin(mkLoc('https:', 'ovelalla.github.io.evil.example')), 'Look-alike host must be flagged');

// 26. Time-Window Production Planner ("Ich habe X Minuten Zeit")
const tpMine = Calc.planProductionForTimeWindow({
  minutes: 45,
  mode: 'mine',
  systemId: 'tau_ceti',
  inventory: { mat_iron: 20, mat_copper: 10 },
  shipId: 'weasel',
  laserCount: 2,
  laserTier: 1,
  lensType: 'lens_normal',
  useRefinery: true,
  allowS2: false
});
assert.strictEqual(tpMine.minutes, 45, 'Time planner must preserve requested minutes');
assert.strictEqual(tpMine.budgetSec, 2700, '45 minutes must equal 2700 seconds budget');
assert.ok(tpMine.results.length > 0, 'Mine mode must return profitable production options');
for (const r of tpMine.results) {
  assert.ok(r.batches >= 1, `Batches must be >= 1 for ${r.recipeId}`);
  assert.ok(r.usedSec <= tpMine.budgetSec + 0.001, `Used time (${r.usedSec}s) must fit inside budget (${tpMine.budgetSec}s) for ${r.recipeId}`);
  assert.ok(r.netProfit > 0, `Net profit must be positive for ${r.recipeId}`);
}

const tpStockEmpty = Calc.planProductionForTimeWindow({
  minutes: 30,
  mode: 'stock',
  systemId: 'tau_ceti',
  inventory: {}
});
assert.strictEqual(tpStockEmpty.results.length, 0, 'Stock-only mode with empty hangar must yield 0 craftable recipes');

const tpStockFull = Calc.planProductionForTimeWindow({
  minutes: 30,
  mode: 'stock',
  systemId: 'tau_ceti',
  inventory: { ore_iron_nickel: 100 }
});
assert.ok(tpStockFull.results.length > 0, 'Stock-only mode with ore in hangar must find matching recipes');
assert.ok(tpStockFull.results.every((r) => r.hasAllInHangar), 'Stock-only results must be 100% covered by hangar inventory');

const tpBuy = Calc.planProductionForTimeWindow({
  minutes: 60,
  mode: 'buy',
  systemId: 'tau_ceti',
  inventory: {}
});
assert.ok(tpBuy.results.length > 0, 'Buy mode must find profitable recipes even with empty hangar');
assert.ok(tpBuy.results.every((r) => r.mineSec === 0), 'Buy mode must have 0 mining seconds');

// 27. Hangar Screenshot OCR Parser (Experimental, .exe-only)
const ocrParsed = Calc.parseHangarOcrLines([
  { text: 'Eisen 175' },
  { text: '49x Nickel' },
  { text: 'Silizium (0.4 m³) 1.250' },
  { text: 'Si1izium 50' },
  { text: 'Unbekanntes UI-Element XYZ' }
]);
const ocrById = Object.fromEntries(ocrParsed.matched.map((m) => [m.itemId, m]));
assert.strictEqual(ocrById.mat_iron.qty, 175, 'OCR parser must extract trailing quantity');
assert.strictEqual(ocrById.mat_iron.confidence, 'exact', 'Exact DE name must have exact confidence');
assert.strictEqual(ocrById.mat_nickel.qty, 49, 'OCR parser must extract leading 49x quantity');
assert.strictEqual(ocrById.mat_silicon.qty, 1300, 'OCR parser must merge duplicate/fuzzy silicon rows (1250 + 50)');
assert.strictEqual(ocrById.mat_silicon.confidence, 'uncertain', 'Merged fuzzy/uncertain match must retain uncertain flag for user review');
assert.ok(ocrParsed.unmatchedLines.includes('Unbekanntes UI-Element XYZ'), 'Unknown lines must stay in unmatchedLines');

// 28. Recipe catalog buy-price vs sell-price valuation (e.g., Resistenzbeschichtung Ionen II)
const evBuy = Calc.evaluateRecipeAdvanced('build_resist_ion_2', 1, 'factory', 'system_1', { valuationMode: 'buy', stockRatio: 1.0 });
const evSell = Calc.evaluateRecipeAdvanced('build_resist_ion_2', 1, 'factory', 'system_1', { valuationMode: 'sell', stockRatio: 1.0 });
const bpBuy = evBuy.ingredients.find((i) => i.id === 'blueprint_resist_ion_2');
const bpSell = evSell.ingredients.find((i) => i.id === 'blueprint_resist_ion_2');
assert.strictEqual(bpBuy.totalCost, 57500, 'Buy mode must use market buy price (57500 Cr at 100% stock) for blueprint');
assert.strictEqual(bpSell.totalCost, 42500, 'Sell mode must use market sell price (42500 Cr at 100% stock) for blueprint');
assert.ok(evBuy.netGain < evSell.netGain, 'Buy-mode net gain must be lower than sell-mode net gain');

// 29. Chronological topological ordering in Goal Calculator (no refinery step after dependent factory step)
for (const tree of [jumpTree, luxTree]) {
  assert.ok(Array.isArray(tree.chronologicalSteps) && tree.chronologicalSteps.length > 0, 'Must provide chronologicalSteps');
  const producedSoFar = new Set();
  const producedAnywhere = new Set();
  for (const st of tree.chronologicalSteps) {
    for (const outId of Object.keys(st.outputs || {})) producedAnywhere.add(outId);
  }
  tree.chronologicalSteps.forEach((st, i) => {
    assert.strictEqual(st.stepNo, i + 1, 'stepNo must be sequential 1..N');
    for (const inId of Object.keys(st.inputs || {})) {
      if (producedAnywhere.has(inId)) {
        assert.ok(producedSoFar.has(inId), `Input ${inId} for step #${st.stepNo} (${st.name}) must be produced in an earlier step`);
      }
    }
    for (const outId of Object.keys(st.outputs || {})) producedSoFar.add(outId);
  });
}

// 30. Multibox / 3-Account Fleet Planner
const mbPresets = Calc.getMultiboxPresets();
assert.ok(Array.isArray(mbPresets) && mbPresets.length >= 4, 'Must provide multibox presets');
const mbStart = mbPresets.find((p) => p.id === 'start_minmax');
assert.ok(mbStart && mbStart.accounts.length === 3, 'start_minmax preset must have 3 accounts');
const mbMiningRes = Calc.simulateMultiboxFleet({ mode: 'mining', systemId: 'system_1', oreId: 'ore_iron_nickel', distAu: 2.5, useRefinery: true, accounts: mbStart.accounts });
assert.strictEqual(mbMiningRes.mode, 'mining');
assert.strictEqual(mbMiningRes.activeCount, 3);
assert.strictEqual(mbMiningRes.minerCount, 2);
assert.strictEqual(mbMiningRes.haulerCount, 1);
assert.ok(mbMiningRes.zeroDowntime === true, '2x Maulwurf + 1x Argonaut should achieve zero downtime');
assert.ok(mbMiningRes.fleetCrPerHour > mbMiningRes.soloCrPerHour, 'Multibox fleet Cr/h must exceed solo Cr/h');
assert.ok(mbMiningRes.efficiencyMultiplier > 1.5, 'Efficiency multiplier should be > 1.5x');

const mbCombatPreset = mbPresets.find((p) => p.id === 'dreadnought_trio');
assert.ok(mbCombatPreset && mbCombatPreset.mode === 'combat', 'Must have dreadnought_trio combat preset');
const mbCombatRes = Calc.simulateMultiboxFleet({ mode: 'combat', systemId: 'system_5', accounts: mbCombatPreset.accounts });
assert.strictEqual(mbCombatRes.mode, 'combat');
assert.strictEqual(mbCombatRes.activeCount, 3);
assert.ok(mbCombatRes.totalDps >= 900, '3x Moskva should have >= 900 total DPS');
assert.strictEqual(mbCombatRes.dreadnoughtReady, true, '3x Moskva should be dreadnoughtReady');
assert.ok(mbCombatRes.fleetClearMin < mbCombatRes.soloClearMin, 'Fleet clear time must be faster than solo');

// 31. Robnex Colony Upgrades: 35 limit without corridors, max 5 pods/center, protein fix, occupancy, build plan
const robFull = { admin: 1, bluedome: 2, clonecenter: 3, clonepod: 11, solar: 4, greenhouse_herb: 5, greenhouse_hemp: 2, insects: 2, pump: 3, mixer: 1, excavator: 1, hub: 5, corridor: 18 };
const simFull = Calc.simulateColony(robFull, { systemId: 'system_1' });
assert.strictEqual(simFull.totalBuildings, 35, 'Corridors and hubs must not count toward 35 building limit');
assert.strictEqual(simFull.corridorCount, 23);

const simTooManyPods = Calc.simulateColony({ admin: 1, bluedome: 1, clonecenter: 1, clonepod: 6, solar: 2 }, { systemId: 'system_1' });
assert.ok(simTooManyPods.warnings.some((w) => w.includes('max. 5 je Zentrum')), 'Must warn when clonepod > clonecenter * 5');

// Protein fix: when clone production > need, protein consumption must follow min(need, production)
const simLowNeed = Calc.simulateColony({ admin: 1, bluedome: 1, clonecenter: 2, clonepod: 10, solar: 2, pump: 1 }, { systemId: 'system_1' });
assert.ok(simLowNeed.clonesProducedPerHr > simLowNeed.clonesNeededPerHr, 'Setup has surplus clone production');
assert.ok(Math.abs(simLowNeed.balances.bio_protein - (-simLowNeed.clonesNeededPerHr)) < 0.2, 'Protein consumption must equal min(need, prod)');

const occSug = Calc.suggestColonyOccupancy({ admin: 1, bluedome: 1, clonecenter: 1, clonepod: 1, solar: 2, greenhouse_herb: 2 }, {});
assert.ok(occSug.activeWorkSlots <= occSug.maxClonesCap, 'Suggested occupancy must fit within worker capacity');

const robMini = { admin: 1, bluedome: 1, clonecenter: 1, clonepod: 5, solar: 2, greenhouse_herb: 3, greenhouse_hemp: 1, insects: 1, pump: 2, mixer: 1, excavator: 1 };
const planDiff = Calc.calculateColonyBuildPlan(robFull, { onlyUpgrade: true, baseCounts: robMini, systemId: 'system_2' });
assert.ok(planDiff.kits.length > 0 && planDiff.buildTotalCost > 0, 'Upgrade build plan must compute positive kit diff and costs');
assert.ok(planDiff.t1Materials.length > 0 && planDiff.t2t3Intermediates.length > 0, 'Build plan must separate T1 materials and T2/T3 intermediates');

console.log('ALL TESTS PASSED!');

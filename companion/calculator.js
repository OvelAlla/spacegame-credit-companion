// Calculation engine for SPACE GAME Credit Companion (0.7.2-alpha formulas)
// Works both in browser (window.SpaceGameCalc) and Node.js (module.exports).

(function (root) {
  'use strict';

  function getData(customData) {
    if (customData) return customData;
    if (typeof root.SPACE_GAME_DATA !== 'undefined') return root.SPACE_GAME_DATA;
    if (typeof require === 'function') {
      return require('./game-data.js');
    }
    throw new Error('SPACE_GAME_DATA ist nicht geladen.');
  }

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function getJumpDistance(fromSystem, toSystem, data) {
    const D = getData(data);
    if (fromSystem === toSystem) return 0;
    const row = D.jumpDistances && D.jumpDistances[fromSystem];
    if (row && row[toSystem] != null) return row[toSystem];
    return 99;
  }

  function wildcardMatch(pattern, str) {
    if (!pattern.includes('*')) return pattern === str;
    const escaped = pattern.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*');
    return new RegExp('^' + escaped + '$').test(str);
  }

  function isItemSoldAtSystem(itemId, systemId, data) {
    const D = getData(data);
    const sys = D.systems[systemId];
    if (!sys) return false;
    const item = D.items[itemId];
    if (!item || item.basePrice <= 0) return false;
    for (const pat of sys.notSold || []) {
      if (wildcardMatch(pat, itemId)) return false;
    }
    return true;
  }

  function getEffectiveTargetStock(itemId, systemId, data) {
    const D = getData(data);
    const item = typeof itemId === 'string' ? D.items[itemId] : itemId;
    if (!item) return 100;
    const ov = item.marketOverrides && item.marketOverrides[systemId];
    if (ov && ov.target_stock != null) {
      return ov.target_stock;
    }
    return (item.targetStock || 100) * (item.coreDepth || 1);
  }

  function getEffectiveMaxStock(itemId, systemId, data) {
    const D = getData(data);
    const item = typeof itemId === 'string' ? D.items[itemId] : itemId;
    if (!item) return 500;
    const ov = item.marketOverrides && item.marketOverrides[systemId];
    if (ov && ov.max_stock != null) {
      return ov.max_stock;
    }
    const effTarget = getEffectiveTargetStock(item, systemId, D);
    const baseMax = (item.maxStock || 500) * (item.coreDepth || 1);
    return Math.max(baseMax, effTarget * 2);
  }

  function getSystemBasePrice(itemId, systemId, data) {
    const D = getData(data);
    const item = typeof itemId === 'string' ? D.items[itemId] : itemId;
    if (!item || !item.basePrice) return 0;
    if (item.fixedPrice) return item.basePrice;

    const ov = item.marketOverrides && item.marketOverrides[systemId];
    if (ov && ov.markup != null) {
      return item.basePrice * (1 + ov.markup);
    }

    if (Array.isArray(item.originSystems) && item.originSystems.length > 0) {
      if (item.originSystems.includes(systemId)) {
        return item.basePrice;
      }
      let minDist = Infinity;
      for (const origSys of item.originSystems) {
        const d = getJumpDistance(systemId, origSys, D);
        if (d < minDist) minDist = d;
      }
      if (minDist > 0 && minDist < 99) {
        const rate = item.originGood
          ? D.marketConfig.originGoodsMarkupPerJump
          : D.marketConfig.markupPerJump;
        return item.basePrice * Math.pow(1 + rate, minDist);
      }
    }

    return item.basePrice;
  }

  function getStartStock(itemId, systemId, stockRatio, customStartStock, data) {
    const D = getData(data);
    const item = typeof itemId === 'string' ? D.items[itemId] : itemId;
    const effTarget = getEffectiveTargetStock(item, systemId, D);
    const maxStock = getEffectiveMaxStock(item, systemId, D);
    if (customStartStock != null) {
      return clamp(Math.round(customStartStock), 0, maxStock);
    }
    const r = stockRatio != null ? stockRatio : 1.0;
    return clamp(Math.round(effTarget * r), 0, maxStock);
  }

  function getUnitPriceFactor(effTarget, stock, data) {
    const D = getData(data);
    const ratio = (effTarget + 3) / (Math.max(0, stock) + 3);
    const raw = Math.pow(ratio, D.marketConfig.elasticity);
    return clamp(raw, D.marketConfig.minFactor, D.marketConfig.maxFactor);
  }

  function simulateMarketSell(itemId, qty, systemId, stockRatio, customStartStock, data) {
    const D = getData(data);
    const item = D.items[itemId];
    const count = Math.floor(qty || 0);
    if (!item || count <= 0 || item.notBought || item.basePrice <= 0) {
      return { totalCredits: 0, avgUnitPrice: 0, startUnitPrice: 0, endUnitPrice: 0, endStock: customStartStock || 0 };
    }

    const effTarget = getEffectiveTargetStock(item, systemId, D);
    const maxStock = getEffectiveMaxStock(item, systemId, D);
    const sysBase = getSystemBasePrice(item, systemId, D);
    const spreadSell = 1 - D.marketConfig.spread / 2;

    let stock = getStartStock(item, systemId, stockRatio, customStartStock, D);
    let total = 0;
    let startUnit = 0;
    let endUnit = 0;

    for (let i = 0; i < count; i++) {
      const f = getUnitPriceFactor(effTarget, stock, D);
      const unitPrice = sysBase * f * spreadSell;
      if (i === 0) startUnit = unitPrice;
      endUnit = unitPrice;
      total += unitPrice;
      stock = Math.min(maxStock, stock + 1);
    }

    return {
      totalCredits: total,
      avgUnitPrice: total / count,
      startUnitPrice: startUnit,
      endUnitPrice: endUnit,
      endStock: stock
    };
  }

  function simulateMarketBuy(itemId, qty, systemId, stockRatio, customStartStock, data) {
    const D = getData(data);
    const item = D.items[itemId];
    const count = Math.floor(qty || 0);
    if (!item || count <= 0 || item.basePrice <= 0) {
      return { totalCredits: 0, avgUnitPrice: 0, startUnitPrice: 0, endUnitPrice: 0, endStock: customStartStock || 0 };
    }

    const spreadBuy = 1 + D.marketConfig.spread / 2;
    if (item.fixedPrice) {
      const unit = Math.round(item.basePrice * spreadBuy);
      return {
        totalCredits: unit * count,
        avgUnitPrice: unit,
        startUnitPrice: unit,
        endUnitPrice: unit,
        endStock: customStartStock != null ? customStartStock : getEffectiveTargetStock(item, systemId, D)
      };
    }

    const effTarget = getEffectiveTargetStock(item, systemId, D);
    const sysBase = getSystemBasePrice(item, systemId, D);
    let stock = getStartStock(item, systemId, stockRatio, customStartStock, D);
    let total = 0;
    let startUnit = 0;
    let endUnit = 0;

    for (let i = 0; i < count; i++) {
      const f = getUnitPriceFactor(effTarget, stock, D);
      const unitPrice = sysBase * f * spreadBuy;
      if (i === 0) startUnit = unitPrice;
      endUnit = unitPrice;
      total += unitPrice;
      if (stock > 0) stock -= 1;
    }

    return {
      totalCredits: total,
      avgUnitPrice: total / count,
      startUnitPrice: startUnit,
      endUnitPrice: endUnit,
      endStock: stock
    };
  }

  function getRecipeOutputs(recipe, batches, facilityId, data) {
    const D = getData(data);
    const fac = D.facilities[facilityId];
    const eff = recipe.fullYield ? 1.0 : (fac ? fac.efficiency : 1.0);
    const outs = {};
    let refineryFeePerBatch = 0;

    for (const [outId, rawQty] of Object.entries(recipe.outputs || {})) {
      const perBatch = Math.floor(rawQty * eff);
      if (perBatch > 0) {
        outs[outId] = perBatch * batches;
        if (facilityId === 'refinery' && fac && fac.fee) {
          const bp = D.items[outId]?.basePrice || 0;
          refineryFeePerBatch += perBatch * bp * fac.fee;
        }
      }
    }

    const creditFeePerBatch = recipe.inputs?.credits || 0;
    return {
      outputs: outs,
      refineryFee: Math.round(refineryFeePerBatch * batches),
      creditFee: creditFeePerBatch * batches
    };
  }

  function resolveStockForItem(itemId, systemId, stockRatio, itemStockRatios, data) {
    const specific = itemStockRatios && itemStockRatios[itemId] != null ? itemStockRatios[itemId] : null;
    const r = specific != null ? specific : stockRatio;
    return getStartStock(itemId, systemId, r, null, data);
  }

  function evaluateRecipe(recipeId, batches, facilityId, systemId, options, data) {
    const D = getData(data);
    const opts = options || {};
    const sysId = systemId || 'system_1';
    const stockRatio = opts.stockRatio != null ? opts.stockRatio : 1.0;
    const itemStockRatios = opts.itemStockRatios || {};
    const bCount = Math.max(1, Math.floor(batches || 1));

    const recipe = D.recipes.find((r) => r.id === recipeId);
    if (!recipe) return null;

    const chosenFac = facilityId || recipe.facilities[0] || 'factory';
    const fac = D.facilities[chosenFac] || D.facilities.factory;
    const { outputs, refineryFee, creditFee } = getRecipeOutputs(recipe, bCount, chosenFac, D);

    let inputSellValue = 0;
    let inputVolume = 0;
    for (const [inId, q] of Object.entries(recipe.inputs || {})) {
      if (inId === 'credits') continue;
      const totalQ = q * bCount;
      const startSt = resolveStockForItem(inId, sysId, stockRatio, itemStockRatios, D);
      inputSellValue += simulateMarketSell(inId, totalQ, sysId, null, startSt, D).totalCredits;
      inputVolume += totalQ * (D.items[inId]?.volume || 0);
    }

    let outputSellValue = 0;
    let outputVolume = 0;
    for (const [outId, totalQ] of Object.entries(outputs)) {
      const startSt = resolveStockForItem(outId, sysId, stockRatio, itemStockRatios, D);
      outputSellValue += simulateMarketSell(outId, totalQ, sysId, null, startSt, D).totalCredits;
      outputVolume += totalQ * (D.items[outId]?.volume || 0);
    }

    const totalFees = refineryFee + creditFee;
    const netGain = outputSellValue - totalFees - inputSellValue;
    const costBase = inputSellValue + totalFees;
    const marginPct = costBase > 0 ? (netGain / costBase) * 100 : 0;

    const singleSec = Math.round(recipe.duration * (fac.durationFactor || 1) * bCount);
    const lines = fac.lines || 1;
    const parallelBatches = Math.ceil(bCount / lines);
    const parallelSec = Math.round(recipe.duration * (fac.durationFactor || 1) * parallelBatches);

    return {
      recipeId: recipe.id,
      name: recipe.name,
      facilityId: chosenFac,
      facilityName: fac.name,
      batches: bCount,
      inputs: recipe.inputs,
      outputs,
      inputVolume: Number(inputVolume.toFixed(2)),
      outputVolume: Number(outputVolume.toFixed(2)),
      inputSellValue: Math.round(inputSellValue),
      outputSellValue: Math.round(outputSellValue),
      refineryFee,
      creditFee,
      totalFees,
      netGain: Math.round(netGain),
      marginPct: Number(marginPct.toFixed(1)),
      durationSingleSec: singleSec,
      durationParallelSec: parallelSec,
      crPerMin: parallelSec > 0 ? Math.round((netGain / parallelSec) * 60) : 0
    };
  }

  function scheduleParallelLines(steps, lineCount) {
    const n = Math.max(1, lineCount || 1);
    const lineLoads = new Array(n).fill(0);
    // Expand batches into individual jobs sorted longest-first for accurate LPT wall-clock time
    const jobs = [];
    for (const s of steps) {
      for (let i = 0; i < s.batches; i++) {
        jobs.push(s.durationPerBatch);
      }
    }
    jobs.sort((a, b) => b - a);
    for (const dur of jobs) {
      let minIdx = 0;
      for (let i = 1; i < n; i++) {
        if (lineLoads[i] < lineLoads[minIdx]) minIdx = i;
      }
      lineLoads[minIdx] += dur;
    }
    return Math.round(Math.max(0, ...lineLoads));
  }

  const SMELTING_RECIPE_IDS = new Set([
    'smelt_silicate',
    'smelt_scrap_raw',
    'smelt_scrap_large',
    'smelt_iron_nickel',
    'smelt_carbon',
    'melt_comet_ice',
    'extract_helium3',
    'sort_alien_shards'
  ]);

  function optimizeInventory(inventoryMap, options, data) {
    const D = getData(data);
    const opts = options || {};
    const systemId = opts.systemId || 'system_1';
    const sys = D.systems[systemId] || D.systems.system_1;
    const stockRatio = opts.stockRatio != null ? opts.stockRatio : 1.0;
    const itemStockRatios = opts.itemStockRatios || {};
    const useRefinery = opts.useRefinery !== false && sys.facilitiesAvailable.includes('refinery');
    const includeSmelting = opts.includeSmelting !== false;
    const allowCreditFeeRecipes = Boolean(opts.allowCreditFeeRecipes);
    const cargoCapacity = opts.cargoCapacity || 160;

    // Clean starting inventory
    const initialInv = {};
    for (const [id, rawQty] of Object.entries(inventoryMap || {})) {
      if (id === 'credits' || !D.items[id]) continue;
      const q = Math.floor(Number(rawQty) || 0);
      if (q > 0) initialInv[id] = q;
    }

    // Raw sell value (selling input items directly without processing)
    let rawSellTotal = 0;
    let rawVolume = 0;
    for (const [id, q] of Object.entries(initialInv)) {
      const startSt = resolveStockForItem(id, systemId, stockRatio, itemStockRatios, D);
      rawSellTotal += simulateMarketSell(id, q, systemId, null, startSt, D).totalCredits;
      rawVolume += q * (D.items[id]?.volume || 0);
    }

    const workingInv = { ...initialInv };
    const smeltingSteps = [];
    let refineryFees = 0;
    let creditFees = 0;

    // Step 1: Smelting / Refining / Shard-sorting
    if (includeSmelting) {
      for (const r of D.recipes) {
        if (!SMELTING_RECIPE_IDS.has(r.id)) continue;
        const inputEntries = Object.entries(r.inputs || {}).filter(([k]) => k !== 'credits');
        if (inputEntries.length !== 1) continue;
        const [inId, inQty] = inputEntries[0];
        const avail = workingInv[inId] || 0;
        const batches = Math.floor(avail / inQty);
        if (batches <= 0) continue;

        let facId = null;
        if (r.facilities.includes('refinery') && useRefinery) {
          facId = 'refinery';
        } else if (r.facilities.includes('ship_smelter')) {
          facId = 'ship_smelter';
        } else if (r.facilities.includes('factory') && sys.facilitiesAvailable.includes('factory')) {
          facId = 'factory';
        }
        if (!facId) continue;

        const ev = evaluateRecipe(r.id, batches, facId, systemId, { stockRatio, itemStockRatios }, D);
        if (!ev || ev.netGain <= 0) continue;

        workingInv[inId] -= inQty * batches;
        if (workingInv[inId] <= 0) delete workingInv[inId];

        for (const [outId, outQty] of Object.entries(ev.outputs)) {
          workingInv[outId] = (workingInv[outId] || 0) + outQty;
        }
        refineryFees += ev.refineryFee;
        creditFees += ev.creditFee;

        const fac = D.facilities[facId];
        smeltingSteps.push({
          recipeId: r.id,
          name: r.name,
          facilityId: facId,
          facilityName: fac.name,
          batches,
          inputs: { [inId]: inQty * batches },
          outputs: ev.outputs,
          fee: ev.refineryFee + ev.creditFee,
          durationPerBatch: Math.round(r.duration * (fac.durationFactor || 1))
        });
      }
    }

    // Initialize simulated market stock to exact final basket stock levels:
    // simStock[id] = baseStartStock[id] + workingInv[id]
    const baseStartStock = {};
    const simStock = {};
    for (const id of Object.keys(D.items)) {
      const st = resolveStockForItem(id, systemId, stockRatio, itemStockRatios, D);
      baseStartStock[id] = st;
      simStock[id] = st + (workingInv[id] || 0);
    }

    // Eligible crafting recipes for Step 2 (Factory / Lab / Refinery secondary)
    const craftRecipes = D.recipes.filter((r) => {
      if (SMELTING_RECIPE_IDS.has(r.id)) return false;
      if (r.id === 'open_seed_vault' || r.id === 'fill_jump_tank' || r.id === 'melt_alien_metal') return false;
      if (Object.keys(r.outputs || {}).some((o) => o.startsWith('hull_'))) return false;
      if (Array.isArray(r.systems) && !r.systems.includes(systemId)) return false;

      const hasFac = r.facilities.some((f) => {
        if (f === 'refinery') return useRefinery;
        if (f === 'ship_smelter') return !useRefinery;
        return sys.facilitiesAvailable.includes(f);
      });
      if (!hasFac) return false;
      if (!allowCreditFeeRecipes && (r.inputs?.credits || 0) > 0) return false;
      return true;
    });

    const factoryCounts = {}; // key: recipeId|facId -> { recipe, facId, batches }
    let iter = 0;
    const MAX_ITER = 2000;

    while (iter++ < MAX_ITER) {
      let bestMove = null;
      let bestScore = 0;

      for (const r of craftRecipes) {
        // Check resource availability
        let canCraft = true;
        for (const [inId, inQty] of Object.entries(r.inputs || {})) {
          if (inId === 'credits') continue;
          if ((workingInv[inId] || 0) < inQty) {
            canCraft = false;
            break;
          }
        }
        if (!canCraft) continue;

        // Pick best facility available for this recipe
        let chosenFac = null;
        if (r.facilities.includes('factory') && sys.facilitiesAvailable.includes('factory')) chosenFac = 'factory';
        else if (r.facilities.includes('lab') && sys.facilitiesAvailable.includes('lab')) chosenFac = 'lab';
        else if (r.facilities.includes('refinery') && useRefinery) chosenFac = 'refinery';
        else if (r.facilities.includes('ship_smelter')) chosenFac = 'ship_smelter';
        if (!chosenFac) continue;

        const { outputs, refineryFee, creditFee } = getRecipeOutputs(r, 1, chosenFac, D);
        const totalFee = refineryFee + creditFee;

        // Exact telescoping marginal revenue delta on the market curve
        let removedInputRev = 0;
        for (const [inId, inQty] of Object.entries(r.inputs || {})) {
          if (inId === 'credits') continue;
          const prevStart = Math.max(baseStartStock[inId], simStock[inId] - inQty);
          removedInputRev += simulateMarketSell(inId, inQty, systemId, null, prevStart, D).totalCredits;
        }

        let addedOutputRev = 0;
        for (const [outId, outQty] of Object.entries(outputs)) {
          addedOutputRev += simulateMarketSell(outId, outQty, systemId, null, simStock[outId], D).totalCredits;
        }

        const deltaNet = addedOutputRev - removedInputRev - totalFee;
        if (deltaNet <= 0.5) continue;

        // Score by marginal ROI on input value (tie-break by absolute gain) so smaller efficient steps beat bloated recipes
        const denom = Math.max(100, removedInputRev + totalFee);
        const score = deltaNet / denom + deltaNet * 1e-6;

        if (score > bestScore) {
          bestScore = score;
          bestMove = { recipe: r, facId: chosenFac, outputs, refineryFee, creditFee, deltaNet };
        }
      }

      if (!bestMove) break;

      const { recipe, facId, outputs, refineryFee, creditFee } = bestMove;
      for (const [inId, inQty] of Object.entries(recipe.inputs || {})) {
        if (inId === 'credits') continue;
        workingInv[inId] -= inQty;
        if (workingInv[inId] <= 0) delete workingInv[inId];
        simStock[inId] -= inQty;
      }
      for (const [outId, outQty] of Object.entries(outputs)) {
        workingInv[outId] = (workingInv[outId] || 0) + outQty;
        simStock[outId] += outQty;
      }

      refineryFees += refineryFee;
      creditFees += creditFee;

      const key = recipe.id + '|' + facId;
      if (!factoryCounts[key]) {
        factoryCounts[key] = { recipe, facId, batches: 0 };
      }
      factoryCounts[key].batches += 1;
    }

    const factorySteps = Object.values(factoryCounts).map(({ recipe, facId, batches }) => {
      const fac = D.facilities[facId];
      const { outputs, refineryFee, creditFee } = getRecipeOutputs(recipe, batches, facId, D);
      const inputsScaled = {};
      for (const [k, v] of Object.entries(recipe.inputs || {})) {
        if (k === 'credits') continue;
        inputsScaled[k] = v * batches;
      }
      return {
        recipeId: recipe.id,
        name: recipe.name,
        facilityId: facId,
        facilityName: fac.name,
        batches,
        inputs: inputsScaled,
        outputs,
        fee: refineryFee + creditFee,
        durationPerBatch: Math.round(recipe.duration * (fac.durationFactor || 1))
      };
    });

    // Final itemized sell summary (selling final workingInv at starting market stocks)
    let optimizedSellTotal = 0;
    let totalVolume = 0;
    const sellItems = [];

    for (const [id, q] of Object.entries(workingInv)) {
      if (q <= 0) continue;
      const item = D.items[id];
      const startSt = baseStartStock[id];
      const sellRes = simulateMarketSell(id, q, systemId, null, startSt, D);
      const vol = q * (item?.volume || 0);
      optimizedSellTotal += sellRes.totalCredits;
      totalVolume += vol;
      sellItems.push({
        id,
        name: item?.name || id,
        qty: q,
        volume: Number(vol.toFixed(2)),
        credits: Math.round(sellRes.totalCredits),
        avgUnitPrice: Math.round(sellRes.avgUnitPrice)
      });
    }
    sellItems.sort((a, b) => b.credits - a.credits);

    const netAfterFees = optimizedSellTotal - refineryFees - creditFees;
    const netGainCredits = netAfterFees - rawSellTotal;
    const netGainPercent = rawSellTotal > 0 ? (netGainCredits / rawSellTotal) * 100 : 0;

    // Wall-clock durations per facility type
    const smeltRefSteps = smeltingSteps.filter((s) => s.facilityId === 'refinery');
    const smeltShipSteps = smeltingSteps.filter((s) => s.facilityId === 'ship_smelter');
    const facStepsOnly = factorySteps.filter((s) => s.facilityId === 'factory');
    const labStepsOnly = factorySteps.filter((s) => s.facilityId === 'lab');
    const refExtraSteps = factorySteps.filter((s) => s.facilityId === 'refinery');

    const refineryDurationSec = scheduleParallelLines([...smeltRefSteps, ...refExtraSteps], D.facilities.refinery.lines);
    const shipSmelterDurationSec = scheduleParallelLines(smeltShipSteps, 1);
    const factoryDurationSec = scheduleParallelLines(facStepsOnly, D.facilities.factory.lines);
    const labDurationSec = scheduleParallelLines(labStepsOnly, D.facilities.lab.lines);

    return {
      systemId,
      initialInv,
      rawSellTotal: Math.round(rawSellTotal),
      rawVolume: Number(rawVolume.toFixed(2)),
      optimizedSellTotal: Math.round(optimizedSellTotal),
      refineryFees: Math.round(refineryFees),
      creditFees: Math.round(creditFees),
      netAfterFees: Math.round(netAfterFees),
      netGainCredits: Math.round(netGainCredits),
      netGainPercent: Number(netGainPercent.toFixed(1)),
      totalVolume: Number(totalVolume.toFixed(2)),
      fitsInCargo: totalVolume <= cargoCapacity,
      cargoCapacity,
      smeltingSteps,
      factorySteps,
      sellItems,
      durationsSec: {
        refinery: refineryDurationSec,
        shipSmelter: shipSmelterDurationSec,
        factory: factoryDurationSec,
        lab: labDurationSec,
        totalProcessing: refineryDurationSec + shipSmelterDurationSec + factoryDurationSec + labDurationSec
      }
    };
  }

  function calcTravelCost(distAu, systemId, hasSolar, data) {
    const D = getData(data);
    const sys = D.systems[systemId] || D.systems.system_1;
    // Standard Drive I/II averages: ~1.5 + 3 * AU fuel and ~2 + 1.5 * AU % wear per one-way warp
    const oneWayFuel = 1.5 + 3.0 * distAu;
    const roundTripFuel = oneWayFuel * 2;
    const fuelPrice = D.items.fuel_co_o2 ? D.items.fuel_co_o2.basePrice * 1.15 : 115;
    const fuelCost = roundTripFuel * fuelPrice;

    const oneWayWearPct = 2.0 + 1.5 * distAu;
    const roundTripWearPct = oneWayWearPct * 2;
    const repairCost = roundTripWearPct * (sys.warpRepairPerPercent || 130);

    // One-way warp time: calc (6 s) + dist / (2 AU/s) + approach/dock (~45 s)
    const roundTripSec = 2 * (6 + distAu / 2 + 45);
    return {
      roundTripFuel: Number(roundTripFuel.toFixed(1)),
      roundTripWearPct: Number(roundTripWearPct.toFixed(1)),
      totalCost: Math.round(fuelCost + repairCost),
      roundTripSec: Math.round(roundTripSec),
      solarBonusNote: hasSolar ? 'Solarzelle deckt Bord-Schmelze/Laser im inneren Gürtel' : null
    };
  }

  function analyzeCargoFit(netCargo, batchSize, yieldPerCycle, cycleSec) {
    const cSec = cycleSec || 30;
    const free = Math.max(0, Number(netCargo || 0));
    const bSize = Math.max(1, Number(batchSize || 40));
    const ypc = Math.max(0.1, Number(yieldPerCycle || 15));

    const fullBatches = Math.floor(free / bSize);
    const oreForFullBatches = fullBatches * bSize;
    const leftoverM3 = Number((free - oreForFullBatches).toFixed(2));
    const cyclesForFullBatches = oreForFullBatches > 0 ? Math.ceil(oreForFullBatches / ypc) : 0;
    const mineSecForFullBatches = cyclesForFullBatches * cSec;
    const lastCycleFill = oreForFullBatches > 0
      ? Number((oreForFullBatches - (cyclesForFullBatches - 1) * ypc).toFixed(2))
      : 0;
    const lastCycleEfficiencyPct = oreForFullBatches > 0
      ? Math.min(100, Math.round((lastCycleFill / ypc) * 100))
      : 100;
    const missingForNextBatch = Number(((fullBatches + 1) * bSize - free).toFixed(2));

    const fullCyclesInCargo = Math.floor(free / ypc);
    const oreByFullCycles = Number((fullCyclesInCargo * ypc).toFixed(2));
    const partialExtraM3 = Number((free - oreByFullCycles).toFixed(2));

    const hasBatchTrap = fullBatches === 0 || missingForNextBatch <= 10 || leftoverM3 >= bSize * 0.55;
    const hasCycleWaste = oreForFullBatches > 0 && lastCycleEfficiencyPct < 75;

    let warning = null;
    if (fullBatches === 0) {
      warning = `Zu wenig Platz: Bei ${free} m³ frei passt keine volle ${bSize}er-Charge (fehlen ${missingForNextBatch} m³).`;
    } else if (hasBatchTrap) {
      warning = `Chargen-Falle: Bei ${free} m³ frei passen nur ${fullBatches}× ${bSize}er-Chargen (${oreForFullBatches} m³ = ${cyclesForFullBatches} Zyklen). ${leftoverM3} m³ bleiben ungenutzt – für Charge ${fullBatches + 1} fehlen nur ${missingForNextBatch} m³!`;
    } else if (hasCycleWaste) {
      warning = `Zyklus-Rest: ${oreForFullBatches} m³ brauchen ${cyclesForFullBatches} Zyklen (letzter Zyklus lädt nur ${lastCycleFill} / ${Number(ypc.toFixed(2))} m³ = ${lastCycleEfficiencyPct} %).`;
    }

    return {
      netCargo: Number(free.toFixed(2)),
      batchSize: bSize,
      yieldPerCycle: Number(ypc.toFixed(2)),
      fullBatches,
      oreForFullBatches,
      leftoverM3,
      cyclesForFullBatches,
      mineSecForFullBatches,
      lastCycleFill,
      lastCycleEfficiencyPct,
      missingForNextBatch,
      fullCyclesInCargo,
      oreByFullCycles,
      partialExtraM3,
      hasBatchTrap,
      hasCycleWaste,
      warning
    };
  }

  function getCargoFitOverview(netCargo, yieldPerCycle) {
    const groups = [
      { key: 'ore_40', label: 'Eisen-Nickel / Kohle (40er)', batchSize: 40 },
      { key: 'ore_60', label: 'Silikat / Helium-3 (60er)', batchSize: 60 },
      { key: 'ore_20', label: 'Kometeneis (20er)', batchSize: 20 },
      { key: 'scrap_120', label: 'Rohschrott (120er)', batchSize: 120 }
    ];
    return groups.map((g) => ({
      ...g,
      ...analyzeCargoFit(netCargo, g.batchSize, yieldPerCycle, 30)
    }));
  }

  function rankActivities(config, data) {
    const D = getData(data);
    const cfg = config || {};
    const ship = D.ships.find((s) => s.id === (cfg.shipId || 'hull_starter_utility')) || D.ships[0];
    const systemId = cfg.systemId || 'system_1';
    const sys = D.systems[systemId] || D.systems.system_1;
    const cargo = Math.max(10, Number(cfg.cargoCapacity || ship.cargoCapacity));
    const cargoReserve = cfg.cargoReserve != null ? Math.max(0, Number(cfg.cargoReserve)) : 5;
    const netCargo = Math.max(10, Number((cargo - cargoReserve).toFixed(2)));
    const maxHighSlots = (ship && ship.slots && Array.isArray(ship.slots.high)) ? ship.slots.high.length : 4;
    const laserCount = maxHighSlots > 0
      ? Math.max(1, Math.min(maxHighSlots, Number(cfg.laserCount || 1)))
      : 0;
    const laserTier = Number(cfg.laserTier || 1);
    const lensId = cfg.lensType || 'part_focus_lens';
    const lensItem = D.items[lensId] || D.items.part_focus_lens;
    const hasSmelter = cfg.hasSmelter !== false;
    const hasScrapCutter = Boolean(cfg.hasScrapCutter);
    const hasSolar = Boolean(cfg.hasSolar);
    const stockRatio = cfg.stockRatio != null ? cfg.stockRatio : 1.0;
    const itemStockRatios = cfg.itemStockRatios || {};

    const yieldPerCycle = (laserTier === 2 ? 25 : 15) * laserCount * (1 + (ship.miningYieldBonus || 0)) * (lensItem.lensYield || 1.0);
    const cycleSec = 30;

    // Lens wear cost per discrete mining cycle across all active lasers
    const lensPrice = (lensItem.basePrice || 580) * 1.15;
    const lensCostPerCycleAllLasers = (lensPrice / (lensItem.lensCycles || 10)) * laserCount;

    const activities = [];

    // 1. Evaluate Mining options for each ore site in the system (only if hull has high slots)
    if (laserCount > 0) {
      for (const site of sys.oreSites || []) {
      const oreId = site.oreId;
      const oreRecipe = D.recipes.find((r) => r.inputs && r.inputs[oreId] != null);
      if (!oreRecipe) continue;

      const batchSize = oreRecipe.inputs[oreId];
      const travel = calcTravelCost(site.avgAu, systemId, hasSolar, D);
      const hasRefinery = sys.facilitiesAvailable.includes('refinery');
      const hasFactory = sys.facilitiesAvailable.includes('factory');

      // Mode A: Refinery (+ optional Factory)
      if (hasRefinery) {
        const fit = analyzeCargoFit(netCargo, batchSize, yieldPerCycle, cycleSec);
        if (fit.fullBatches >= 1) {
          const usableCargo = fit.oreForFullBatches;
          const opt = optimizeInventory({ [oreId]: usableCargo }, {
            systemId,
            stockRatio,
            itemStockRatios,
            useRefinery: true,
            includeSmelting: true,
            cargoCapacity: netCargo
          }, D);

          const mineSec = fit.mineSecForFullBatches;
          const refineryStopSec = Math.max(30, opt.durationsSec.refinery);
          const factoryStopSec = hasFactory ? opt.durationsSec.factory + 45 : 0;
          const totalSec = travel.roundTripSec + mineSec + refineryStopSec + factoryStopSec;
          const lensCost = fit.cyclesForFullBatches * lensCostPerCycleAllLasers;
          const netProfit = opt.netAfterFees - travel.totalCost - lensCost;
          const crPerHour = totalSec > 0 ? Math.round((netProfit / totalSec) * 3600) : 0;

          const usesFactory = hasFactory && opt.factorySteps.length > 0;
          activities.push({
            id: `mine_ref_${oreId}`,
            type: 'mining',
            title: `${site.oreName} → Raffinerie${usesFactory ? ' + Fabrik' : ''}`,
            subtitle: `${site.placeName} (~${site.avgAu} AU) · ${fit.fullBatches}× ${batchSize} = ${usableCargo} m³ (${fit.cyclesForFullBatches} Zyklen)`,
            crPerHour,
            crPerTrip: Math.round(netProfit),
            tripMinutes: Number((totalSec / 60).toFixed(1)),
            travelCost: Math.round(travel.totalCost + lensCost),
            recommended: true,
            cargoFit: fit,
            cargoWarning: fit.warning,
            tags: [
              usesFactory ? 'Fabrik-Veredelung' : 'Raffinerie',
              `${fit.fullBatches}× ${batchSize}er`,
              `${fit.cyclesForFullBatches} Zyklen`,
              `${site.avgAu} AU`
            ],
            advice: opt.factorySteps.length > 0
              ? `Schmelzen in Raffinerie, dann in der Fabrik verarbeiten: ${opt.factorySteps.slice(0, 3).map((s) => `${s.batches}× ${s.name}`).join(', ')}.`
              : `In der Raffinerie veredeln (${opt.refineryFees.toLocaleString('de-DE')} Cr Gebühr) und am Stationsmarkt verkaufen.`,
            details: opt
          });
        }
      }

      // Mode B: On-board Smelter compression loop (only if recipe supports ship_smelter)
      if (hasSmelter && oreRecipe.facilities.includes('ship_smelter') && netCargo >= batchSize) {
        const smeltedRes = getRecipeOutputs(oreRecipe, 1, 'ship_smelter', D);
        let compressedVol = 0;
        for (const [outId, q] of Object.entries(smeltedRes.outputs)) {
          if (outId === 'mat_slag') continue; // discard slag in belt!
          compressedVol += q * (D.items[outId]?.volume || 0);
        }
        const workingSpace = Math.max(compressedVol, netCargo - batchSize * 0.5);
        const batchesToFillCargo = Math.max(1, Math.floor(workingSpace / Math.max(0.5, compressedVol)));
        const cappedBatches = Math.min(batchesToFillCargo, 18); // realistic ~30 min max session per trip
        const rawMined = cappedBatches * batchSize;

        // Calculate compressed inventory (without slag)
        const compressedInv = {};
        for (const [outId, q] of Object.entries(smeltedRes.outputs)) {
          if (outId === 'mat_slag') continue;
          compressedInv[outId] = q * cappedBatches;
        }

        const postOpt = optimizeInventory(compressedInv, {
          systemId,
          stockRatio,
          itemStockRatios,
          useRefinery: false,
          includeSmelting: false,
          cargoCapacity: netCargo
        }, D);

        const smeltCycles = Math.ceil(rawMined / yieldPerCycle);
        const mineSec = smeltCycles * cycleSec;
        const smeltDuration = Math.round(oreRecipe.duration * 1.5 * cappedBatches);
        // Ship smelter runs largely in parallel with mining
        const activeWaitSec = Math.max(mineSec, smeltDuration * 0.65);
        const factoryStopSec = hasFactory ? postOpt.durationsSec.factory + 45 : 0;
        const totalSec = travel.roundTripSec + activeWaitSec + factoryStopSec;
        const lensCost = smeltCycles * lensCostPerCycleAllLasers;
        const netProfit = postOpt.netAfterFees - travel.totalCost - lensCost;
        const crPerHour = totalSec > 0 ? Math.round((netProfit / totalSec) * 3600) : 0;

        const usesFactory = hasFactory && postOpt.factorySteps.length > 0;
        activities.push({
          id: `mine_ship_${oreId}`,
          type: 'mining_smelt',
          title: `${site.oreName} (Bord-Schmelze im Gürtel)${usesFactory ? ' + Fabrik' : ''}`,
          subtitle: `${site.placeName} (~${site.avgAu} AU) · ${cappedBatches}× schmelzen (${rawMined} m³ Erz → ${Math.round(cappedBatches * compressedVol)} m³, ${smeltCycles} Zyklen)`,
          crPerHour,
          crPerTrip: Math.round(netProfit),
          tripMinutes: Number((totalSec / 60).toFixed(1)),
          travelCost: Math.round(travel.totalCost + lensCost),
          recommended: true,
          tags: [
            'Kein Raffinerie-Stopp',
            'Schlacke abwerfen',
            `${cappedBatches}× Charge`
          ],
          advice: usesFactory
            ? `Direkt im Gürtel schmelzen (Schlacke ins All werfen!). Spart Warp-Kosten – danach in der Fabrik verarbeiten: ${postOpt.factorySteps.slice(0, 3).map((s) => `${s.batches}× ${s.name}`).join(', ')}.`
            : 'Direkt im Gürtel schmelzen (Schlacke ins All werfen!). Spart Warp-Kosten – danach direkt am Stationsmarkt verkaufen.',
          details: postOpt
        });
      }
    }
    }

    // 2. Scrap Field loops (if system has scrap fields)
    if (sys.scrapFieldsCount > 0) {
      const scrapTravel = calcTravelCost(2.1, systemId, hasSolar, D);
      const hasRefinery = sys.facilitiesAvailable.includes('refinery');
      const hasFactory = sys.facilitiesAvailable.includes('factory');

      // 2a: Large scrap parts (Schrottschneider — requires a High-Slot)
      const largePerPart = D.scrapStats.totalLargePerPart; // 6 units = 12 m³
      const maxPartsInCargo = Math.floor(netCargo / (largePerPart * 2));
      if (maxHighSlots > 0 && maxPartsInCargo >= 1) {
        const partsThisTrip = Math.min(10, maxPartsInCargo); // 10 parts per field max
        const largeUnits = partsThisTrip * largePerPart;
        const optLarge = optimizeInventory({ scrap_large: largeUnits }, {
          systemId,
          stockRatio,
          itemStockRatios,
          useRefinery: hasRefinery,
          includeSmelting: true,
          cargoCapacity: netCargo
        }, D);

        const boxEv = partsThisTrip * D.scrapStats.partBoxExpectedSell;
        const cutSecPerPart = 95;
        const totalSecLarge = scrapTravel.roundTripSec + partsThisTrip * cutSecPerPart + optLarge.durationsSec.totalProcessing + 45;
        const netLarge = optLarge.netAfterFees + boxEv - scrapTravel.totalCost;
        const crPerHourLarge = totalSecLarge > 0 ? Math.round((netLarge / totalSecLarge) * 3600) : 0;

        const usesFactory = hasFactory && optLarge.factorySteps.length > 0;
        activities.push({
          id: 'scrap_large_hunt',
          type: 'scrap',
          title: `Große Schrottteile + Lootkisten${hasScrapCutter ? '' : ' (benötigt Schrottschneider)'}`,
          subtitle: `${partsThisTrip} Teile (${largeUnits * 2} m³) in ${sys.scrapFieldsCount} Schrottfeld(ern) · inkl. Ø ${Math.round(boxEv).toLocaleString('de-DE')} Cr Loot`,
          crPerHour: crPerHourLarge,
          crPerTrip: Math.round(netLarge),
          tripMinutes: Number((totalSecLarge / 60).toFixed(1)),
          travelCost: scrapTravel.totalCost,
          recommended: hasScrapCutter,
          requiresModule: !hasScrapCutter ? 'Schrottschneider (~20.700 Cr)' : null,
          tags: [
            hasScrapCutter ? 'Schrottschneider aktiv' : 'Upgrade-Empfehlung',
            'Keine Linsen nötig',
            '60 Min Respawn'
          ],
          advice: `Große Teile aufschneiden & Lootkisten einsammeln (10 % Chance auf Startkultur, bis 8.000 Cr Kapsel), dann ${hasRefinery ? 'in Raffinerie schmelzen' : 'an Bord schmelzen'}${usesFactory ? ' & in der Fabrik veredeln' : ' & direkt verkaufen'}.`,
          details: optLarge
        });
      }

      // 2b: Raw scrap nests (no cutter needed!)
      const batchRaw = 120;
      const rawFit = analyzeCargoFit(netCargo, batchRaw, 6, 14);
      const usableRaw = rawFit.oreForFullBatches;
      if (usableRaw >= batchRaw) {
        const optRaw = optimizeInventory({ scrap_raw: usableRaw }, {
          systemId,
          stockRatio,
          itemStockRatios,
          useRefinery: hasRefinery,
          includeSmelting: true,
          cargoCapacity: netCargo
        }, D);
        const nestsCount = usableRaw / 6;
        const nestLootEv = nestsCount * D.scrapStats.nestExtraExpectedSell;
        const vacuumSec = nestsCount * 14;
        const totalSecRaw = scrapTravel.roundTripSec + vacuumSec + optRaw.durationsSec.totalProcessing + 45;
        const netRaw = optRaw.netAfterFees + nestLootEv - scrapTravel.totalCost;

        const usesFactoryRaw = hasFactory && optRaw.factorySteps.length > 0;
        activities.push({
          id: 'scrap_raw_vacuum',
          type: 'scrap_raw',
          title: 'Rohschrott-Häufchen einsaugen (ohne Laser/Schneider)',
          subtitle: `${usableRaw} Rohschrott (${Math.round(nestsCount)} Häufchen) · inkl. kleiner Fundchance`,
          crPerHour: totalSecRaw > 0 ? Math.round((netRaw / totalSecRaw) * 3600) : 0,
          crPerTrip: Math.round(netRaw),
          tripMinutes: Number((totalSecRaw / 60).toFixed(1)),
          travelCost: scrapTravel.totalCost,
          recommended: true,
          cargoFit: rawFit,
          cargoWarning: rawFit.warning,
          tags: ['0 Munitions-/Linsenkosten', 'Sehr entspannt'],
          advice: 'Schrott-Häufchen abfliegen und einsaugen (ideal mit Großem Sammler), anschließend schmelzen' + (usesFactoryRaw ? ' & in der Fabrik veredeln.' : ' & direkt verkaufen.'),
          details: optRaw
        });
      }
    }

    activities.sort((a, b) => {
      // Slightly prioritize actually executable activities if user does not own Schrottschneider, while still showing Schrottschneider clearly
      return b.crPerHour - a.crPerHour;
    });

    return activities;
  }

  function getCostPerJump(data) {
    const D = getData(data);
    // 1 jump costs: 1 filled jump tank (~18.880 Cr) - empty tank refund (~793 Cr) + repair (~5 circuits + 10 alu)
    const jumpTankBuy = D.marketConfig.jumpTankFixedBuyPrice || 18880;
    const emptyRefund = simulateMarketSell('part_jump_tank', 1, 'system_1', 1.0, null, D).totalCredits;
    const repairMatCost =
      simulateMarketBuy('part_circuits', 5, 'system_1', 1.0, null, D).totalCredits +
      simulateMarketBuy('mat_aluminium', 10, 'system_1', 1.0, null, D).totalCredits;
    return Math.round(jumpTankBuy - emptyRefund + repairMatCost);
  }

  function rankInterSystemTradeRoutes(config, data) {
    const D = getData(data);
    const cfg = config || {};
    const ship = D.ships.find((s) => s.id === (cfg.shipId || 'hull_allrounder')) || D.ships[1];
    const cargo = Math.max(10, Number(cfg.cargoCapacity || ship.cargoCapacity));
    const stockRatio = cfg.stockRatio != null ? cfg.stockRatio : 1.0;
    const itemStockRatios = cfg.itemStockRatios || {};
    const activeSysId = cfg.systemId || null;
    const costPerJump = getCostPerJump(D);

    const sysIds = Object.keys(D.systems);
    const routes = [];

    for (const item of Object.values(D.items)) {
      if (!item || item.basePrice <= 0 || item.volume <= 0 || item.fixedPrice || item.notBought) continue;
      if (item.category === 'ship' || item.group.startsWith('Schiffe')) continue;

      for (const fromSys of sysIds) {
        if (!isItemSoldAtSystem(item.id, fromSys, D)) continue;
        for (const toSys of sysIds) {
          if (fromSys === toSys) continue;
          const jumps = getJumpDistance(fromSys, toSys, D);
          if (jumps <= 0 || jumps >= 99) continue;

          const maxQtyByCargo = Math.floor(cargo / item.volume);
          if (maxQtyByCargo <= 0) continue;

          const startBuyStock = resolveStockForItem(item.id, fromSys, stockRatio, fromSys === activeSysId ? itemStockRatios : null, D);
          const startSellStock = resolveStockForItem(item.id, toSys, stockRatio, toSys === activeSysId ? itemStockRatios : null, D);
          const capQty = Math.min(maxQtyByCargo, startBuyStock, 3000);
          if (capQty <= 0) continue;

          // Walk marginal buy vs sell unit prices so we never over-buy past the curve crossover
          const buyTarget = getEffectiveTargetStock(item, fromSys, D);
          const sellTarget = getEffectiveTargetStock(item, toSys, D);
          const buyBase = getSystemBasePrice(item, fromSys, D);
          const sellBase = getSystemBasePrice(item, toSys, D);
          const spreadBuy = 1 + D.marketConfig.spread / 2;
          const spreadSell = 1 - D.marketConfig.spread / 2;
          const sellMax = getEffectiveMaxStock(item, toSys, D);

          let bStock = startBuyStock;
          let sStock = startSellStock;
          let qty = 0;
          let buyCost = 0;
          let sellRev = 0;

          for (let q = 0; q < capQty; q++) {
            const uBuy = buyBase * getUnitPriceFactor(buyTarget, bStock, D) * spreadBuy;
            const uSell = sellBase * getUnitPriceFactor(sellTarget, sStock, D) * spreadSell;
            if (uSell <= uBuy) break;
            buyCost += uBuy;
            sellRev += uSell;
            qty++;
            if (bStock > 0) bStock--;
            sStock = Math.min(sellMax, sStock + 1);
          }

          if (qty <= 0) continue;
          const jumpCostTotal = jumps * costPerJump;
          const netProfit = Math.round(sellRev - buyCost - jumpCostTotal);

          if (netProfit <= 2000) continue;

          routes.push({
            itemId: item.id,
            itemName: item.name,
            group: item.group,
            fromSys,
            fromName: D.systems[fromSys].name,
            toSys,
            toName: D.systems[toSys].name,
            jumps,
            qty,
            usedCargo: Number((qty * item.volume).toFixed(1)),
            buyTotal: Math.round(buyCost),
            sellTotal: Math.round(sellRev),
            jumpCostTotal,
            netProfit,
            profitPerJump: Math.round(netProfit / jumps),
            roiPct: buyCost > 0 ? Number(((netProfit / (buyCost + jumpCostTotal)) * 100).toFixed(1)) : 0
          });
        }
      }
    }

    routes.sort((a, b) => b.netProfit - a.netProfit);
    return {
      costPerJump,
      shipSupportsJump: ship.cpu >= 45 && ship.powergrid >= 90,
      routes: routes.slice(0, 35)
    };
  }

  function getUpgradeRoadmap(currentCredits, bestCrPerHour, currentShipId, data) {
    const D = getData(data);
    const credits = Math.max(0, Number(currentCredits || 0));
    const rate = Math.max(1000, Number(bestCrPerHour || 45000));

    const milestones = [
      { id: 'mod_scrap_cutter', name: 'Schrottschneider', cost: 20700, desc: 'Schaltet Schrottfeld-Loot & Großteile frei' },
      { id: 'hull_rts56', name: 'Sicrox Tyr (Leichter Jäger, 80 m³)', cost: 65000, desc: '2× Raketenwerfer, +25 % Deflektor, Täuschkörper' },
      { id: 'hull_sr6', name: 'Vidar Cohort „Maulwurf“ (Bergbau, 200 m³)', cost: 73800, desc: '+15 % Ertrag, Kabelbaum M, Tarnfeld (V)' },
      { id: 'hull_rts42', name: 'HMV Argonaut (Frachter, 2.010 m³)', cost: 100000, desc: '2.000 m³ Kiste, halber Warp-Sprit & -Verschleiß' },
      { id: 'mod_jump_drive_1', name: 'Sprungantrieb I (Kessler 130k / Bau 14,9k)', cost: 130000, desc: 'Öffnet Stargates in alle 9 Systeme (ab Weasel)' },
      { id: 'hull_allrounder', name: 'Weasel (Allrounder, 250 m³)', cost: 500000, desc: '2 High-Slots, Kabelbaum M, Sprungantrieb-fähig' },
      { id: 'hull_miner', name: 'Armadillo (Bergbau, 800 m³)', cost: 1475300, desc: '+25 % Ertrag, 3 Laser-Slots' },
      { id: 'hull_hauler', name: 'GX3 (Hauler, 3.000 m³)', cost: 1475300, desc: 'Riesiger Handels- & Erz-Frachter' },
      { id: 'hull_combat', name: 'Moskva (Kampfschiff)', cost: 1475300, desc: '4 Waffen, starker Dynamo & Deflektor' },
      { id: 'hull_luxus', name: 'Märzbach (Endgame-Ziel)', cost: 9300000, desc: 'Bauwert der Werft-Fertigung in Procyon' }
    ];

    return milestones.map((m) => {
      const remaining = Math.max(0, m.cost - credits);
      const pct = Math.min(100, Number(((credits / m.cost) * 100).toFixed(1)));
      const estHours = remaining > 0 ? Number((remaining / rate).toFixed(1)) : 0;
      return {
        ...m,
        remaining,
        pct,
        estHours,
        reached: remaining === 0,
        isCurrentShip: m.id === currentShipId
      };
    });
  }

  // ---------- 1. Ship Fitting & Power Simulator ----------

  function stackPercentBonuses(values) {
    if (!values || values.length === 0) return 0;
    const sorted = [...values].sort((a, b) => Math.abs(b) - Math.abs(a));
    let factor = 1.0;
    for (let i = 0; i < sorted.length; i++) {
      const weight = Math.exp(-Math.pow(i / 2.67, 2));
      factor *= 1 + sorted[i] * weight;
    }
    return factor - 1;
  }

  function getFittingPresets(data) {
    const D = getData(data);
    return [
      {
        id: 'matsushima_miner',
        name: 'Matsushima: Dauer-Miner',
        desc: '1× Laser I + Schmelze + Solarzelle I + FE1 (stabil im inneren Gürtel)',
        shipId: 'hull_starter_utility',
        fitting: {
          drive: 'mod_drive_1',
          harness: 'mod_harness_1',
          high: ['mod_mining_laser_1', null],
          mid: ['mod_smelter_1', 'mod_solar_1'],
          low: ['mod_battery_1', 'mod_cargo_expander_1']
        }
      },
      {
        id: 'matsushima_scrap',
        name: 'Matsushima: Schrott-Hunter',
        desc: 'Schrottschneider + Großer Sammler + Solarzelle I + FE1',
        shipId: 'hull_starter_utility',
        fitting: {
          drive: 'mod_drive_1',
          harness: 'mod_harness_1',
          high: ['mod_scrap_cutter', null],
          mid: ['mod_collector_large', 'mod_solar_1'],
          low: ['mod_battery_1', 'mod_cargo_expander_1']
        }
      },
      {
        id: 'weasel_miner',
        name: 'Weasel: Doppel-Miner + Schmelze',
        desc: '2× Bergbaulaser I + Schmelze I + Solarzelle I + 2× FE1 (415 m³)',
        shipId: 'hull_allrounder',
        fitting: {
          drive: 'mod_drive_1',
          harness: 'mod_harness_m1',
          high: ['mod_mining_laser_1', 'mod_mining_laser_1'],
          mid: ['mod_smelter_1', 'mod_solar_1', 'mod_collector_large'],
          low: ['mod_battery_1', 'mod_cargo_expander_1', 'mod_cargo_expander_1']
        }
      },
      {
        id: 'weasel_combat_starter',
        name: 'Weasel: Einsteiger-Kampf (Wiki)',
        desc: '2× Ionenkanone I + Deflektor I + Antrieb I + Batterie I (57/114 CPU, 119/185 PG)',
        shipId: 'hull_allrounder',
        fitting: {
          drive: 'mod_drive_1',
          harness: 'mod_harness_m1',
          high: ['mod_ion_cannon_1', 'mod_ion_cannon_1'],
          mid: ['mod_deflector', null, null],
          low: ['mod_battery_1', null, null]
        }
      },
      {
        id: 'weasel_combat',
        name: 'Weasel: PvE Kampf-Fit',
        desc: '2× Ionenkanone I + Deflektor I + Booster + Panzerplatte + Sprungantrieb',
        shipId: 'hull_allrounder',
        fitting: {
          drive: 'mod_jump_drive_1',
          harness: 'mod_harness_m2',
          high: ['mod_ion_cannon_1', 'mod_ion_cannon_1'],
          mid: ['mod_deflector', 'mod_deflector_booster_1', 'mod_deflector_hardener'],
          low: ['mod_battery_2', 'mod_armor_plate_1', 'mod_ion_focuser']
        }
      },
      {
        id: 'armadillo_miner',
        name: 'Armadillo: Triple-Laser II',
        desc: '3× Bergbaulaser II + Kabelbaum L II + Sprungantrieb + FE2 + Batterie II (1.200 m³)',
        shipId: 'hull_miner',
        fitting: {
          drive: 'mod_jump_drive_1',
          harness: 'mod_harness_l2',
          high: ['mod_mining_laser_2', 'mod_mining_laser_2', 'mod_mining_laser_2'],
          mid: ['mod_smelter_1', 'mod_solar_1', 'mod_collector_large'],
          low: ['mod_cargo_expander_2', 'mod_battery_2']
        }
      },
      {
        id: 'moskva_pve',
        name: 'Moskva: PvE Voll-Fit',
        desc: '4× Ionenkanone II + Deflektor II + Nachlader + Batterie II + Panzerplatte II',
        shipId: 'hull_combat',
        fitting: {
          drive: 'mod_jump_drive_1',
          harness: 'mod_harness_l2',
          high: ['mod_ion_cannon_2', 'mod_ion_cannon_2', 'mod_ion_cannon_2', 'mod_ion_cannon_2'],
          mid: ['mod_deflector_2', 'mod_deflector_booster_2', 'mod_deflector_recharger'],
          low: ['mod_battery_2', 'mod_armor_plate_2', 'mod_resist_ion_2']
        }
      },
      {
        id: 'gx3_hauler',
        name: 'GX3: Max-Hauler (7.500 m³)',
        desc: 'Sprungantrieb I + 3× FE2 + Batterie I + Deflektor I (Handelsriese)',
        shipId: 'hull_hauler',
        fitting: {
          drive: 'mod_jump_drive_1',
          harness: 'mod_harness_1',
          high: [],
          mid: ['mod_deflector', 'mod_deflector_hardener', 'mod_alignment_aid'],
          low: ['mod_cargo_expander_2', 'mod_cargo_expander_2', 'mod_cargo_expander_2', 'mod_battery_1']
        }
      }
    ].filter((p) => D.ships.some((s) => s.id === p.shipId));
  }

  function evaluateFitting(shipId, fitting, options, data) {
    const D = getData(data);
    const ship = D.ships.find((s) => s.id === shipId) || D.ships[0];
    const opts = options || {};
    const systemId = opts.systemId || 'system_1';
    const sys = D.systems[systemId] || D.systems.system_1;
    const stockRatio = opts.stockRatio != null ? opts.stockRatio : 1.0;
    const auDistance = Math.max(0.3, Number(opts.auDistance || 1.5));

    const slots = ship.slots || { high: [], mid: [], low: [], harness: 'S', drive: 'S' };
    const f = fitting || {};

    const chosenIds = [];
    if (f.drive) chosenIds.push(f.drive);
    if (f.harness) chosenIds.push(f.harness);
    const highList = (f.high || []).slice(0, (slots.high || []).length);
    const midList = (f.mid || []).slice(0, (slots.mid || []).length);
    const lowList = (f.low || []).slice(0, (slots.low || []).length);
    for (const m of [...highList, ...midList, ...lowList]) {
      if (m) chosenIds.push(m);
    }

    let cpuUsed = 0;
    let pgUsed = 0;
    let idleDraw = ship.idleDraw || 8;
    let activeToolDraw = 0;
    let solarOutputBase = 0;
    let batteryKwh = 0;
    let deflectorBase = 0;
    let deflectorRechargeTime = 240;
    let miningYieldBase = 0;
    let collectorBonus = 0;
    let cargoBonusSum = 0;
    let warpStability = 0;

    const bonuses = {
      dynamo: [],
      throughput: [],
      deflectorCap: [],
      deflectorRecharge: [],
      ablatorCap: [],
      structCap: [],
      maxVel: [],
      turnRate: [],
      miningYield: [],
      dmgAll: [],
      dmgIon: [],
      cycIon: [],
      dmgBal: [],
      cycBal: [],
      dmgAm: [],
      cycAm: []
    };
    const resDeflector = { ion: [], ballistic: [], antimatter: [] };
    const resAblator = { ion: [], ballistic: [], antimatter: [] };
    const weaponList = [];

    const driveMod = f.drive ? D.modules[f.drive] : null;
    const harnessMod = f.harness ? D.modules[f.harness] : null;
    const fitsHarnessSize = !harnessMod || !slots.harness || harnessMod.size === slots.harness;

    for (const modId of chosenIds) {
      const m = D.modules[modId];
      if (!m) continue;
      cpuUsed += m.cpu || 0;
      pgUsed += m.powergrid || 0;
      const a = m.attributes || {};
      if (a.idle_draw) idleDraw += a.idle_draw;
      if (a.solar_output) solarOutputBase += a.solar_output;
      if (a.battery_capacity) batteryKwh += a.battery_capacity;
      if (a.deflector_capacity) {
        deflectorBase += a.deflector_capacity;
        if (a.deflector_recharge_time) deflectorRechargeTime = a.deflector_recharge_time;
      }
      if (a.mining_yield) miningYieldBase += a.mining_yield;
      if (a.mining_laser_draw) activeToolDraw += a.mining_laser_draw;
      if (m.facility === 'ship_smelter') activeToolDraw += 60;
      if (a.cargo_capacity_bonus) cargoBonusSum += a.cargo_capacity_bonus;
      if (a.collector_range_bonus) collectorBonus += a.collector_range_bonus;
      if (a.warp_stability) warpStability += a.warp_stability;
      if (a.dynamo_output_bonus) bonuses.dynamo.push(a.dynamo_output_bonus);
      if (a.harness_throughput_bonus) bonuses.throughput.push(a.harness_throughput_bonus);
      if (a.deflector_capacity_bonus) bonuses.deflectorCap.push(a.deflector_capacity_bonus);
      if (a.deflector_recharge_time_bonus) bonuses.deflectorRecharge.push(a.deflector_recharge_time_bonus);
      if (a.ablator_capacity_bonus) bonuses.ablatorCap.push(a.ablator_capacity_bonus);
      if (a.structure_capacity_bonus) bonuses.structCap.push(a.structure_capacity_bonus);
      if (a.max_velocity_bonus) bonuses.maxVel.push(a.max_velocity_bonus);
      if (a.turn_rate_bonus) bonuses.turnRate.push(a.turn_rate_bonus);
      if (a.mining_yield_bonus) bonuses.miningYield.push(a.mining_yield_bonus);
      if (a.weapon_damage_bonus) bonuses.dmgAll.push(a.weapon_damage_bonus);
      if (a.weapon_damage_ion_bonus) bonuses.dmgIon.push(a.weapon_damage_ion_bonus);
      if (a.weapon_cycle_ion_bonus) bonuses.cycIon.push(a.weapon_cycle_ion_bonus);
      if (a.weapon_damage_ballistic_bonus) bonuses.dmgBal.push(a.weapon_damage_ballistic_bonus);
      if (a.weapon_cycle_ballistic_bonus) bonuses.cycBal.push(a.weapon_cycle_ballistic_bonus);
      if (a.weapon_damage_antimatter_bonus) bonuses.dmgAm.push(a.weapon_damage_antimatter_bonus);
      if (a.weapon_cycle_antimatter_bonus) bonuses.cycAm.push(a.weapon_cycle_antimatter_bonus);

      for (const dt of ['ion', 'ballistic', 'antimatter']) {
        if (a['resist_deflector_' + dt]) resDeflector[dt].push(a['resist_deflector_' + dt]);
        if (a['resist_ablator_' + dt]) resAblator[dt].push(a['resist_ablator_' + dt]);
      }

      if (m.active) {
        activeToolDraw += m.active.draw_kw || 0;
        const aa = m.active.attributes || {};
        if (aa.max_velocity_bonus) bonuses.maxVel.push(aa.max_velocity_bonus);
        for (const dt of ['ion', 'ballistic', 'antimatter']) {
          if (aa['resist_deflector_' + dt]) resDeflector[dt].push(aa['resist_deflector_' + dt]);
        }
      }
      if (m.weapon) {
        activeToolDraw += m.weapon.power_draw || 0;
        weaponList.push(m);
      }
    }

    const solarFalloff = sys.solarFalloff || 0.45;
    const solarGenKw = solarOutputBase / Math.pow(auDistance, solarFalloff);
    const dynamoBase = (driveMod?.attributes?.dynamo_output || 0) * (ship.dynamoHullFactor || 1.0);
    const dynamoGenKw = dynamoBase * (1 + stackPercentBonuses(bonuses.dynamo));
    const totalGenMovingKw = solarGenKw + dynamoGenKw;

    const harnessLoss = harnessMod?.attributes?.harness_loss != null ? harnessMod.attributes.harness_loss : 0.08;
    const harnessThroughput = (harnessMod?.attributes?.harness_throughput || 175) * (1 + stackPercentBonuses(bonuses.throughput));
    const rawDrawKw = idleDraw + activeToolDraw;
    const peakDrawWithLossKw = rawDrawKw * (1 + harnessLoss);
    const harnessOk = peakDrawWithLossKw <= harnessThroughput + 0.01;

    const netPowerMovingKw = totalGenMovingKw - peakDrawWithLossKw;
    const netPowerIdleKw = solarGenKw - peakDrawWithLossKw;
    const batteryMovingMin = netPowerMovingKw >= 0 ? Infinity : (batteryKwh * 60) / Math.abs(netPowerMovingKw);
    const batteryIdleMin = netPowerIdleKw >= 0 ? Infinity : (batteryKwh * 60) / Math.abs(netPowerIdleKw);

    // Weapon DPS
    let totalDps = 0;
    const dpsByType = { ion: 0, ballistic: 0, antimatter: 0 };
    const allDmgMult = 1 + stackPercentBonuses(bonuses.dmgAll);
    for (const wMod of weaponList) {
      const w = wMod.weapon;
      const dt = w.damage_type || 'ion';
      let typeDmg = 1.0;
      let typeCyc = 1.0;
      if (dt === 'ion') {
        typeDmg += stackPercentBonuses(bonuses.dmgIon);
        typeCyc += stackPercentBonuses(bonuses.cycIon);
      } else if (dt === 'ballistic') {
        typeDmg += stackPercentBonuses(bonuses.dmgBal);
        typeCyc += stackPercentBonuses(bonuses.cycBal);
      } else if (dt === 'antimatter') {
        typeDmg += stackPercentBonuses(bonuses.dmgAm);
        typeCyc += stackPercentBonuses(bonuses.cycAm);
      }
      const dps = (w.damage * allDmgMult * typeDmg) / Math.max(0.2, w.cycle * typeCyc);
      totalDps += dps;
      dpsByType[dt] = (dpsByType[dt] || 0) + dps;
    }

    const deflectorCapacity = Math.round(
      deflectorBase * (ship.deflectorHullFactor || 0.3) * (1 + stackPercentBonuses(bonuses.deflectorCap))
    );
    const ablatorCapacity = Math.round((ship.ablatorCapacity || 0) * (1 + stackPercentBonuses(bonuses.ablatorCap)));
    const structureCapacity = Math.round((ship.structureCapacity || 0) * (1 + stackPercentBonuses(bonuses.structCap)));
    const totalHp = deflectorCapacity + ablatorCapacity + structureCapacity;

    const cargoCapacity = Math.round((ship.cargoCapacity || 0) * (1 + cargoBonusSum));
    const maxVelocity = Math.round(((driveMod?.attributes?.max_velocity || 110) + (ship.maxVelocityOffset || 0)) * (1 + stackPercentBonuses(bonuses.maxVel)));
    const miningYieldM3PerMin = Number((miningYieldBase * 2 * (1 + (ship.miningYieldBonus || 0) + stackPercentBonuses(bonuses.miningYield))).toFixed(1));

    // Resistances (capped at 75%)
    const resistances = { deflector: {}, ablator: {} };
    for (const dt of ['ion', 'ballistic', 'antimatter']) {
      resistances.deflector[dt] = Math.min(0.75, stackPercentBonuses(resDeflector[dt]));
      resistances.ablator[dt] = Math.min(0.75, stackPercentBonuses(resAblator[dt]));
    }

    // Buy vs Craft cost for full fitting (including hull price)
    const defaultCounts = {};
    for (const dId of ship.defaultFitting || []) {
      defaultCounts[dId] = (defaultCounts[dId] || 0) + 1;
    }
    const extraCounts = {};
    for (const mId of chosenIds) {
      if (defaultCounts[mId] > 0) {
        defaultCounts[mId] -= 1;
      } else {
        extraCounts[mId] = (extraCounts[mId] || 0) + 1;
      }
    }

    let modulesBuyCost = 0;
    const craftTargets = [];
    for (const [mId, q] of Object.entries(extraCounts)) {
      modulesBuyCost += simulateMarketBuy(mId, q, systemId, stockRatio, null, D).totalCredits;
      craftTargets.push({ itemId: mId, qty: q });
    }
    let modulesCraftCost = 0;
    let craftTree = null;
    if (craftTargets.length > 0) {
      craftTree = calculateCraftingTree(craftTargets, { systemId, stockRatio, smeltFacility: 'refinery', cargoCapacity }, D);
      modulesCraftCost = craftTree.totalRawBuyCost + craftTree.totalCreditFees + craftTree.totalRefineryFees;
    }

    return {
      shipId: ship.id,
      shipName: ship.name,
      hullPrice: ship.price || 0,
      cpuUsed,
      cpuMax: ship.cpu || 0,
      pgUsed,
      pgMax: ship.powergrid || 0,
      fitsCpu: cpuUsed <= (ship.cpu || 0),
      fitsPg: pgUsed <= (ship.powergrid || 0),
      fitsHarnessSize,
      harnessThroughput: Math.round(harnessThroughput),
      harnessLossPct: Math.round(harnessLoss * 100),
      idleDrawKw: Number(idleDraw.toFixed(1)),
      activeToolDrawKw: Number(activeToolDraw.toFixed(1)),
      idleDrawWithLossKw: Number((idleDraw * (1 + harnessLoss)).toFixed(1)),
      peakDrawWithLossKw: Number(peakDrawWithLossKw.toFixed(1)),
      harnessOk,
      solarGenKw: Number(solarGenKw.toFixed(1)),
      dynamoGenKw: Number(dynamoGenKw.toFixed(1)),
      totalGenMovingKw: Number(totalGenMovingKw.toFixed(1)),
      netPowerMovingKw: Number(netPowerMovingKw.toFixed(1)),
      netPowerIdleKw: Number(netPowerIdleKw.toFixed(1)),
      powerStableMoving: netPowerMovingKw >= 0,
      powerStableSolarOnly: netPowerIdleKw >= 0,
      hasBattery: batteryKwh > 0,
      batteryKwh,
      batteryMovingMin: batteryMovingMin === Infinity ? Infinity : Number(batteryMovingMin.toFixed(1)),
      batteryIdleMin: batteryIdleMin === Infinity ? Infinity : Number(batteryIdleMin.toFixed(1)),
      totalDps: Number(totalDps.toFixed(1)),
      dpsByType,
      deflectorCapacity,
      deflectorRechargeTime: Math.round(deflectorRechargeTime * (1 + stackPercentBonuses(bonuses.deflectorRecharge))),
      ablatorCapacity,
      structureCapacity,
      totalHp,
      resistances,
      cargoCapacity,
      fuelCapacity: ship.fuelCapacity || 0,
      sensorRangeKm: Math.round((ship.sensorRange || 0) / 1000),
      turnRate: Number(((ship.turnRate || 0) * (1 + stackPercentBonuses(bonuses.turnRate))).toFixed(1)),
      maxVelocity,
      collectorRange: Math.round(350 * (1 + collectorBonus)),
      miningYieldM3PerMin,
      warpStability,
      canJump: Boolean(driveMod && driveMod.jump),
      modulesBuyCost: Math.round(modulesBuyCost),
      modulesCraftCost: Math.round(modulesCraftCost),
      craftSavings: Math.round(modulesBuyCost - modulesCraftCost),
      extraCounts,
      craftTree
    };
  }

  // ---------- 2. Recursive Backward Crafting Tree ("Was brauche ich für X?") ----------

  const PREFERRED_RECIPE_BY_OUTPUT = {
    mat_water: 'melt_comet_ice',
    mat_iron: 'smelt_iron_nickel',
    mat_nickel: 'smelt_iron_nickel',
    mat_silicon: 'smelt_silicate',
    mat_oxygen: 'smelt_silicate',
    mat_aluminium: 'smelt_silicate',
    mat_slag: 'smelt_silicate',
    mat_carbon: 'smelt_carbon',
    mat_sulfur: 'smelt_carbon',
    mat_helium3: 'extract_helium3',
    mat_deuterium: 'make_deuterium',
    fuel_co_o2: 'make_fuel',
    ammo_rail_slug_1: 'make_rail_slugs_1',
    mod_ion_cannon_1: 'build_ion_cannon_1',
    part_emitters: 'make_emitters',
    part_coils: 'make_coils',
    part_girders: 'make_girders'
  };

  function findBestRecipeForOutput(outId, options, data) {
    const D = getData(data);
    if (outId === 'part_conductors') {
      return D.recipes.find((r) => r.id === (options.useAluConductors ? 'make_conductors_aluminium' : 'make_conductors'));
    }
    if (outId === 'part_structure_plates') {
      return D.recipes.find((r) => r.id === (options.useHempPlates ? 'make_structure_plates_hemp' : 'make_structure_plates'));
    }
    const prefId = PREFERRED_RECIPE_BY_OUTPUT[outId];
    if (prefId) {
      return D.recipes.find((r) => r.id === prefId) || null;
    }
    // Never auto-break loot/salvage as crafting source
    return D.recipes.find((r) => {
      if (r.id === 'melt_alien_metal' || r.id === 'sort_alien_shards' || r.id.startsWith('dismantle_') || r.id === 'open_seed_vault') return false;
      return r.outputs && r.outputs[outId] > 0;
    }) || null;
  }

  function calculateCraftingTree(targets, options, data) {
    const D = getData(data);
    const opts = options || {};
    const systemId = opts.systemId || 'system_1';
    const stockRatio = opts.stockRatio != null ? opts.stockRatio : 1.0;
    const smeltFacility = opts.smeltFacility || 'refinery';
    const cargoCapacity = Math.max(10, Number(opts.cargoCapacity || 160));

    let targetList = [];
    if (typeof targets === 'string') {
      targetList = [{ itemId: targets, qty: Math.max(1, Number(opts.qty || 1)) }];
    } else if (Array.isArray(targets)) {
      targetList = targets.filter((t) => t && t.itemId && t.qty > 0);
    } else if (targets && typeof targets === 'object') {
      targetList = Object.entries(targets)
        .filter(([, q]) => q > 0)
        .map(([itemId, qty]) => ({ itemId, qty }));
    }

    const surplus = {};
    const rawItems = {};
    const stepMap = {}; // recipeId|facId -> batches
    let totalCreditFees = 0;
    let totalRefineryFees = 0;

    function expand(itemId, needQty, visited) {
      if (needQty <= 0 || itemId === 'credits') return;
      let remaining = needQty;
      const availSurplus = surplus[itemId] || 0;
      if (availSurplus > 0) {
        const used = Math.min(availSurplus, remaining);
        surplus[itemId] -= used;
        if (surplus[itemId] <= 0) delete surplus[itemId];
        remaining -= used;
      }
      if (remaining <= 0) return;

      const recipe = findBestRecipeForOutput(itemId, opts, D);
      if (!recipe || visited.has(itemId)) {
        rawItems[itemId] = (rawItems[itemId] || 0) + remaining;
        return;
      }

      // Pick facility
      let facId = recipe.facilities[0] || 'factory';
      if (recipe.facilities.includes(smeltFacility)) {
        facId = smeltFacility;
      } else if (recipe.facilities.includes('refinery')) {
        facId = 'refinery';
      } else if (recipe.facilities.includes('factory')) {
        facId = 'factory';
      }

      const fac = D.facilities[facId] || D.facilities.factory;
      const { outputs, refineryFee, creditFee } = getRecipeOutputs(recipe, 1, facId, D);
      const outPerBatch = outputs[itemId] || 0;
      if (outPerBatch <= 0) {
        rawItems[itemId] = (rawItems[itemId] || 0) + remaining;
        return;
      }

      const batches = Math.ceil(remaining / outPerBatch);
      const key = recipe.id + '|' + facId;
      if (!stepMap[key]) {
        stepMap[key] = { recipe, facId, facName: fac.name, batches: 0, durationPerBatch: Math.round(recipe.duration * (fac.durationFactor || 1)) };
      }
      stepMap[key].batches += batches;
      totalCreditFees += creditFee * batches;
      totalRefineryFees += refineryFee * batches;

      // Put surplus from main & side outputs into surplus pool
      for (const [oId, oPerBatch] of Object.entries(outputs)) {
        const produced = oPerBatch * batches;
        if (oId === itemId) {
          const extra = produced - remaining;
          if (extra > 0) surplus[oId] = (surplus[oId] || 0) + extra;
        } else {
          surplus[oId] = (surplus[oId] || 0) + produced;
        }
      }

      const nextVisited = new Set(visited);
      nextVisited.add(itemId);

      for (const [inId, inQty] of Object.entries(recipe.inputs || {})) {
        if (inId === 'credits') continue;
        expand(inId, inQty * batches, nextVisited);
      }
    }

    for (const t of targetList) {
      expand(t.itemId, Math.max(1, Math.floor(t.qty)), new Set());
    }

    const rawOres = [];
    const otherRaw = [];
    let totalRawBuyCost = 0;
    let totalRawVolume = 0;

    const findRawSourceSystems = (itemId) => {
      const found = [];
      for (const s of Object.values(D.systems || {})) {
        if (itemId.startsWith('scrap_')) {
          if ((s.scrapFieldsCount || 0) > 0) found.push(s.name);
        } else if (Array.isArray(s.oreSites) && s.oreSites.some((o) => o.oreId === itemId)) {
          found.push(s.name);
        }
      }
      return found;
    };

    for (const [id, qty] of Object.entries(rawItems)) {
      const it = D.items[id] || { id, name: id, volume: 0, basePrice: 0, category: 'product' };
      const vol = Number((qty * (it.volume || 0)).toFixed(2));
      const buyCost = Math.round(simulateMarketBuy(id, qty, systemId, stockRatio, null, D).totalCredits);
      const sellVal = Math.round(simulateMarketSell(id, qty, systemId, stockRatio, null, D).totalCredits);
      totalRawBuyCost += buyCost;
      totalRawVolume += vol;

      const sourceSystems = findRawSourceSystems(id);
      const entry = {
        id,
        name: it.name,
        qty,
        volume: vol,
        buyCost,
        sellVal,
        trips: vol > 0 ? Math.ceil(vol / cargoCapacity) : 0,
        sourceSystems,
        note: id === 'alien_crystal'
          ? `entspricht ca. ${qty * 20} Alien-Kristallsplittern (sortiert)`
          : (id.startsWith('blueprint_') ? 'Drop vom Flaggschiff / Kampfgebiet' : null)
      };

      if (it.category === 'ore' || id.startsWith('ore_') || id.startsWith('scrap_')) {
        rawOres.push(entry);
      } else {
        otherRaw.push(entry);
      }
    }

    rawOres.sort((a, b) => b.volume - a.volume);
    otherRaw.sort((a, b) => b.buyCost - a.buyCost);

    const surplusList = Object.entries(surplus)
      .filter(([, q]) => q > 0)
      .map(([id, qty]) => ({
        id,
        name: D.items[id]?.name || id,
        qty,
        sellVal: Math.round(simulateMarketSell(id, qty, systemId, stockRatio, null, D).totalCredits)
      }))
      .sort((a, b) => b.sellVal - a.sellVal);

    // Build producer map and topological depth so steps execute chronologically
    // (never forcing an unexpected return trip to the refinery for later sub-products).
    const producerByItem = {};
    for (const [k, s] of Object.entries(stepMap)) {
      const outs = getRecipeOutputs(s.recipe, 1, s.facId, D).outputs;
      for (const oId of Object.keys(outs)) {
        if (!producerByItem[oId]) producerByItem[oId] = k;
      }
    }

    const depthMemo = {};
    const getStepDepth = (key, seen) => {
      if (depthMemo[key] != null) return depthMemo[key];
      const s = stepMap[key];
      if (!s) return 1;
      const nextSeen = new Set(seen || []);
      nextSeen.add(key);
      let maxInDepth = 0;
      for (const inId of Object.keys(s.recipe.inputs || {})) {
        if (inId === 'credits') continue;
        const pKey = producerByItem[inId];
        if (pKey && pKey !== key && !nextSeen.has(pKey)) {
          maxInDepth = Math.max(maxInDepth, getStepDepth(pKey, nextSeen));
        }
      }
      depthMemo[key] = maxInDepth + 1;
      return depthMemo[key];
    };

    const FAC_RANK = { refinery: 1, ship_smelter: 1, factory: 2, lab: 3, shipyard: 4 };
    const allStepKeys = Object.keys(stepMap);
    const depsOf = {};
    const revDepsOf = {};
    for (const k of allStepKeys) {
      depsOf[k] = new Set();
      revDepsOf[k] = new Set();
    }
    for (const k of allStepKeys) {
      const s = stepMap[k];
      for (const inId of Object.keys(s.recipe.inputs || {})) {
        if (inId === 'credits') continue;
        const pKey = producerByItem[inId];
        if (pKey && pKey !== k) {
          depsOf[k].add(pKey);
          revDepsOf[pKey].add(k);
        }
      }
    }

    // Kahn's topological sort prioritizing earliest facility rank (refinery first, then factory, lab, shipyard)
    // and lowest dependency depth, so all refinery work is done before moving to the factory.
    const ready = allStepKeys.filter((k) => depsOf[k].size === 0);
    const topoKeys = [];
    const pickCompare = (a, b) => {
      const fa = FAC_RANK[stepMap[a].facId] || 9;
      const fb = FAC_RANK[stepMap[b].facId] || 9;
      if (fa !== fb) return fa - fb;
      const da = getStepDepth(a);
      const db = getStepDepth(b);
      if (da !== db) return da - db;
      return String(stepMap[a].recipe.name || a).localeCompare(String(stepMap[b].recipe.name || b), 'de');
    };
    while (ready.length > 0) {
      ready.sort(pickCompare);
      const cur = ready.shift();
      topoKeys.push(cur);
      for (const nxt of revDepsOf[cur]) {
        depsOf[nxt].delete(cur);
        if (depsOf[nxt].size === 0) ready.push(nxt);
      }
    }
    for (const k of allStepKeys) {
      if (!topoKeys.includes(k)) topoKeys.push(k);
    }

    const FAC_SHORT = {
      refinery: 'Raffinerie',
      ship_smelter: 'Bordschmelze',
      factory: 'Fabrik',
      lab: 'Labor (Kolonie-Lift)',
      shipyard: 'Werft'
    };

    const stepsByFacility = { refinery: [], ship_smelter: [], factory: [], lab: [], shipyard: [] };
    const chronologicalSteps = [];
    topoKeys.forEach((k, idx) => {
      const s = stepMap[k];
      const outputs = getRecipeOutputs(s.recipe, s.batches, s.facId, D).outputs;
      const inputs = {};
      for (const [inId, inQty] of Object.entries(s.recipe.inputs || {})) {
        if (inId === 'credits') continue;
        inputs[inId] = Number((inQty * s.batches).toFixed(2));
      }
      const item = {
        stepNo: idx + 1,
        recipeId: s.recipe.id,
        name: s.recipe.name,
        facilityId: s.facId,
        facilityName: s.facName,
        facilityLabel: FAC_SHORT[s.facId] || s.facName,
        topoLevel: getStepDepth(k),
        batches: s.batches,
        durationPerBatch: s.durationPerBatch,
        inputs,
        outputs
      };
      if (!stepsByFacility[s.facId]) stepsByFacility[s.facId] = [];
      stepsByFacility[s.facId].push(item);
      chronologicalSteps.push(item);
    });

    let singleDurationSec = 0;
    let parallelDurationSec = 0;
    for (const [facId, list] of Object.entries(stepsByFacility)) {
      if (list.length === 0) continue;
      for (const s of list) {
        singleDurationSec += s.batches * s.durationPerBatch;
      }
      const lines = D.facilities[facId]?.lines || 1;
      parallelDurationSec += scheduleParallelLines(list, lines);
    }

    let directBuyTotal = 0;
    for (const t of targetList) {
      directBuyTotal += simulateMarketBuy(t.itemId, t.qty, systemId, stockRatio, null, D).totalCredits;
    }

    return {
      targets: targetList.map((t) => ({ id: t.itemId, name: D.items[t.itemId]?.name || t.itemId, qty: t.qty })),
      rawOres,
      otherRaw,
      surplusList,
      stepsByFacility,
      chronologicalSteps,
      totalCreditFees: Math.round(totalCreditFees),
      totalRefineryFees: Math.round(totalRefineryFees),
      totalRawBuyCost: Math.round(totalRawBuyCost),
      totalRawVolume: Number(totalRawVolume.toFixed(1)),
      totalTrips: totalRawVolume > 0 ? Math.ceil(totalRawVolume / cargoCapacity) : 0,
      directBuyTotal: Math.round(directBuyTotal),
      totalCraftCost: Math.round(totalRawBuyCost + totalCreditFees + totalRefineryFees),
      singleDurationSec,
      parallelDurationSec
    };
  }

  // ---------- 3. Agrarkolonie Simulator ----------

  const COLONY_WORK_SLOT_SPECS = {
    greenhouse_hemp: 12,
    greenhouse_wheat: 12,
    greenhouse_herb: 12,
    insects: 6,
    pump: 8,
    mixer: 4,
    mixer_slag: 4,
    mill: 3,
    excavator: 2,
    research: 8
  };

  const COLONY_BUILDING_ITEM_MAP = {
    admin: 'bld_admin_center',
    bluedome: 'bld_air_dome',
    clonecenter: 'bld_clone_center',
    clonepod: 'bld_clone_pod',
    greenhouse_hemp: 'bld_greenhouse',
    greenhouse_wheat: 'bld_greenhouse',
    greenhouse_herb: 'bld_greenhouse',
    insects: 'bld_insect_farm',
    pump: 'bld_water_pump',
    mixer: 'bld_soil_mixer',
    mixer_slag: 'bld_soil_mixer',
    mill: 'bld_mill',
    excavator: 'bld_excavator',
    research: 'bld_research_station',
    solar: 'bld_solar_field',
    hub: 'bld_corridor_hub',
    corridor: 'bld_corridor'
  };

  function resolveColonyOccupancy(counts, occupancy) {
    const c = counts || {};
    const occ = occupancy && typeof occupancy === 'object' ? occupancy : {};
    const slotsByType = {};
    const instancesByType = {};
    let activeWorkSlots = 0;
    let maxWorkSlots = 0;

    for (const [key, maxPer] of Object.entries(COLONY_WORK_SLOT_SPECS)) {
      const cnt = Math.max(0, Math.floor(Number(c[key] || 0)));
      const arr = Array.isArray(occ[key]) ? occ[key] : [];
      const inst = [];
      let sum = 0;
      for (let i = 0; i < cnt; i++) {
        const raw = arr[i];
        const val = raw == null ? maxPer : clamp(Math.round(Number(raw)), 0, maxPer);
        inst.push(val);
        sum += val;
      }
      instancesByType[key] = inst;
      slotsByType[key] = sum;
      activeWorkSlots += sum;
      maxWorkSlots += cnt * maxPer;
    }

    return { slotsByType, instancesByType, activeWorkSlots, maxWorkSlots };
  }

  function simulateColony(counts, options, data) {
    const D = getData(data);
    const opts = options || {};
    const systemId = opts.systemId === 'system_4a' ? 'system_4a' : (opts.systemId === 'system_2' ? 'system_2' : 'system_1');
    const boostActive = Boolean(opts.boostActive);
    const stockRatio = opts.stockRatio != null ? opts.stockRatio : 1.0;
    const c = counts || {};
    const cfg = D.colonyConfig || { cloneLifeHours: 3, clonesPerPodHour: 3.9, proteinPerClone: 1, maxBuildings: 35 };

    const admin = Math.max(0, Number(c.admin || 0));
    const bluedome = Math.max(0, Number(c.bluedome || 0));
    const clonecenter = Math.max(0, Number(c.clonecenter || 0));
    const clonepod = Math.max(0, Number(c.clonepod || 0));
    const ghHemp = Math.max(0, Number(c.greenhouse_hemp || 0));
    const ghWheat = Math.max(0, Number(c.greenhouse_wheat || 0));
    const ghHerb = Math.max(0, Number(c.greenhouse_herb || 0));
    const insects = Math.max(0, Number(c.insects || 0));
    const pump = Math.max(0, Number(c.pump || 0));
    const mixer = Math.max(0, Number(c.mixer || 0));
    const mixerSlag = Math.max(0, Number(c.mixer_slag || 0));
    const mill = Math.max(0, Number(c.mill || 0));
    const excavator = Math.max(0, Number(c.excavator || 0));
    const research = Math.max(0, Number(c.research || 0));
    const solar = Math.max(0, Number(c.solar || 0));
    const hub = Math.max(0, Number(c.hub || 0));
    const corridor = Math.max(0, Number(c.corridor || 0));

    // Spielregel: Gangknoten und Gangstücke zählen nicht ins 35er-Gebäudelimit
    const totalBuildings = admin + bluedome + clonecenter + clonepod + ghHemp + ghWheat + ghHerb + insects + pump + mixer + mixerSlag + mill + excavator + research + solar;
    const corridorCount = hub + corridor;
    const powerGenKw = solar * 135;
    const powerUseKw =
      admin * 8 +
      bluedome * 2 +
      clonecenter * 10 +
      clonepod * 6 +
      (ghHemp + ghWheat + ghHerb) * 25 +
      insects * 12 +
      pump * 15 +
      (mixer + mixerSlag) * 18 +
      mill * 10 +
      excavator * 20 +
      research * 20;
    const powerNetKw = powerGenKw - powerUseKw;

    const occRes = resolveColonyOccupancy(c, opts.occupancy);
    const activeWorkSlots = occRes.activeWorkSlots;

    const boostMult = boostActive ? (cfg.boost?.factor || 1.1) : 1.0;
    const cloneLifeHours = cfg.cloneLifeHours || 3;
    const clonesNeededPerHr = activeWorkSlots / cloneLifeHours;
    const clonesProducedPerHr = clonecenter > 0 ? clonepod * (cfg.clonesPerPodHour || 3.9) * boostMult : 0;
    const workerCapacity = Math.floor(clonesProducedPerHr * cloneLifeHours);
    const cloneRatio = clonesNeededPerHr > 0 ? Math.min(1.0, clonesProducedPerHr / clonesNeededPerHr) : 1.0;
    const powerFactor = powerNetKw >= 0 ? 1.0 : Math.max(0, powerGenKw / Math.max(1, powerUseKw));
    const effFactor = boostMult * cloneRatio * powerFactor;

    // Protein-Fix (ingame bestätigt): Protein wird erst verbraucht, wenn ein Klon produziert wird -> min(Bedarf, Produktion)
    const actualClonesConsumedPerHr = (clonecenter > 0 && clonepod > 0)
      ? Math.min(clonesNeededPerHr, clonesProducedPerHr)
      : 0;

    const bal = {
      bio_raw_soil: 0,
      mat_water: 0,
      bio_fertilizer: 0,
      bio_humus: 0,
      bio_plant_waste: 0,
      bio_protein: -actualClonesConsumedPerHr * (cfg.proteinPerClone || 1),
      bio_hemp: 0,
      bio_wheat: 0,
      bio_wheat_grist: 0,
      bio_herb: 0,
      mat_slag: 0
    };

    const sExcavator = occRes.slotsByType.excavator || 0;
    const sPump = occRes.slotsByType.pump || 0;
    const sMixer = occRes.slotsByType.mixer || 0;
    const sMixerSlag = occRes.slotsByType.mixer_slag || 0;
    const sGhHemp = occRes.slotsByType.greenhouse_hemp || 0;
    const sGhWheat = occRes.slotsByType.greenhouse_wheat || 0;
    const sGhHerb = occRes.slotsByType.greenhouse_herb || 0;
    const sInsects = occRes.slotsByType.insects || 0;
    const sMill = occRes.slotsByType.mill || 0;

    // Rates per active worker slot hour
    bal.bio_raw_soil += sExcavator * 33.6 * effFactor;
    bal.mat_water += sPump * 1.515 * effFactor;

    bal.bio_raw_soil -= sMixer * 16.8 * effFactor;
    bal.bio_fertilizer -= sMixer * 4.2 * effFactor;
    bal.bio_humus += sMixer * 16.8 * effFactor;

    bal.bio_raw_soil -= sMixerSlag * 16.8 * effFactor;
    bal.mat_slag -= sMixerSlag * 16.8 * effFactor;
    bal.bio_humus += sMixerSlag * 16.8 * effFactor;

    // Greenhouses
    bal.bio_humus -= sGhHemp * 1.2 * effFactor;
    bal.mat_water -= sGhHemp * 0.433 * effFactor;
    bal.bio_hemp += sGhHemp * 1.2 * effFactor;
    bal.bio_plant_waste += sGhHemp * 1.2 * effFactor;

    bal.bio_humus -= sGhWheat * 1.0 * effFactor;
    bal.mat_water -= sGhWheat * 0.361 * effFactor;
    bal.bio_wheat += sGhWheat * 1.0 * effFactor;
    bal.bio_plant_waste += sGhWheat * 1.0 * effFactor;

    bal.bio_humus -= sGhHerb * 0.6 * effFactor;
    bal.mat_water -= sGhHerb * 0.216 * effFactor;
    bal.bio_herb += sGhHerb * 0.6 * effFactor;
    bal.bio_plant_waste += sGhHerb * 0.6 * effFactor;

    // Insects & Mill
    bal.bio_plant_waste -= sInsects * 5.6 * effFactor;
    bal.bio_protein += sInsects * 4.333 * effFactor;
    bal.bio_fertilizer += sInsects * 2.8 * effFactor;

    bal.bio_wheat -= sMill * 4.0 * effFactor;
    bal.bio_wheat_grist += sMill * 4.0 * effFactor;

    const warnings = [];
    if (totalBuildings > (cfg.maxBuildings || 35)) warnings.push(`Gebäudelimit überschritten (${totalBuildings} / ${cfg.maxBuildings || 35} ohne Gänge)!`);
    if (admin === 0) warnings.push('Verwaltungszentrum fehlt');
    if (bluedome === 0) warnings.push('Luftkuppel für Sauerstoffversorgung fehlt');
    if (clonecenter === 0 || clonepod === 0) warnings.push('Klonzentrum / Klonkammer fehlt (0 Arbeitsklone)');
    if (clonepod > clonecenter * 5) warnings.push(`Zu viele Klonkammern: ${clonepod} an ${clonecenter} Klonzentrum/Zentren (max. 5 je Zentrum!)`);
    if (powerNetKw < 0) warnings.push(`Stromdefizit: ${powerNetKw} kW (mehr Solarfelder bauen)`);
    if (cloneRatio < 0.99) warnings.push(`Klon-Engpass: ${clonesProducedPerHr.toFixed(1)} / ${clonesNeededPerHr.toFixed(1)} Klone/h (Anlage läuft bei ${Math.round(cloneRatio * 100)} %)`);
    if (bal.bio_humus < -0.1) warnings.push(`Humus-Defizit (${bal.bio_humus.toFixed(1)}/h)`);
    if (bal.mat_water < -0.1) warnings.push(`Wasser-Defizit (${bal.mat_water.toFixed(1)}/h)`);
    if (bal.bio_protein < -0.1) warnings.push(`Protein-Defizit (${bal.bio_protein.toFixed(1)}/h)`);
    if (bal.bio_plant_waste < -0.1) warnings.push(`Pflanzenreste-Defizit für Insektenfarm (${bal.bio_plant_waste.toFixed(1)}/h)`);

    // Monetization comparison (hourly sell value of final crops / lab products)
    const rawHemp = Math.max(0, bal.bio_hemp);
    const rawGrist = Math.max(0, bal.bio_wheat_grist);
    const rawWheat = Math.max(0, bal.bio_wheat);
    const rawHerb = Math.max(0, bal.bio_herb);
    const freeWater = Math.max(0, bal.mat_water);

    const sellUnit = (id) => simulateMarketSell(id, 1, systemId, stockRatio, null, D).avgUnitPrice;
    const buyUnit = (id) => simulateMarketBuy(id, 1, systemId, stockRatio, null, D).avgUnitPrice;

    const totalBuildingBuyCost = Math.round(
      admin * buyUnit('bld_admin_center') +
      bluedome * buyUnit('bld_air_dome') +
      clonecenter * buyUnit('bld_clone_center') +
      clonepod * buyUnit('bld_clone_pod') +
      (ghHemp + ghWheat + ghHerb) * buyUnit('bld_greenhouse') +
      insects * buyUnit('bld_insect_farm') +
      pump * buyUnit('bld_water_pump') +
      (mixer + mixerSlag) * buyUnit('bld_soil_mixer') +
      mill * buyUnit('bld_mill') +
      excavator * buyUnit('bld_excavator') +
      research * buyUnit('bld_research_station') +
      solar * buyUnit('bld_solar_field') +
      hub * buyUnit('bld_corridor_hub') +
      corridor * buyUnit('bld_corridor')
    );

    const rawHourly =
      rawHemp * sellUnit('bio_hemp') +
      rawGrist * sellUnit('bio_wheat_grist') +
      rawWheat * sellUnit('bio_wheat') +
      rawHerb * sellUnit('bio_herb') +
      freeWater * sellUnit('mat_water');

    // Lab monetization: Herbs -> Booster (7 herb + 7 water -> 1 booster), Grist -> Whisky (3 grist + 7 water -> 1 whisky), Hemp -> Plates (1 hemp + 2 slag -> 1 plate)
    const boosterBatches = rawHerb / 7;
    const boosterVal = boosterBatches * sellUnit('bio_stim_mining') - Math.max(0, boosterBatches * 7 - freeWater) * buyUnit('mat_water');
    const medkitVal = boosterBatches * 3 * sellUnit('trade_medkit') - Math.max(0, boosterBatches * 7 - freeWater) * buyUnit('mat_water');
    const whiskyBatches = rawGrist / 3;
    const whiskyVal = whiskyBatches * sellUnit('trade_whisky') - Math.max(0, whiskyBatches * 7 - freeWater) * buyUnit('mat_water');
    const hempPlateVal = rawHemp * (sellUnit('part_structure_plates') - 2 * buyUnit('mat_slag'));
    const bioFuelBatches = rawGrist;
    const bioFuelVal = bioFuelBatches * 8 * sellUnit('fuel_co_o2') * 0.9; // refinery efficiency

    const refinedHourly = Math.max(rawHemp * sellUnit('bio_hemp'), hempPlateVal)
      + Math.max(rawGrist * sellUnit('bio_wheat_grist'), whiskyVal, bioFuelVal)
      + Math.max(rawHerb * sellUnit('bio_herb'), boosterVal, medkitVal)
      + rawWheat * sellUnit('bio_wheat');

    const monetization = [
      { id: 'booster', label: 'Heilkraut → Piloten-Booster (Labor)', crPerHour: Math.round(boosterVal) },
      { id: 'medkit', label: 'Heilkraut → Medizinkisten (Labor)', crPerHour: Math.round(medkitVal) },
      { id: 'whisky', label: 'Weizenschrot → Erd-Whisky (Labor)', crPerHour: Math.round(whiskyVal) },
      { id: 'biofuel', label: 'Weizenschrot → Bio-Treibstoff (Raffinerie)', crPerHour: Math.round(bioFuelVal) },
      { id: 'hemp_plates', label: 'Hanf → Strukturplatten (Fabrik + Schlacke)', crPerHour: Math.round(hempPlateVal) }
    ];

    return {
      totalBuildings,
      corridorCount,
      maxBuildings: cfg.maxBuildings || 35,
      powerGenKw,
      powerUseKw,
      powerNetKw,
      activeWorkSlots,
      maxWorkSlots: occRes.maxWorkSlots,
      workerCapacity,
      instanceSlots: occRes.instancesByType,
      clonesNeededPerHr: Number(clonesNeededPerHr.toFixed(1)),
      clonesProducedPerHr: Number(clonesProducedPerHr.toFixed(1)),
      effectivePct: Math.round(effFactor * 100),
      balances: Object.fromEntries(Object.entries(bal).map(([k, v]) => [k, Number(v.toFixed(2))])),
      warnings,
      rawHourly: Math.round(rawHourly),
      refinedHourly: Math.round(refinedHourly),
      totalBuildingBuyCost,
      monetization
    };
  }

  function suggestColonyOccupancy(counts, options, data) {
    const D = getData(data);
    const opts = options || {};
    const c = counts || {};
    const cfg = D.colonyConfig || { cloneLifeHours: 3, clonesPerPodHour: 3.9 };
    const clonecenter = Math.max(0, Number(c.clonecenter || 0));
    const clonepod = Math.max(0, Number(c.clonepod || 0));
    const boostMult = opts.boostActive ? (cfg.boost?.factor || 1.1) : 1.0;
    const cloneLifeHours = cfg.cloneLifeHours || 3;
    const clonesProducedPerHr = clonecenter > 0 ? clonepod * (cfg.clonesPerPodHour || 3.9) * boostMult : 0;
    const maxCap = Math.floor(clonesProducedPerHr * cloneLifeHours);

    const occ = {};
    let totalSlots = 0;
    const order = ['research', 'insects', 'pump', 'mixer', 'mixer_slag', 'mill', 'excavator', 'greenhouse_hemp', 'greenhouse_wheat', 'greenhouse_herb'];
    for (const key of order) {
      const cnt = Math.max(0, Math.floor(Number(c[key] || 0)));
      const maxPer = COLONY_WORK_SLOT_SPECS[key] || 0;
      occ[key] = Array(cnt).fill(maxPer);
      totalSlots += cnt * maxPer;
    }

    let toTrim = Math.max(0, totalSlots - maxCap);
    for (const key of order) {
      if (toTrim <= 0) break;
      const arr = occ[key];
      for (let i = arr.length - 1; i >= 0 && toTrim > 0; i--) {
        const take = Math.min(arr[i], toTrim);
        arr[i] -= take;
        toTrim -= take;
      }
      // Consolidate partial occupancy per building type so at most 1 instance is partial
      const maxPer = COLONY_WORK_SLOT_SPECS[key] || 1;
      const sum = arr.reduce((a, b) => a + b, 0);
      let rem = sum;
      for (let i = 0; i < arr.length; i++) {
        const put = Math.min(maxPer, rem);
        arr[i] = put;
        rem -= put;
      }
    }

    return {
      occupancy: occ,
      activeWorkSlots: Math.min(totalSlots, maxCap),
      maxClonesCap: maxCap
    };
  }

  function calculateColonyBuildPlan(targetCounts, options, data) {
    const D = getData(data);
    const opts = options || {};
    const systemId = opts.systemId === 'system_4a' ? 'system_4a' : (opts.systemId === 'system_2' ? 'system_2' : 'system_1');
    const stockRatio = opts.stockRatio != null ? opts.stockRatio : 1.0;
    const target = targetCounts || {};
    const base = opts.onlyUpgrade && opts.baseCounts ? opts.baseCounts : {};
    const doneMap = opts.doneCounts && typeof opts.doneCounts === 'object' ? opts.doneCounts : {};
    const buyFlags = opts.buyMode && typeof opts.buyMode === 'object' ? opts.buyMode : {};

    const kitCounts = {};
    for (const [colKey, itemId] of Object.entries(COLONY_BUILDING_ITEM_MAP)) {
      const tVal = Math.max(0, Math.floor(Number(target[colKey] || 0)));
      const bVal = opts.onlyUpgrade ? Math.max(0, Math.floor(Number(base[colKey] || 0))) : 0;
      const diff = Math.max(0, tVal - bVal);
      if (diff > 0) {
        kitCounts[itemId] = (kitCounts[itemId] || 0) + diff;
      }
    }

    const buyUnit = (id) => simulateMarketBuy(id, 1, systemId, stockRatio, null, D).avgUnitPrice;
    const kits = [];
    const buildTargets = [];
    let buyTotalCost = 0;

    for (const [itemId, needed] of Object.entries(kitCounts)) {
      const it = D.items[itemId];
      const done = clamp(Math.floor(Number(doneMap[itemId] || 0)), 0, needed);
      const open = Math.max(0, needed - done);
      const unitBuy = Math.round(buyUnit(itemId));
      const isBuy = Boolean(buyFlags[itemId]);
      if (open > 0) {
        if (isBuy) {
          buyTotalCost += open * unitBuy;
        } else {
          buildTargets.push({ itemId, qty: open });
        }
      }
      kits.push({
        itemId,
        label: it ? it.name : itemId,
        needed,
        done,
        open,
        isBuy,
        buyUnitPrice: unitBuy
      });
    }

    let buildFeeCost = 0;
    let buildMatCost = 0;
    let serialDurationSec = 0;
    let refineryFeeNote = 0;
    const t1Materials = [];
    const t2t3Intermediates = [];

    if (buildTargets.length > 0) {
      const tree = calculateCraftingTree(buildTargets, {
        facility: 'factory',
        systemId,
        stockRatio,
        useRefinery: false,
        valuationMode: 'buy'
      }, D);
      if (tree) {
        buildFeeCost = Math.round(tree.totalCreditFees || 0);
        serialDurationSec = Math.round(tree.singleDurationSec || 0);

        const steps = Array.isArray(tree.chronologicalSteps) ? tree.chronologicalSteps : [];
        const interMap = new Map();
        for (const st of steps) {
          for (const [outId, outQty] of Object.entries(st.outputs || {})) {
            if (!kitCounts[outId]) {
              const prev = interMap.get(outId);
              const q = Number(outQty || 0);
              if (prev) prev.qty += q;
              else interMap.set(outId, {
                itemId: outId,
                name: (D.items[outId] && D.items[outId].name) || outId,
                qty: q,
                unitPrice: Math.round(buyUnit(outId))
              });
            }
          }
        }
        for (const v of interMap.values()) t2t3Intermediates.push(v);

        const rawList = [...(tree.otherRaw || []), ...(tree.rawOres || [])];
        for (const raw of rawList) {
          const rid = raw.id || raw.itemId;
          const unitP = Math.round(buyUnit(rid));
          const totP = Math.round((raw.qty || 0) * unitP);
          buildMatCost += totP;
          t1Materials.push({
            itemId: rid,
            name: raw.name || (D.items[rid] && D.items[rid].name) || rid,
            qty: Number((raw.qty || 0).toFixed(1)),
            unitPrice: unitP,
            totalCost: totP
          });
        }

        const treeRef = calculateCraftingTree(buildTargets, {
          facility: 'factory',
          systemId,
          stockRatio,
          useRefinery: true,
          valuationMode: 'buy'
        }, D);
        if (treeRef) {
          refineryFeeNote = Math.max(0, Math.round(treeRef.totalRefineryFees || 0));
        }
      }
    }

    return {
      kits,
      t1Materials: t1Materials.sort((a, b) => b.totalCost - a.totalCost),
      t2t3Intermediates: t2t3Intermediates.sort((a, b) => b.qty - a.qty),
      buyTotalCost,
      buildFeeCost,
      buildMatCost,
      buildTotalCost: buildFeeCost + buildMatCost,
      refineryFeeNote,
      serialDurationSec
    };
  }

  // ---------- 4. PvE Combat Site Evaluator ----------

  function evaluateCombatSite(siteId, options, data) {
    const D = getData(data);
    const opts = options || {};
    const site = (D.combatSites || []).find((s) => s.id === siteId) || (D.combatSites || [])[0];
    if (!site) return null;
    const waveSet = D.waveSets[site.waveSet];
    if (!waveSet) return null;

    const systemId = site.systemId;
    const stockRatio = opts.stockRatio != null ? opts.stockRatio : 1.0;

    let totalBounty = 0;
    let totalShards = 0;
    let totalDeflector = 0;
    let totalAblator = 0;
    let totalStructure = 0;
    let maxWaveDps = 0;
    const maxWaveDpsByType = { ion: 0, ballistic: 0, antimatter: 0 };
    const blueprintDrops = {};
    let expectedHullLoot = 0;

    const waves = (waveSet.waves || []).map((w, idx) => {
      let wDps = 0;
      const wDpsByType = { ion: 0, ballistic: 0, antimatter: 0 };
      let wBounty = 0;
      let wDef = 0;
      let wAbl = 0;
      let wStr = 0;
      const enemies = [];

      for (const e of w.enemies || []) {
        const hull = D.enemyHulls[e.hull];
        if (!hull) continue;
        const cnt = e.count || 1;
        enemies.push({ id: hull.id, name: hull.name, count: cnt });
        wDps += hull.totalDps * cnt;
        for (const [dt, val] of Object.entries(hull.dpsByType || {})) {
          wDpsByType[dt] = (wDpsByType[dt] || 0) + val * cnt;
        }
        wBounty += hull.bounty * cnt * (site.bountyFactor || 1.0) * (site.rewardFactor || 1.0);
        wDef += hull.deflector * cnt;
        wAbl += hull.ablator * cnt;
        wStr += hull.structure * cnt;

        totalShards += hull.lootAlienShards * (hull.wreckFieldChance || 0) * cnt;
        // Hull drop chances
        for (const [lootItem, chance] of Object.entries(hull.lootChances || {})) {
          const item = D.items[lootItem];
          const val = item ? simulateMarketSell(lootItem, 1, systemId, stockRatio, null, D).avgUnitPrice : 0;
          expectedHullLoot += val * chance * cnt * (site.rewardFactor || 1.0);
          if (lootItem.startsWith('blueprint_')) {
            const prevFail = 1 - (blueprintDrops[lootItem] || 0);
            const curFail = Math.pow(Math.max(0, 1 - chance), cnt);
            blueprintDrops[lootItem] = 1 - prevFail * curFail;
          }
        }
      }

      totalBounty += wBounty;
      totalDeflector += wDef;
      totalAblator += wAbl;
      totalStructure += wStr;
      if (wDps > maxWaveDps) {
        maxWaveDps = wDps;
        maxWaveDpsByType.ion = Number((wDpsByType.ion || 0).toFixed(1));
        maxWaveDpsByType.ballistic = Number((wDpsByType.ballistic || 0).toFixed(1));
        maxWaveDpsByType.antimatter = Number((wDpsByType.antimatter || 0).toFixed(1));
      }

      return {
        waveNumber: idx + 1,
        enemies,
        waveDps: Number(wDps.toFixed(1)),
        waveDpsByType: wDpsByType,
        waveHp: wDef + wAbl + wStr,
        waveBounty: Math.round(wBounty)
      };
    });

    // Shard sorting expected value
    const shardBatches = (totalShards * (site.rewardFactor || 1.0)) / 20;
    const expectedShardVal = shardBatches * (
      3 * simulateMarketSell('alien_metal', 1, systemId, stockRatio, null, D).avgUnitPrice +
      1 * simulateMarketSell('alien_crystal', 1, systemId, stockRatio, null, D).avgUnitPrice
    );

    // Round loot value
    let expectedRoundLootVal = 0;
    const roundLoot = (site.roundLoot || []).map((rl) => {
      const name = D.items[rl.item]?.name || rl.item;
      const val = simulateMarketSell(rl.item, 1, systemId, stockRatio, null, D).avgUnitPrice;
      expectedRoundLootVal += val * rl.chance;
      return { item: rl.item, name, chancePct: Number((rl.chance * 100).toFixed(1)), unitVal: Math.round(val) };
    });

    // Recommended ship tier
    let recommendation = 'Weasel (Kampf-Fit)';
    if (site.waveSet === 'waves_alien_light') recommendation = 'Matsushima (2 Waffen, leicht) oder Weasel';
    else if (site.waveSet === 'waves_alien') recommendation = 'Weasel (reines Kampf-Fit)';
    else if (site.waveSet === 'waves_alien_escort') recommendation = 'Moskva (Mittel-Fit)';
    else if (site.waveSet === 'waves_alien_strong') recommendation = 'Moskva (Voll-Fit + Pilot-Kiting)';
    else if (site.waveSet === 'waves_alien_group') recommendation = 'Gruppe (mind. 2× Moskva, Endboss Dreadnought!)';

    return {
      site,
      waveSetName: waveSet.name,
      waves,
      totalBounty: Math.round(totalBounty),
      expectedLootValue: Math.round(expectedHullLoot + expectedShardVal + expectedRoundLootVal),
      totalRoundValue: Math.round(totalBounty + expectedHullLoot + expectedShardVal + expectedRoundLootVal),
      totalDeflector,
      totalAblator,
      totalStructure,
      totalHp: totalDeflector + totalAblator + totalStructure,
      maxWaveDps: Number(maxWaveDps.toFixed(1)),
      maxWaveDpsByType,
      blueprintDrops: Object.entries(blueprintDrops).map(([id, p]) => ({
        id,
        name: D.items[id]?.name || id,
        chancePct: Number((p * 100).toFixed(1))
      })),
      roundLoot,
      recommendation
    };
  }

  // ---------- 5. Warp, Jump, Module Comparison & Price Range ----------

  function calculateWarpAndJump(options, data) {
    const D = getData(data);
    const opts = options || {};
    const ship = D.ships.find((s) => s.id === (opts.shipId || 'hull_starter_utility')) || D.ships[0];
    const systemId = opts.systemId || 'system_1';
    const sys = D.systems[systemId] || D.systems.system_1;
    const roundTrip = opts.roundTrip !== false;
    const legs = roundTrip ? 2 : 1;
    const dist = Math.max(0.1, Number(opts.distAu || 2.5));
    const jumpCount = Math.max(0, Math.floor(Number(opts.jumps || 0)));
    const stockRatio = opts.stockRatio != null ? opts.stockRatio : 1.0;

    const fuelCapacity = ship.fuelCapacity || 100;
    const repairPerPct = sys.warpRepairPerPercent || 130;
    const fuelUnitPrice = simulateMarketBuy('fuel_co_o2', 1, systemId, stockRatio, null, D).avgUnitPrice;
    const costPerJump = getCostPerJump(D);

    const driveIds = ['mod_drive_1', 'mod_drive_2', 'mod_jump_drive_1'];
    const drives = driveIds.map((dId) => {
      const m = D.modules[dId];
      if (!m) return null;
      const a = m.attributes || {};
      const hasJumpSlot = !m.jump || Boolean(ship.slots && ship.slots.jump);
      const fitsShip = hasJumpSlot && (ship.cpu || 0) >= (m.cpu || 0) && (ship.powergrid || 0) >= (m.powergrid || 0);
      const warpFuelBase = a.warp_fuel_base != null ? a.warp_fuel_base : 1.5;
      const warpFuelPerAu = a.warp_fuel_per_au != null ? a.warp_fuel_per_au : 3.0;
      const warpWearBase = a.warp_wear_base != null ? a.warp_wear_base : 2.0;
      const warpWearPerAu = a.warp_wear_per_au != null ? a.warp_wear_per_au : 1.5;

      const warpFuel = Number(((warpFuelBase + warpFuelPerAu * dist) * legs).toFixed(1));
      const fitsInTank = warpFuel <= fuelCapacity;
      const maxOneWayAuPerTank = Number(((fuelCapacity - warpFuelBase) / Math.max(0.1, warpFuelPerAu)).toFixed(1));
      const warpTimeOneWaySec = Math.round((a.warp_calculation_time || 6) + dist / Math.max(0.5, a.warp_speed || 2));
      const warpWearPct = Number(((warpWearBase + warpWearPerAu * dist) * legs).toFixed(1));
      const repairCostCr = Math.round(warpWearPct * repairPerPct);
      const fuelBuyCostCr = Math.round(warpFuel * fuelUnitPrice);

      const jumpWearPct = m.jump ? jumpCount * (a.jump_wear || 10) : 0;
      const jumpTanksNeeded = m.jump ? jumpCount : 0;
      const jumpCostCr = m.jump && jumpCount > 0 ? jumpCount * costPerJump : 0;
      const totalTripCostCr = repairCostCr + fuelBuyCostCr + jumpCostCr;

      return {
        id: m.id,
        name: m.name,
        short: m.short,
        cpu: m.cpu || 0,
        powergrid: m.powergrid || 0,
        isJumpDrive: Boolean(m.jump),
        fitsShip,
        fitNote: !hasJumpSlot
          ? `${ship.name} hat keinen Sprung-Slot`
          : (!fitsShip ? `Benötigt ${m.cpu} CPU / ${m.powergrid} PG (${ship.name}: ${ship.cpu}/${ship.powergrid})` : null),
        warpSpeedAu: a.warp_speed || 2,
        warpCalcSec: a.warp_calculation_time || 6,
        warpTimeOneWaySec,
        warpFuel,
        fitsInTank,
        maxOneWayAuPerTank,
        warpWearPct,
        repairCostCr,
        fuelBuyCostCr,
        jumpWearPct,
        jumpTanksNeeded,
        jumpCostCr,
        totalTripCostCr,
        dynamoEffectiveKw: Math.round((a.dynamo_output || 0) * (ship.dynamoHullFactor || 1)),
        maxVelocity: Math.round((a.max_velocity || 110) + (ship.maxVelocityOffset || 0))
      };
    }).filter(Boolean);

    return {
      shipId: ship.id,
      shipName: ship.name,
      fuelCapacity,
      systemId: sys.id,
      systemName: sys.name,
      repairPerPct,
      distAu: dist,
      roundTrip,
      jumps: jumpCount,
      drives
    };
  }

  const MOD_PCT_LABELS = [
    ['cargo_capacity_bonus', 'Fracht'],
    ['max_velocity_bonus', 'Tempo'],
    ['acceleration_bonus', 'Beschl.'],
    ['turn_rate_bonus', 'Wendigkeit'],
    ['dynamo_output_bonus', 'Dynamo'],
    ['harness_throughput_bonus', 'Durchsatz'],
    ['deflector_capacity_bonus', 'Schild'],
    ['deflector_recharge_time_bonus', 'Schild-Ladezeit'],
    ['ablator_capacity_bonus', 'Panzerung'],
    ['structure_capacity_bonus', 'Rumpf'],
    ['collector_range_bonus', 'Sammler-Reichw.'],
    ['mining_yield_bonus', 'Abbau-Ertrag'],
    ['weapon_damage_bonus', 'Waffenschaden'],
    ['weapon_damage_ion_bonus', 'Ion-Schaden'],
    ['weapon_cycle_ion_bonus', 'Ion-Zyklus'],
    ['weapon_damage_ballistic_bonus', 'Ball.-Schaden'],
    ['weapon_cycle_ballistic_bonus', 'Ball.-Zyklus'],
    ['weapon_damage_antimatter_bonus', 'AM-Schaden'],
    ['weapon_cycle_antimatter_bonus', 'AM-Zyklus'],
    ['weapon_tracking_bonus', 'Tracking'],
    ['weapon_range_bonus', 'Waffen-Reichw.'],
    ['lock_time_bonus', 'Aufschaltzeit'],
    ['lock_range_bonus', 'Aufschalt-Reichw.'],
    ['signature_radius_bonus', 'Signatur'],
    ['resist_deflector_ion', 'Schild-Ion-Res.'],
    ['resist_deflector_ballistic', 'Schild-Ball-Res.'],
    ['resist_deflector_antimatter', 'Schild-AM-Res.']
  ];

  const DMG_LABELS = { ion: 'Ion', ballistic: 'Ballistik', antimatter: 'Antimaterie' };
  const SLOT_ORDER = { high: 1, mid: 2, low: 3, drive: 4, harness: 5 };

  function summarizeModule(m) {
    const a = m.attributes || {};
    const parts = [];

    if (m.weapon) {
      const w = m.weapon;
      const dps = Number((w.damage / Math.max(0.2, w.cycle)).toFixed(1));
      parts.push(`${dps} DPS (${DMG_LABELS[w.damage_type] || w.damage_type})`);
      parts.push(`${Math.round((w.max_range || 0) / 1000)} km`);
      if (w.ammo) parts.push('braucht Munition');
    } else if (m.slot === 'drive') {
      parts.push(`${a.max_velocity || 110} m/s`);
      parts.push(`Warp ${a.warp_speed || 2} AU/s`);
      parts.push(`Dynamo ${a.dynamo_output || 0} kW`);
      if (m.jump) parts.push(`Sprungfähig (${a.jump_wear || 20} %/Sprung)`);
    } else if (m.slot === 'harness') {
      parts.push(`${a.harness_throughput || 0} kW Durchsatz`);
      parts.push(`${Math.round((a.harness_loss || 0) * 100)} % Verlust`);
    } else if (a.mining_yield) {
      parts.push(`${a.mining_yield} m³/${a.mining_cycle || 30}s`);
      parts.push(`${Math.round((a.mining_range || 0) / 1000)} km`);
    } else if (m.facility === 'ship_smelter') {
      parts.push('70 % Ausbeute im All (60 kW)');
    } else if (a.solar_output) {
      parts.push(`${a.solar_output} kW @ 1 AU`);
    } else if (a.battery_capacity) {
      parts.push(`${a.battery_capacity} kWh Akku`);
    } else if (a.deflector_capacity) {
      parts.push(`${a.deflector_capacity} Schild-HP`);
    } else if (a.warp_stability) {
      parts.push(`+${a.warp_stability} Warp-Stabilität`);
    }

    if (m.active) {
      if (m.active.tool === 'scrap_cutter') {
        parts.push(`${((a.scrap_cut_range || 2000) / 1000).toFixed(0)} km Schneider`);
      } else if (m.active.deflector_restore) {
        parts.push(`+${Math.round(m.active.deflector_restore * 100)} % Schild-Puls`);
      } else if (m.active.ablator_restore) {
        parts.push(`+${Math.round(m.active.ablator_restore * 100)} % Ablator (Paste)`);
      } else if (m.active.attributes?.max_velocity_bonus) {
        parts.push(`+${Math.round(m.active.attributes.max_velocity_bonus * 100)} % Tempo (aktiv)`);
      } else if (m.active.attributes?.resist_deflector_ion) {
        parts.push(`+${Math.round(m.active.attributes.resist_deflector_ion * 100)} % Schild-Res. (aktiv)`);
      } else if (m.active.target_attributes?.warp_disruption) {
        parts.push(`-${m.active.target_attributes.warp_disruption} Warp-Störung (${Math.round((m.active.range || 0) / 1000)} km)`);
      } else if (m.active.target_attributes?.max_velocity_bonus) {
        parts.push(`${Math.round(m.active.target_attributes.max_velocity_bonus * 100)} % Ziel-Tempo (${Math.round((m.active.range || 0) / 1000)} km)`);
      } else if (m.active.target_attributes?.signature_radius_bonus) {
        parts.push(`+${Math.round(m.active.target_attributes.signature_radius_bonus * 100)} % Ziel-Signatur (${Math.round((m.active.range || 0) / 1000)} km)`);
      }
    }

    for (const [key, label] of MOD_PCT_LABELS) {
      if (a[key] != null && a[key] !== 0) {
        const pct = Math.round(a[key] * 100);
        parts.push(`${pct > 0 ? '+' : ''}${pct} % ${label}`);
      }
    }
    if (a.idle_draw) parts.push(`+${a.idle_draw} kW Grundlast`);
    return parts.join(' · ') || 'Passives Schiffsmodul';
  }

  function getModuleComparisonList(slotFilter, data) {
    const D = getData(data);
    const filter = slotFilter || 'all';
    const list = Object.values(D.modules || {})
      .filter((m) => filter === 'all' || m.slot === filter)
      .map((m) => {
        const a = m.attributes || {};
        const dps = m.weapon ? Number((m.weapon.damage / Math.max(0.2, m.weapon.cycle)).toFixed(1)) : 0;
        const powerDrawKw = a.mining_laser_draw || m.weapon?.power_draw || m.active?.draw_kw || (m.facility === 'ship_smelter' ? 60 : (a.idle_draw || 0));
        return {
          id: m.id,
          name: m.name,
          short: m.short || '',
          slot: m.slot,
          size: m.size || 'S',
          cpu: m.cpu || 0,
          powergrid: m.powergrid || 0,
          volume: m.volume || 0,
          basePrice: D.items[m.id]?.basePrice || 0,
          powerDrawKw,
          dps,
          summary: summarizeModule(m)
        };
      });

    list.sort((a, b) => {
      const sa = SLOT_ORDER[a.slot] || 9;
      const sb = SLOT_ORDER[b.slot] || 9;
      if (sa !== sb) return sa - sb;
      return a.name.localeCompare(b.name, 'de');
    });
    return list;
  }

  function getItemPriceRange(itemId, systemId, data) {
    const D = getData(data);
    const item = D.items[itemId];
    if (!item || item.basePrice <= 0) {
      return { basePrice: 0, sysBasePrice: 0, minSellPrice: 0, maxBuyPrice: 0 };
    }
    const sysId = systemId || 'system_1';
    const sysBasePrice = Math.round(getSystemBasePrice(item, sysId, D));
    const maxStock = getEffectiveMaxStock(item, sysId, D);
    const minSellPrice = item.notBought
      ? 0
      : Math.round(simulateMarketSell(itemId, 1, sysId, null, maxStock, D).avgUnitPrice);
    const maxBuyPrice = Math.round(simulateMarketBuy(itemId, 1, sysId, null, 0, D).avgUnitPrice);
    return {
      basePrice: item.basePrice,
      sysBasePrice,
      minSellPrice,
      maxBuyPrice
    };
  }

  // ---------- 6. Loadout Statistics & Fitting Extraction ----------

  function computeLoadoutStats(routeRuns, loadouts, data) {
    const D = getData(data);
    const runs = Array.isArray(routeRuns) ? routeRuns : [];
    const loList = Array.isArray(loadouts) ? loadouts : [];
    const getShipName = (sId) => D.ships.find((s) => s.id === sId)?.name || sId || 'Unbekannt';

    const byId = {};
    for (const lo of loList) {
      if (!lo || !lo.id) continue;
      byId[lo.id] = {
        loadoutId: lo.id,
        loadoutName: lo.name || lo.id,
        shipId: lo.shipId || 'hull_starter_utility',
        shipName: getShipName(lo.shipId),
        roleTag: lo.roleTag || 'allround',
        source: lo.source || 'local',
        verified: Boolean(lo.verified),
        runCount: 0,
        totalDurationSec: 0,
        totalCredits: 0,
        avgCrPerHour: 0,
        bestCrPerHour: 0,
        avgDurationSec: 0,
        avgCreditsPerRun: 0,
        _routes: {},
        routes: [],
        topRoute: null
      };
    }

    let totalRuns = 0;
    let totalCredits = 0;
    let totalDurationSec = 0;

    for (const r of runs) {
      if (!r) continue;
      const lid = r.loadoutId || 'unknown';
      if (!byId[lid]) {
        byId[lid] = {
          loadoutId: lid,
          loadoutName: r.loadoutName || 'Unbekanntes Loadout',
          shipId: r.shipId || 'hull_starter_utility',
          shipName: r.shipName || getShipName(r.shipId),
          roleTag: r.roleTag || 'allround',
          source: 'local',
          verified: false,
          runCount: 0,
          totalDurationSec: 0,
          totalCredits: 0,
          avgCrPerHour: 0,
          bestCrPerHour: 0,
          avgDurationSec: 0,
          avgCreditsPerRun: 0,
          _routes: {},
          routes: [],
          topRoute: null
        };
      }

      const dur = Math.max(1, Math.round(Number(r.durationSec || 0)));
      const cr = Math.max(0, Math.round(Number(r.earnedCredits || 0)));
      const runRate = r.crPerHour != null ? Math.round(Number(r.crPerHour)) : Math.round((cr / dur) * 3600);

      const entry = byId[lid];
      entry.runCount += 1;
      entry.totalDurationSec += dur;
      entry.totalCredits += cr;
      if (runRate > entry.bestCrPerHour) entry.bestCrPerHour = runRate;

      const rName = (r.routeName || '').trim() || 'Unbenannte Route';
      if (!entry._routes[rName]) {
        entry._routes[rName] = { routeName: rName, runCount: 0, totalDurationSec: 0, totalCredits: 0, avgCrPerHour: 0 };
      }
      const rt = entry._routes[rName];
      rt.runCount += 1;
      rt.totalDurationSec += dur;
      rt.totalCredits += cr;

      totalRuns += 1;
      totalCredits += cr;
      totalDurationSec += dur;
    }

    const byLoadout = Object.values(byId).map((entry) => {
      entry.avgCrPerHour = entry.totalDurationSec > 0 ? Math.round((entry.totalCredits / entry.totalDurationSec) * 3600) : 0;
      entry.avgDurationSec = entry.runCount > 0 ? Math.round(entry.totalDurationSec / entry.runCount) : 0;
      entry.avgCreditsPerRun = entry.runCount > 0 ? Math.round(entry.totalCredits / entry.runCount) : 0;

      entry.routes = Object.values(entry._routes)
        .map((rt) => ({
          ...rt,
          avgCrPerHour: rt.totalDurationSec > 0 ? Math.round((rt.totalCredits / rt.totalDurationSec) * 3600) : 0
        }))
        .sort((a, b) => b.avgCrPerHour - a.avgCrPerHour || b.runCount - a.runCount);

      entry.topRoute = entry.routes.length > 0 ? entry.routes[0].routeName : null;
      delete entry._routes;
      return entry;
    });

    byLoadout.sort((a, b) => {
      if (a.runCount > 0 && b.runCount === 0) return -1;
      if (a.runCount === 0 && b.runCount > 0) return 1;
      if (a.runCount > 0 && b.runCount > 0) {
        return b.avgCrPerHour - a.avgCrPerHour || b.totalCredits - a.totalCredits;
      }
      return a.loadoutName.localeCompare(b.loadoutName, 'de');
    });

    return {
      totalRuns,
      totalCredits,
      totalDurationSec,
      overallCrPerHour: totalDurationSec > 0 ? Math.round((totalCredits / totalDurationSec) * 3600) : 0,
      byLoadout
    };
  }

  function extractShipConfigFromFitting(shipId, fitting, data) {
    const D = getData(data);
    const f = fitting || {};
    const evalRes = evaluateFitting(shipId, f, {}, D);
    const ship = D.ships.find((s) => s.id === evalRes.shipId) || D.ships[0];
    const maxHighSlots = (ship && ship.slots && Array.isArray(ship.slots.high)) ? ship.slots.high.length : 4;
    const high = Array.isArray(f.high) ? f.high : [];
    const fittedIds = new Set([f.drive, f.harness, ...high, ...(f.mid || []), ...(f.low || [])].filter(Boolean));

    const laser1 = high.filter((id) => id === 'mod_mining_laser_1').length;
    const laser2 = high.filter((id) => id === 'mod_mining_laser_2').length;
    const totalLasers = laser1 + laser2;

    return {
      shipId: evalRes.shipId,
      cargoCapacity: evalRes.cargoCapacity,
      laserCount: maxHighSlots > 0 ? Math.max(1, Math.min(maxHighSlots, totalLasers || 1)) : 0,
      laserTier: laser2 > 0 ? 2 : 1,
      hasSmelter: fittedIds.has('mod_smelter_1'),
      hasScrapCutter: fittedIds.has('mod_scrap_cutter'),
      hasSolar: fittedIds.has('mod_solar_1')
    };
  }

  // ---------- 7. Exchange Charts, Stack-Selling & Advanced Recipe Analytics ----------

  const RAW_FREE_GROUPS = new Set([
    'Rohstoffe/Erze',
    'Rohstoffe/Schrott',
    'Loot/Splitter',
    'Loot/Baupläne',
    'Loot/Bergungsgut',
    'Handelswaren/Alien-Funde',
    'Handelswaren/Fundstücke aus dem Gestein',
    'Kolonie/Erzeugnisse'
  ]);

  function resolveRatioForItem(itemId, stockRatio, itemStockRatios) {
    if (itemStockRatios && itemStockRatios[itemId] != null) {
      return Number(itemStockRatios[itemId]);
    }
    return stockRatio != null ? Number(stockRatio) : 1.0;
  }

  function getReferenceSellUnitPrice(itemId, systemId, stockRatio, itemStockRatios, data) {
    const D = getData(data);
    const item = D.items[itemId];
    if (!item || itemId === 'credits' || item.basePrice <= 0) return 0;
    const sysBase = getSystemBasePrice(item, systemId, D);
    const spreadSell = 1 - D.marketConfig.spread / 2;
    if (item.notBought) {
      return sysBase * spreadSell;
    }
    const startSt = resolveStockForItem(itemId, systemId, stockRatio, itemStockRatios, D);
    return simulateMarketSell(itemId, 1, systemId, null, startSt, D).avgUnitPrice;
  }

  function pickDefaultRecipeFacility(recipe, useRefinery) {
    const facs = Array.isArray(recipe.facilities) ? recipe.facilities : ['factory'];
    if (facs.includes('refinery') || facs.includes('ship_smelter')) {
      if (useRefinery && facs.includes('refinery')) return 'refinery';
      if (!useRefinery && facs.includes('ship_smelter')) return 'ship_smelter';
      return facs.includes('refinery') ? 'refinery' : facs[0];
    }
    if (facs.includes('factory')) return 'factory';
    if (facs.includes('lab')) return 'lab';
    return facs[0] || 'factory';
  }

  function computeSelfCraftCosts(systemId, options, data) {
    const D = getData(data);
    const opts = options || {};
    const sysId = systemId || 'system_1';
    const stockRatio = opts.stockRatio != null ? opts.stockRatio : 1.0;
    const itemStockRatios = opts.itemStockRatios || {};
    const rawFree = Boolean(opts.rawFree);
    const useRefinery = opts.useRefinery !== false;
    const allowS2 = opts.allowS2 !== false;

    const costs = {};
    const baseSellPrices = {};

    for (const [id, item] of Object.entries(D.items)) {
      const sell1 = getReferenceSellUnitPrice(id, sysId, stockRatio, itemStockRatios, D);
      baseSellPrices[id] = sell1;
      costs[id] = (rawFree && RAW_FREE_GROUPS.has(item.group)) ? 0 : sell1;
    }

    for (let pass = 0; pass < 8; pass++) {
      let changed = false;
      for (const r of D.recipes) {
        const outKeys = Object.keys(r.outputs || {});
        if (outKeys.some((o) => o.startsWith('hull_'))) continue;
        if (!allowS2 && (r.id === 'make_deuterium' || (r.inputs && r.inputs.mat_deuterium > 0))) continue;

        const facId = pickDefaultRecipeFacility(r, useRefinery);
        const { outputs, refineryFee, creditFee } = getRecipeOutputs(r, 1, facId, D);
        const outEntries = Object.entries(outputs);
        if (outEntries.length === 0) continue;

        let inputCost = refineryFee + creditFee;
        for (const [inId, q] of Object.entries(r.inputs || {})) {
          if (inId === 'credits') continue;
          inputCost += q * (costs[inId] != null ? costs[inId] : 0);
        }

        let totalOutRev = 0;
        let totalOutUnits = 0;
        for (const [outId, outQty] of outEntries) {
          totalOutRev += outQty * (baseSellPrices[outId] || 0);
          totalOutUnits += outQty;
        }

        for (const [outId, outQty] of outEntries) {
          const share = totalOutRev > 0
            ? (outQty * (baseSellPrices[outId] || 0)) / totalOutRev
            : (outQty / Math.max(1, totalOutUnits));
          const unitCost = (inputCost * share) / Math.max(1, outQty);
          if (Number.isFinite(unitCost) && unitCost >= 0 && unitCost + 1e-6 < (costs[outId] ?? Infinity)) {
            costs[outId] = unitCost;
            changed = true;
          }
        }
      }
      if (!changed) break;
    }

    return { costs, baseSellPrices };
  }

  const EN_ITEM_NAMES = {
    credits: 'Credits',
    ore_silicate: 'Silicate Rock',
    ore_iron_nickel: 'Iron-Nickel Ore',
    ore_carbonaceous: 'Carbonaceous Chondrite',
    ore_comet_ice: 'Comet Ice',
    ore_helium3_ice: 'Helium-3 Ice',
    mat_silicon: 'Silicon',
    mat_oxygen: 'Oxygen',
    mat_iron: 'Iron',
    mat_nickel: 'Nickel',
    mat_carbon: 'Carbon',
    mat_water: 'Water',
    mat_deuterium: 'Deuterium',
    mat_helium3: 'Helium-3',
    mat_aluminium: 'Aluminium',
    mat_sulfur: 'Sulfur',
    mat_slag: 'Slag',
    part_focus_lens: 'Focus Lens',
    part_focus_lens_hard: 'Hard Focus Lens',
    part_focus_lens_precision: 'Precision Lens',
    part_circuits: 'Circuits',
    part_conductors: 'Conductors',
    part_cells: 'Storage Cells',
    part_photocells: 'Photocells',
    part_structure_plates: 'Structural Plates',
    part_girders: 'Girders',
    part_nozzles: 'Nozzles',
    part_coils: 'Coils',
    part_barrels: 'Barrels',
    part_emitters: 'Emitters',
    asm_drive_core: 'Drive Core',
    asm_control_unit: 'Control Unit',
    asm_power_block: 'Power Block',
    asm_hull_segment: 'Hull Segment',
    fuel_co_o2: 'Fuel (CO/O2)',
    energy: 'Energy',
    fuel_jump_tank: 'Jump Tank, Filled',
    part_jump_tank: 'Jump Tank',
    ammo_rail_slug_1: 'Slugs (Iron Core)',
    missile_antimatter_1: 'Falcon Missile',
    part_hull_repair: 'Structural Paste',
    consumable_nanite_paste: 'Nanite Paste',
    mod_ion_cannon_1: 'Ion Cannon I',
    mod_ion_cannon_2: 'Ion Cannon II',
    mod_ion_cannon_long: 'Long-Barrel Ion Cannon',
    mod_railgun_1: 'Railgun I',
    mod_railgun_2: 'Railgun II',
    mod_antimatter_launcher_1: 'AM Missile Launcher I',
    mod_antimatter_launcher_2: 'AM Missile Launcher II',
    mod_mining_laser_1: 'Mining Laser I',
    mod_mining_laser_2: 'Mining Laser II',
    mod_scrap_cutter: 'Scrap Cutter',
    mod_smelter_1: 'Onboard Smelter I',
    mod_solar_1: 'Solar Panel I',
    mod_deflector: 'Deflector Module I',
    mod_deflector_2: 'Deflector Module II',
    mod_deflector_booster_1: 'Deflector Booster I',
    mod_deflector_booster_2: 'Deflector Booster II',
    mod_deflector_recharger: 'Deflector Recharger',
    mod_nanite_repair: 'Nanite Repairer',
    mod_tracking_computer: 'Tracking Computer',
    mod_targeting_computer: 'Targeting Computer',
    mod_alignment_aid: 'Alignment Aid',
    mod_afterburner: 'Afterburner',
    mod_warp_disruptor_1: 'Warp Disruptor I',
    mod_warp_disruptor_2: 'Warp Disruptor II',
    mod_deflector_hardener: 'Deflector Hardener',
    mod_stasis_web: 'Stasis Webifier',
    mod_target_painter: 'Target Painter',
    mod_collector_large: 'Large Collector',
    mod_battery_1: 'Battery I',
    mod_battery_2: 'Battery II',
    mod_armor_plate_1: 'Armor Plate I',
    mod_armor_plate_2: 'Armor Plate II',
    mod_resist_ion_1: 'Ion Resistance Coating I',
    mod_resist_ion_2: 'Ion Resistance Coating II',
    mod_resist_ballistic_1: 'Ballistic Resistance Coating I',
    mod_resist_ballistic_2: 'Ballistic Resistance Coating II',
    mod_resist_antimatter_1: 'Antimatter Resistance Coating I',
    mod_resist_antimatter_2: 'Antimatter Resistance Coating II',
    mod_deflector_relay: 'Deflector Relay',
    mod_structure_reinforcement: 'Structural Reinforcement',
    mod_overdrive: 'Overdrive Injector',
    mod_nanofiber: 'Nanofiber Struts',
    mod_dynamo_regulator: 'Dynamo Regulator',
    mod_mining_upgrade: 'Mining Laser Upgrade',
    mod_rail_stabilizer: 'Railgun Stabilizer',
    mod_ion_focuser: 'Ion Focuser',
    mod_missile_guidance: 'Missile Guidance',
    mod_range_amplifier: 'Range Amplifier',
    mod_cargo_expander_1: 'Cargo Hold Expander I',
    mod_cargo_expander_2: 'Cargo Hold Expander II',
    mod_power_amplifier: 'Power Amplifier',
    mod_weapon_amplifier: 'Weapon Amplifier',
    mod_heat_sink_1: 'Heat Sink I',
    mod_heat_sink_2: 'Heat Sink II',
    mod_warp_stabilizer: 'Warp Stabilizer',
    mod_drive_1: 'Drive I',
    mod_drive_2: 'Drive II',
    mod_jump_drive_1: 'Jump Drive I',
    mod_harness_1: 'Power Harness S I',
    mod_harness_2: 'Power Harness S II',
    mod_harness_m1: 'Power Harness M I',
    mod_harness_m2: 'Power Harness M II',
    mod_harness_l1: 'Power Harness L I',
    mod_harness_l2: 'Power Harness L II',
    hull_starter_utility: 'Matsushima',
    hull_miner: 'Armadillo',
    hull_allrounder: 'Weasel',
    hull_combat: 'Moskva',
    hull_hauler: 'GX3',
    hull_luxus: 'Maerzbach',
    hull_dropship_r35: 'Dropship R35',
    cont_cargo_small: 'Cargo Container S',
    cont_cargo_medium: 'Cargo Container M',
    cont_cargo_large: 'Cargo Container L',
    cont_secure_small: 'Secure Container S',
    cont_secure_medium: 'Secure Container M',
    cont_secure_large: 'Secure Container L',
    cont_wreck: 'Wreck Container',
    alien_shards: 'Alien Crystal Shards',
    scrap_raw: 'Raw Scrap',
    scrap_large: 'Large Scrap Part',
    alien_crystal: 'Alien Crystal',
    alien_metal: 'Metal Shards',
    alien_fragment: 'Alien Fragment',
    blueprint_deflector_2: 'Alien Blueprint Deflector Module II',
    blueprint_deflector_booster_2: 'Alien Blueprint Deflector Booster II',
    blueprint_resist_ion_2: 'Alien Blueprint Ion Resistance Coating II',
    blueprint_jump_drive: 'Blueprint Jump Drive',
    blueprint_luxus: 'Blueprint Maerzbach',
    blueprint_ion_cannon_long: 'Blueprint Long-Barrel Ion Cannon',
    blueprint_warp_disruptor_2: 'Blueprint Warp Disruptor II',
    blueprint_heat_sink_2: 'Blueprint Heat Sink II',
    blueprint_deflector_recharger: 'Blueprint Deflector Recharger',
    salvage_damaged_ion_cannon: 'Damaged Ion Cannon I',
    salvage_wreck_parts: 'Wreck Parts',
    trade_xeno_resonator: 'Xeno Resonator',
    trade_xeno_datacore: 'Xeno Datacore',
    trade_xeno_glyph_plate: 'Xeno Glyph Plate',
    trade_xeno_capacitor: 'Xeno Capacitor',
    trade_silent_eye: 'Silent Eye',
    trade_geode: 'Crystal Geode',
    trade_meteoric_iron: 'Meteoric Iron',
    trade_trapped_gas: 'Trapped Gas',
    trade_stardust_vial: 'Stardust Vial',
    trade_coffee: 'Real Coffee',
    trade_whisky: 'Earth Whisky',
    trade_vinyl: 'Vinyl Record',
    trade_paper_book: 'Paper Book',
    trade_flight_recorder: 'Flight Recorder',
    trade_sealed_capsule: 'Sealed Cargo Capsule',
    trade_medkit: 'Medical Kit',
    trade_seed_vault: 'Seed Vault',
    bld_admin_center: 'Admin Center',
    bld_air_dome: 'Air Dome',
    bld_clone_center: 'Cloning Center',
    bld_clone_pod: 'Cloning Pod',
    bld_greenhouse: 'Greenhouse',
    bld_insect_farm: 'Insect Farm',
    bld_water_pump: 'Water Pump',
    bld_soil_mixer: 'Soil Mixer',
    bld_mill: 'Mill',
    bld_solar_field: 'Solar Field',
    bld_excavator: 'Excavator Vehicle',
    bld_research_station: 'Research Station',
    bld_corridor: 'Corridor Segment',
    bld_corridor_hub: 'Corridor Hub',
    bio_raw_soil: 'Raw Soil',
    bio_fertilizer: 'Fertilizer',
    bio_humus: 'Fertile Soil',
    bio_hemp: 'Hemp',
    bio_wheat: 'Wheat',
    bio_herb: 'Medicinal Herb',
    bio_wheat_grist: 'Wheat Grist',
    bio_plant_waste: 'Plant Waste',
    bio_protein: 'Protein',
    bio_seed_hemp: 'Hemp Seeds',
    bio_seed_wheat: 'Wheat Seeds',
    bio_seed_herb: 'Medicinal Herb Seeds',
    bio_clone_culture: 'Biomass Starter Culture',
    bio_clone: 'Worker Clone',
    bio_stim_mining: 'Mining Booster',
    bio_stim_attack: 'Attack Booster',
    bio_stim_defense: 'Defense Booster',
    bio_stim_flight: 'Flight Booster',
    mod_warp_rescue_1: 'Warp Repair Module',
    mod_decoy_1: 'Decoy Launcher',
    mod_hide_1: 'Cloaking Field',
    upg_cpu_1: 'CPU Upgrade I',
    upg_cpu_2: 'CPU Upgrade II',
    upg_cpu_3: 'CPU Upgrade III',
    upg_cpu_4: 'CPU Upgrade IV',
    upg_powergrid_1: 'Powergrid Upgrade I',
    upg_powergrid_2: 'Powergrid Upgrade II',
    upg_powergrid_3: 'Powergrid Upgrade III',
    upg_powergrid_4: 'Powergrid Upgrade IV',
    upg_cargo_1: 'Cargo Hold Upgrade I',
    upg_cargo_2: 'Cargo Hold Upgrade II',
    upg_cargo_3: 'Cargo Hold Upgrade III',
    upg_cargo_4: 'Cargo Hold Upgrade IV',
    upg_hull_1: 'Protection Upgrade I',
    upg_hull_2: 'Protection Upgrade II',
    upg_hull_3: 'Protection Upgrade III',
    upg_hull_4: 'Protection Upgrade IV',
    hull_press: 'Press Ship',
    hull_rts56: 'Sicrox Tyr',
    hull_sr6: 'Vidar Cohort "Maulwurf"',
    hull_rts42: 'HMV Argonaut',
    mod_cargo_pod_rts42: 'Cargo Pod',
    xmas_gift: 'Christmas Present',
    xmas_star: 'Sparkle Star',
    trade_cargo_data: 'Cargo Data',
    award_alpha_pioneer: 'Alpha Pioneer',
    award_xmas_2026_gift: 'Gift Finder 2026',
    award_xmas_2026_most_gifts: 'Gift Record 2026',
    award_burps_top: 'Burps Top Rank',
    award_battle_luyten_2026: 'Battle of Luyten\'s Star',
    award_battle_luyten_2026_kills_gold: 'Battle of Luyten\'s Star: Kills (Gold)',
    award_battle_luyten_2026_kills_silver: 'Battle of Luyten\'s Star: Kills (Silver)',
    award_battle_luyten_2026_kills_bronze: 'Battle of Luyten\'s Star: Kills (Bronze)',
    award_battle_luyten_2026_damage_dealt_gold: 'Battle of Luyten\'s Star: Damage Dealt (Gold)',
    award_battle_luyten_2026_damage_dealt_silver: 'Battle of Luyten\'s Star: Damage Dealt (Silver)',
    award_battle_luyten_2026_damage_dealt_bronze: 'Battle of Luyten\'s Star: Damage Dealt (Bronze)',
    award_battle_luyten_2026_damage_taken_gold: 'Battle of Luyten\'s Star: Damage Taken (Gold)',
    award_battle_luyten_2026_damage_taken_silver: 'Battle of Luyten\'s Star: Damage Taken (Silver)',
    award_battle_luyten_2026_damage_taken_bronze: 'Battle of Luyten\'s Star: Damage Taken (Bronze)',
    award_battle_luyten_2026_assists_gold: 'Battle of Luyten\'s Star: Assists (Gold)',
    award_battle_luyten_2026_assists_silver: 'Battle of Luyten\'s Star: Assists (Silver)',
    award_battle_luyten_2026_assists_bronze: 'Battle of Luyten\'s Star: Assists (Bronze)',
    award_battle_luyten_2026_front_time_gold: 'Battle of Luyten\'s Star: Front Time (Gold)',
    award_battle_luyten_2026_front_time_silver: 'Battle of Luyten\'s Star: Front Time (Silver)',
    award_battle_luyten_2026_front_time_bronze: 'Battle of Luyten\'s Star: Front Time (Bronze)',
    award_burps_2026_gold: 'Burps List 2026: Richest Pilots (Gold)',
    award_burps_2026_silver: 'Burps List 2026: Richest Pilots (Silver)',
    award_burps_2026_bronze: 'Burps List 2026: Richest Pilots (Bronze)',
    award_xmas_2026_gifts_gold: 'Christmas 2026: Presents (Gold)',
    award_xmas_2026_gifts_silver: 'Christmas 2026: Presents (Silver)',
    award_xmas_2026_gifts_bronze: 'Christmas 2026: Presents (Bronze)'
  };

  function getEnglishItemName(itemId) {
    return EN_ITEM_NAMES[itemId] || '';
  }

  function getBilingualSearchText(itemId, data) {
    const D = getData(data);
    const it = D.items[itemId];
    if (!it) return String(itemId || '').toLowerCase();
    const en = EN_ITEM_NAMES[itemId] || '';
    return `${it.name || ''} ${en} ${it.group || ''} ${it.id || ''}`.toLowerCase();
  }

  const TIER_ZERO_GROUPS = new Set([
    'Rohstoffe/Erze',
    'Rohstoffe/Schrott',
    'Loot/Splitter',
    'Loot/Baupläne',
    'Loot/Bergungsgut',
    'Handelswaren/Alien-Funde',
    'Handelswaren/Fundstücke aus dem Gestein',
    'Kolonie/Erzeugnisse',
    'Kolonie/Saatgut'
  ]);

  function computeRecipeTiers(data) {
    const D = getData(data);
    const itemTiers = {};
    for (const [id, it] of Object.entries(D.items || {})) {
      if (TIER_ZERO_GROUPS.has(it.group)) {
        itemTiers[id] = 0;
      }
    }

    const recipeTiers = {};
    for (let pass = 0; pass < 7; pass++) {
      let changed = false;
      for (const r of D.recipes || []) {
        let maxInTier = 0;
        let resolvedAll = true;
        for (const inId of Object.keys(r.inputs || {})) {
          if (inId === 'credits') continue;
          if (itemTiers[inId] == null) {
            resolvedAll = false;
            maxInTier = Math.max(maxInTier, 1);
          } else {
            maxInTier = Math.max(maxInTier, itemTiers[inId]);
          }
        }
        const recTier = clamp(maxInTier + 1, 1, 5);
        if (recipeTiers[r.id] == null || (resolvedAll && recTier < recipeTiers[r.id])) {
          recipeTiers[r.id] = recTier;
          changed = true;
        }
        for (const outId of Object.keys(r.outputs || {})) {
          if (TIER_ZERO_GROUPS.has(D.items[outId]?.group)) continue;
          if (itemTiers[outId] == null || recTier < itemTiers[outId]) {
            itemTiers[outId] = recTier;
            changed = true;
          }
        }
      }
      if (!changed) break;
    }

    for (const r of D.recipes || []) {
      if (recipeTiers[r.id] == null) recipeTiers[r.id] = 1;
    }
    for (const id of Object.keys(D.items || {})) {
      if (itemTiers[id] == null) itemTiers[id] = 1;
    }
    return { itemTiers, recipeTiers };
  }

  function getDirectOreBenchmarkRecipes(data) {
    const D = getData(data);
    const ores = Object.values(D.items || {}).filter((it) => it && it.group === 'Rohstoffe/Erze');
    return ores.map((ore) => ({
      id: `direct_${ore.id}`,
      name: `Erz direkt verkaufen: ${ore.name}`,
      duration: 0,
      facilities: ['direct_ore'],
      inputs: { [ore.id]: 20 },
      outputs: { [ore.id]: 20 },
      isDirectBenchmark: true,
      tier: 0
    }));
  }

  function computeMiningRequirements(systemId, miningOpts, data) {
    const D = getData(data);
    const sysId = systemId || 'system_1';
    const opts = miningOpts || {};
    const ship = D.ships.find((s) => s.id === opts.shipId) || D.ships[0];
    const maxHigh = (ship && ship.slots && Array.isArray(ship.slots.high)) ? ship.slots.high.length : 2;
    const effLasers = maxHigh > 0 ? clamp(Number(opts.laserCount || 1), 1, maxHigh) : 1;
    const baseLaserM3 = Number(opts.laserTier) === 2 ? 25 : 15;
    const lens = D.items[opts.lensType] || D.items.part_focus_lens;
    const lensYield = lens?.lensYield || 1.0;
    const lensCycles = lens?.lensCycles || 10;
    const upgradeBonus = clamp(Number(opts.miningUpgrades || 0), 0, 4) * 0.10;
    const shipBonus = ship?.miningYieldBonus || 0;

    const yieldM3PerCycle = baseLaserM3 * effLasers * (1 + shipBonus + upgradeBonus) * lensYield;
    const m3PerHour = Math.round(yieldM3PerCycle * 120);
    const secPerM3 = 30 / Math.max(0.1, yieldM3PerCycle);

    const lensPrice = (lens && lens.id)
      ? (simulateMarketBuy(lens.id, 1, sysId, 1.0, null, D).avgUnitPrice || lens.basePrice || 580)
      : 580;
    const lensCrPerCycle = lensPrice / Math.max(1, lensCycles);
    const lensCrPerM3 = lensCrPerCycle / Math.max(0.1, yieldM3PerCycle);

    const miningSec = {};
    const lensCr = {};
    const baseSell = {};
    for (const [id, it] of Object.entries(D.items || {})) {
      baseSell[id] = getReferenceSellUnitPrice(id, sysId, 1.0, null, D);
      if (it.group === 'Rohstoffe/Erze') {
        const vol = it.volume || 1;
        miningSec[id] = vol * secPerM3;
        lensCr[id] = vol * lensCrPerM3;
      } else {
        miningSec[id] = 0;
        lensCr[id] = 0;
      }
    }

    const useRefinery = opts.useRefinery !== false;
    const allowS2 = opts.allowS2 !== false;
    for (let pass = 0; pass < 8; pass++) {
      let changed = false;
      for (const r of D.recipes || []) {
        if (Object.keys(r.outputs || {}).some((o) => o.startsWith('hull_'))) continue;
        if (!allowS2 && (r.id === 'make_deuterium' || (r.inputs && r.inputs.mat_deuterium > 0))) continue;
        const facId = pickDefaultRecipeFacility(r, useRefinery);
        const { outputs } = getRecipeOutputs(r, 1, facId, D);
        const outEntries = Object.entries(outputs);
        if (outEntries.length === 0) continue;

        let totalSec = 0;
        let totalLens = 0;
        for (const [inId, q] of Object.entries(r.inputs || {})) {
          if (inId === 'credits') continue;
          totalSec += q * (miningSec[inId] || 0);
          totalLens += q * (lensCr[inId] || 0);
        }
        if (totalSec <= 0 && totalLens <= 0) continue;

        let totalOutRev = 0;
        let totalOutUnits = 0;
        for (const [outId, outQty] of outEntries) {
          totalOutRev += outQty * (baseSell[outId] || 0);
          totalOutUnits += outQty;
        }
        for (const [outId, outQty] of outEntries) {
          if (D.items[outId]?.group === 'Rohstoffe/Erze') continue;
          const share = totalOutRev > 0
            ? (outQty * (baseSell[outId] || 0)) / totalOutRev
            : (outQty / Math.max(1, totalOutUnits));
          const uSec = (totalSec * share) / Math.max(1, outQty);
          const uLens = (totalLens * share) / Math.max(1, outQty);
          const prevSec = miningSec[outId] || 0;
          if (uSec > 0 && (prevSec === 0 || uSec + 1e-4 < prevSec)) {
            miningSec[outId] = uSec;
            lensCr[outId] = uLens;
            changed = true;
          }
        }
      }
      if (!changed) break;
    }

    return {
      shipId: ship?.id || 'hull_starter_utility',
      shipName: ship?.name || 'Matsushima',
      effLasers,
      laserTier: Number(opts.laserTier) === 2 ? 2 : 1,
      lensName: lens?.name || 'Fokuslinse',
      yieldM3PerCycle: Number(yieldM3PerCycle.toFixed(1)),
      m3PerHour,
      secPerM3: Number(secPerM3.toFixed(3)),
      lensCrPerM3: Number(lensCrPerM3.toFixed(2)),
      miningSec,
      lensCr
    };
  }

  function findBestStackSellAggregate(outputs, sysId, stockRatio, itemStockRatios, resetSec, recoveryPct, noDecayTotal, instantTotal, D) {
    if (instantTotal >= noDecayTotal * 0.995) {
      return {
        revenue: Math.round(instantTotal),
        waitSec: 0,
        cycles: 1,
        recommendedStacks: {}
      };
    }

    let totalRev = 0;
    let maxWaitSec = 0;
    let maxCycles = 1;
    const recommendedStacks = {};

    for (const [outId, totalQty] of Object.entries(outputs)) {
      const qtyTotal = Math.max(1, Math.floor(totalQty || 1));
      const item = D.items[outId];
      if (!item || item.notBought || item.basePrice <= 0) continue;

      const startSt = resolveStockForItem(outId, sysId, stockRatio, itemStockRatios, D);
      const imm = simulateMarketSell(outId, qtyTotal, sysId, null, startSt, D);
      const candSet = new Set([qtyTotal]);
      for (const s of [1, 2, 5, 10, 20, 50]) {
        if (s < qtyTotal) candSet.add(s);
      }
      if (item.marketStep && item.marketStep > 1 && item.marketStep < qtyTotal) {
        candSet.add(item.marketStep);
      }

      let bestPlan = {
        stackSize: qtyTotal,
        totalRevenue: Math.round(imm.totalCredits),
        totalWaitSec: 0,
        cyclesCount: 1
      };
      let bestScore = -Infinity;
      for (const sz of candSet) {
        const plan = simulateStackSellPlan(outId, qtyTotal, sz, sysId, {
          stockRatio,
          itemStockRatios,
          resetSec,
          recoveryPct
        }, D);
        if (sz === qtyTotal) {
          if (bestScore === -Infinity) bestPlan = plan;
          continue;
        }
        if (plan.gainVsImmediatePct < 1.0) continue;
        const score = plan.gainVsImmediate / (plan.totalWaitSec + 30);
        if (score > bestScore) {
          bestScore = score;
          bestPlan = plan;
        }
      }
      totalRev += bestPlan.totalRevenue;
      maxWaitSec = Math.max(maxWaitSec, bestPlan.totalWaitSec);
      maxCycles = Math.max(maxCycles, bestPlan.cyclesCount);
      recommendedStacks[outId] = bestPlan.stackSize;
    }

    return {
      revenue: Math.round(totalRev),
      waitSec: maxWaitSec,
      cycles: maxCycles,
      recommendedStacks
    };
  }

  function evaluateRecipeAdvanced(recipeId, batches, facilityId, systemId, options, data) {
    const D = getData(data);
    const opts = options || {};
    const sysId = systemId || 'system_1';
    const stockRatio = opts.stockRatio != null ? opts.stockRatio : 1.0;
    const itemStockRatios = opts.itemStockRatios || {};
    const valuationMode = opts.valuationMode || 'sell';
    const useRefinery = opts.useRefinery !== false;
    const allowS2 = opts.allowS2 !== false;
    const includeMining = Boolean(opts.includeMining);
    const parallelSell = opts.parallelSell !== false;
    const sellModelOpt = opts.sellModel || null;
    const resetSec = Math.max(5, Number(opts.resetSec != null ? opts.resetSec : 60));
    const recoveryPct = clamp(Number(opts.recoveryPct != null ? opts.recoveryPct : 100), 0, 100);
    const inventory = opts.inventory || null;
    const bCount = Math.max(1, Math.floor(batches || 1));

    const directRecipes = getDirectOreBenchmarkRecipes(D);
    const recipe = D.recipes.find((r) => r.id === recipeId) || directRecipes.find((r) => r.id === recipeId);
    if (!recipe) return null;

    const isDirect = Boolean(recipe.isDirectBenchmark);
    const chosenFac = isDirect ? 'direct_ore' : (facilityId || pickDefaultRecipeFacility(recipe, useRefinery));
    const fac = isDirect
      ? { id: 'direct_ore', name: 'Erz-Direktverkauf', efficiency: 1, durationFactor: 1, fee: 0, lines: 1 }
      : (D.facilities[chosenFac] || D.facilities.factory);

    const { outputs, refineryFee, creditFee } = isDirect
      ? {
          outputs: Object.fromEntries(Object.entries(recipe.outputs || {}).map(([k, v]) => [k, v * bCount])),
          refineryFee: 0,
          creditFee: 0
        }
      : getRecipeOutputs(recipe, bCount, chosenFac, D);

    const selfRes = opts.selfCraftCosts || computeSelfCraftCosts(sysId, {
      stockRatio,
      itemStockRatios,
      rawFree: valuationMode === 'farmed',
      useRefinery,
      allowS2
    }, D);
    const craftMap = selfRes.costs || {};
    const miningReqs = opts.miningReqs || computeMiningRequirements(sysId, {
      useRefinery,
      allowS2
    }, D);
    const tiers = opts.tiers || computeRecipeTiers(D);
    const recipeTier = isDirect ? 0 : (tiers.recipeTiers[recipe.id] || 1);

    const ingredients = [];
    let ingredientsCostTotal = 0;
    let rawInputsSellTotal = 0;
    let inputVolume = 0;
    let miningSecTotal = 0;
    let lensWearTotal = 0;
    let maxCraftableBatches = Infinity;
    let hasItemInputs = false;

    for (const [inId, q] of Object.entries(recipe.inputs || {})) {
      if (inId === 'credits') continue;
      hasItemInputs = true;
      const totalQty = q * bCount;
      const startSt = resolveStockForItem(inId, sysId, stockRatio, itemStockRatios, D);
      const rawSim = simulateMarketSell(inId, totalQty, sysId, null, startSt, D);
      const raw1 = getReferenceSellUnitPrice(inId, sysId, stockRatio, itemStockRatios, D);
      const fallbackRaw = rawSim.totalCredits > 0 ? rawSim.totalCredits : raw1 * totalQty;
      rawInputsSellTotal += fallbackRaw;
      inputVolume += totalQty * (D.items[inId]?.volume || 0);
      miningSecTotal += totalQty * (miningReqs.miningSec[inId] || 0);
      lensWearTotal += totalQty * (miningReqs.lensCr[inId] || 0);

      let unitCost;
      let ingCost;
      if (isDirect) {
        unitCost = 0;
        ingCost = 0;
      } else if (valuationMode === 'buy') {
        const buySim = simulateMarketBuy(inId, totalQty, sysId, null, startSt, D);
        ingCost = buySim.totalCredits > 0 ? buySim.totalCredits : raw1 * totalQty;
        unitCost = totalQty > 0 ? ingCost / totalQty : raw1;
      } else if (valuationMode === 'sell') {
        ingCost = fallbackRaw;
        unitCost = totalQty > 0 ? ingCost / totalQty : raw1;
      } else {
        unitCost = craftMap[inId] != null ? craftMap[inId] : raw1;
        ingCost = unitCost * totalQty;
      }
      ingredientsCostTotal += ingCost;

      const inStock = inventory && inventory[inId] > 0 ? Math.floor(inventory[inId]) : 0;
      const maxForItem = q > 0 ? Math.floor(inStock / q) : 0;
      if (maxForItem < maxCraftableBatches) maxCraftableBatches = maxForItem;

      ingredients.push({
        id: inId,
        name: D.items[inId]?.name || inId,
        qtyPerBatch: q,
        totalQty,
        unitCost: Number(unitCost.toFixed(2)),
        totalCost: Math.round(ingCost),
        rawSellValue: Math.round(fallbackRaw),
        inStock,
        maxBatchesFromStock: maxForItem
      });
    }
    if (!hasItemInputs) maxCraftableBatches = 0;

    let noDecaySellValue = 0;
    let instantSellValue = 0;
    let outputVolume = 0;
    const rawOutList = [];
    for (const [outId, totalQty] of Object.entries(outputs)) {
      const startSt = resolveStockForItem(outId, sysId, stockRatio, itemStockRatios, D);
      const sellSim = simulateMarketSell(outId, totalQty, sysId, null, startSt, D);
      const sellTotal = sellSim.totalCredits;
      const noDecayItem = (sellSim.startUnitPrice || 0) * totalQty;
      noDecaySellValue += noDecayItem;
      instantSellValue += sellTotal;
      outputVolume += totalQty * (D.items[outId]?.volume || 0);
      rawOutList.push({
        id: outId,
        name: D.items[outId]?.name || outId,
        qtyPerBatch: Math.round(totalQty / bCount),
        totalQty,
        unitSellPrice: Math.round(sellSim.avgUnitPrice),
        totalSellValue: Math.round(sellTotal)
      });
    }

    const baseFees = refineryFee + creditFee;
    const addLensToCost = (includeMining || isDirect) && (isDirect || valuationMode === 'farmed');
    const lensWearCost = addLensToCost ? Math.round(lensWearTotal) : 0;
    const totalFees = baseFees;
    const totalCostExact = ingredientsCostTotal + baseFees + lensWearCost;

    const singleSec = Math.round(recipe.duration * (fac.durationFactor || 1) * bCount);
    const lines = fac.lines || 1;
    const parallelBatches = Math.ceil(bCount / lines);
    const parallelSec = Math.round(recipe.duration * (fac.durationFactor || 1) * parallelBatches);

    const resetAgg = findBestStackSellAggregate(
      outputs,
      sysId,
      stockRatio,
      itemStockRatios,
      resetSec,
      recoveryPct,
      noDecaySellValue,
      instantSellValue,
      D
    );

    const miningSecAdded = (includeMining || isDirect) ? Math.round(miningSecTotal) : 0;
    const buildStrategy = (key, rev, waitSec, cycles) => {
      const prodWait = isDirect
        ? waitSec
        : (parallelSell ? Math.max(parallelSec, waitSec) : (parallelSec + waitSec));
      const effSec = Math.max(1, miningSecAdded + prodWait);
      const gain = rev - totalCostExact;
      const margin = totalCostExact > 0 ? (gain / totalCostExact) * 100 : (gain > 0 ? 100 : 0);
      return {
        key,
        revenue: Math.round(rev),
        totalCost: Math.round(totalCostExact),
        netGain: Math.round(gain),
        marginPct: Number(margin.toFixed(1)),
        prodSec: parallelSec,
        miningSec: miningSecAdded,
        resetWaitSec: waitSec,
        cycles,
        totalSec: effSec,
        crPerHour: effSec > 0 ? Math.round((gain / effSec) * 3600) : 0
      };
    };

    const strategies = {
      base: buildStrategy('base', noDecaySellValue, 0, 1),
      instant: buildStrategy('instant', instantSellValue, 0, 1),
      reset: buildStrategy('reset', resetAgg.revenue, resetAgg.waitSec, resetAgg.cycles)
    };

    let chosenStrategy = 'instant';
    if (sellModelOpt === 'base') {
      chosenStrategy = 'base';
    } else if (sellModelOpt === 'reset') {
      chosenStrategy = 'reset';
    } else if (sellModelOpt === 'best') {
      chosenStrategy = (strategies.reset.revenue > strategies.instant.revenue * 1.01 &&
        strategies.reset.crPerHour >= strategies.instant.crPerHour)
        ? 'reset'
        : 'instant';
    }

    const activeStrat = strategies[chosenStrategy];
    const outputSellValue = sellModelOpt ? activeStrat.revenue : instantSellValue;
    const totalCost = sellModelOpt ? activeStrat.totalCost : (ingredientsCostTotal + baseFees);
    const totalOutUnits = rawOutList.reduce((acc, o) => acc + o.totalQty, 0);
    const outputList = rawOutList.map((o) => {
      const share = instantSellValue > 0 ? o.totalSellValue / instantSellValue : (o.totalQty / Math.max(1, totalOutUnits));
      const unitCraft = o.totalQty > 0 ? (totalCost * share) / o.totalQty : 0;
      return {
        ...o,
        selfCraftUnitCost: Number(unitCraft.toFixed(2))
      };
    });

    const netGain = outputSellValue - totalCost;
    const gainVsRawSell = isDirect ? Math.round(-lensWearCost) : (outputSellValue - baseFees - rawInputsSellTotal);
    const marginPct = totalCost > 0 ? (netGain / totalCost) * 100 : (netGain > 0 ? 100 : 0);
    const effectiveSec = sellModelOpt || isDirect ? activeStrat.totalSec : parallelSec;
    const saturationLossCr = Math.max(0, Math.round(noDecaySellValue - instantSellValue));
    const crPerM3 = outputVolume > 0 ? Math.round(netGain / outputVolume) : null;

    let lockedReason = null;
    if (!allowS2 && (recipe.id === 'make_deuterium' || recipe.id === 'direct_ore_comet_ice' || (recipe.inputs && recipe.inputs.mat_deuterium > 0))) {
      lockedReason = '40 Eridani B gesperrt';
    } else if (Object.keys(recipe.outputs || {}).some((k) => k === 'hull_luxus')) {
      lockedReason = 'Procyon (Werft)';
    }

    return {
      recipeId: recipe.id,
      name: recipe.name,
      tier: recipeTier,
      isDirectBenchmark: isDirect,
      facilityId: chosenFac,
      facilityName: fac.name,
      batches: bCount,
      inputs: recipe.inputs,
      outputs,
      ingredients,
      outputList,
      inputVolume: Number(inputVolume.toFixed(2)),
      outputVolume: Number(outputVolume.toFixed(2)),
      inputSellValue: Math.round(rawInputsSellTotal),
      ingredientsCostTotal: Math.round(ingredientsCostTotal),
      noDecaySellValue: Math.round(noDecaySellValue),
      outputSellValue: Math.round(outputSellValue),
      saturationLossCr,
      refineryFee,
      creditFee,
      totalFees: baseFees,
      lensWearCr: Math.round(lensWearTotal),
      miningSec: Math.round(miningSecTotal),
      miningSecApplied: miningSecAdded,
      resetWaitSec: activeStrat.resetWaitSec,
      resetCycles: activeStrat.cycles,
      totalEffectiveSec: effectiveSec,
      totalCost: Math.round(totalCost),
      netGain: Math.round(netGain),
      netGainPerBatch: Math.round(netGain / bCount),
      gainVsRawSell: Math.round(gainVsRawSell),
      marginPct: Number(marginPct.toFixed(1)),
      crPerM3,
      chosenStrategy,
      strategies,
      durationSingleSec: singleSec,
      durationParallelSec: parallelSec,
      crPerMin: effectiveSec > 0 ? Math.round((netGain / effectiveSec) * 60) : 0,
      crPerHour: effectiveSec > 0 ? Math.round((netGain / effectiveSec) * 3600) : 0,
      maxCraftableBatches: Number.isFinite(maxCraftableBatches) ? maxCraftableBatches : 0,
      lockedReason
    };
  }

  function getOreRefiningComparison(systemId, options, data) {
    const D = getData(data);
    const opts = options || {};
    const sysId = systemId || 'system_1';
    const stockRatio = opts.stockRatio != null ? opts.stockRatio : 1.0;
    const itemStockRatios = opts.itemStockRatios || {};
    const recipeIds = [
      'smelt_silicate',
      'smelt_iron_nickel',
      'smelt_carbon',
      'melt_comet_ice',
      'extract_helium3',
      'smelt_scrap_raw',
      'smelt_scrap_large',
      'sort_alien_shards',
      'melt_alien_metal'
    ];

    const rows = [];
    for (const rid of recipeIds) {
      const r = D.recipes.find((rec) => rec.id === rid);
      if (!r) continue;
      const inEntry = Object.entries(r.inputs || {}).find(([k]) => k !== 'credits');
      if (!inEntry) continue;
      const [inputId, inputQty] = inEntry;
      const inputName = D.items[inputId]?.name || inputId;
      const startSt = resolveStockForItem(inputId, sysId, stockRatio, itemStockRatios, D);
      const rawSellBatch = Math.round(simulateMarketSell(inputId, inputQty, sysId, null, startSt, D).totalCredits);

      const evalPath = (facId) => {
        if (!r.facilities.includes(facId)) return null;
        const ev = evaluateRecipeAdvanced(rid, 1, facId, sysId, {
          stockRatio,
          itemStockRatios,
          valuationMode: 'sell'
        }, D);
        if (!ev) return null;
        return {
          facilityId: facId,
          facilityName: ev.facilityName,
          revenue: ev.outputSellValue,
          fee: ev.totalFees,
          netGain: ev.netGain,
          gainPerUnit: Number((ev.netGain / Math.max(1, inputQty)).toFixed(1)),
          crPerHour: ev.crPerHour,
          durationSec: ev.durationParallelSec,
          outputsText: ev.outputList.map((o) => `${o.totalQty}× ${o.name}`).join(', ')
        };
      };

      const primaryFac = !r.facilities.includes('refinery') && r.facilities.includes('factory') ? 'factory' : 'refinery';
      const refPath = evalPath(primaryFac);
      const shipPath = evalPath('ship_smelter');

      const refGain = refPath ? refPath.netGain : -Infinity;
      const shipGain = shipPath ? shipPath.netGain : -Infinity;
      const bestGain = Math.max(refGain, shipGain);

      let recommendation = 'sell_raw';
      if (bestGain > 0) {
        if (shipPath && shipGain >= refGain) recommendation = 'ship_smelter';
        else recommendation = primaryFac === 'factory' ? 'factory' : 'refinery';
      }

      const basisGain = bestGain > -Infinity ? bestGain : 0;
      rows.push({
        recipeId: rid,
        recipeName: r.name,
        inputId,
        inputName,
        inputQty,
        rawSellBatch,
        refPath,
        shipPath,
        recommendation,
        bestGainPerUnit: Number((basisGain / Math.max(1, inputQty)).toFixed(1)),
        bestCrPerHour: Math.max(refPath ? refPath.crPerHour : 0, shipPath ? shipPath.crPerHour : 0)
      });
    }

    rows.sort((a, b) => b.bestGainPerUnit - a.bestGainPerUnit || b.bestCrPerHour - a.bestCrPerHour);
    return rows;
  }

  function simulateStackSellPlan(itemId, totalQty, stackSize, systemId, options, data) {
    const D = getData(data);
    const opts = options || {};
    const sysId = systemId || 'system_1';
    const qtyTotal = Math.max(1, Math.floor(totalQty || 1));
    const effStack = clamp(Math.floor(stackSize || qtyTotal), 1, qtyTotal);
    const resetSec = Math.max(5, Number(opts.resetSec != null ? opts.resetSec : 30));
    const recoveryPct = clamp(Number(opts.recoveryPct != null ? opts.recoveryPct : 100), 0, 100);
    const recoveryRate = recoveryPct / 100;
    const stockRatio = opts.stockRatio != null ? opts.stockRatio : 1.0;
    const itemStockRatios = opts.itemStockRatios || {};
    const startStock = resolveStockForItem(itemId, sysId, stockRatio, itemStockRatios, D);

    const cycles = [];
    let remaining = qtyTotal;
    let curStock = startStock;
    let totalRevenue = 0;
    let cycleIdx = 0;

    while (remaining > 0) {
      cycleIdx++;
      const q = Math.min(effStack, remaining);
      const timeSec = (cycleIdx - 1) * resetSec;
      const sim = simulateMarketSell(itemId, q, sysId, null, curStock, D);
      cycles.push({
        cycle: cycleIdx,
        timeSec,
        qty: q,
        startPrice: Math.round(sim.startUnitPrice),
        endPrice: Math.round(sim.endUnitPrice),
        avgPrice: Math.round(sim.avgUnitPrice),
        revenue: Math.round(sim.totalCredits),
        stockBefore: curStock,
        stockAfter: sim.endStock
      });
      totalRevenue += sim.totalCredits;
      remaining -= q;
      curStock = Math.round(sim.endStock - (sim.endStock - startStock) * recoveryRate);
    }

    const immediate = simulateMarketSell(itemId, qtyTotal, sysId, null, startStock, D);
    const totalWaitSec = Math.max(0, cycles.length - 1) * resetSec;
    const totalRevRounded = Math.round(totalRevenue);
    const immRevRounded = Math.round(immediate.totalCredits);
    const gainVsImmediate = totalRevRounded - immRevRounded;
    const gainVsImmediatePct = immRevRounded > 0
      ? Number(((gainVsImmediate / immRevRounded) * 100).toFixed(1))
      : 0;
    const effectiveSec = totalWaitSec > 0 ? totalWaitSec : 10;
    const unitCost = opts.unitCost != null ? Number(opts.unitCost) : null;
    const netProfit = unitCost != null ? Math.round(totalRevenue - unitCost * qtyTotal) : null;

    return {
      itemId,
      systemId: sysId,
      totalQty: qtyTotal,
      stackSize: effStack,
      resetSec,
      recoveryPct,
      startStock,
      cyclesCount: cycles.length,
      totalWaitSec,
      avgUnitPrice: Number((totalRevenue / qtyTotal).toFixed(1)),
      totalRevenue: totalRevRounded,
      immediateRevenue: immRevRounded,
      immediateAvgPrice: Number(immediate.avgUnitPrice.toFixed(1)),
      gainVsImmediate,
      gainVsImmediatePct,
      netProfit,
      gainCrPerHour: Math.round((gainVsImmediate / effectiveSec) * 3600),
      profitCrPerHour: netProfit != null
        ? Math.round((netProfit / effectiveSec) * 3600)
        : Math.round((totalRevenue / effectiveSec) * 3600),
      cycles
    };
  }

  function getStackOptimizerComparison(itemId, totalQty, systemId, options, data) {
    const D = getData(data);
    const opts = options || {};
    const sysId = systemId || 'system_1';
    const qtyTotal = Math.max(1, Math.floor(totalQty || 1));

    const candidateSet = new Set([qtyTotal]);
    for (const s of [1, 5, 10, 20, 30, 50, 100]) {
      if (s < qtyTotal) candidateSet.add(s);
    }
    if (opts.stackSize != null) {
      candidateSet.add(clamp(Math.floor(opts.stackSize), 1, qtyTotal));
    }

    const sizes = Array.from(candidateSet).sort((a, b) => a - b);
    const plans = sizes.map((sz) => simulateStackSellPlan(itemId, qtyTotal, sz, sysId, opts, D));

    let bestScore = -Infinity;
    let recommendedStackSize = qtyTotal;
    for (const p of plans) {
      if (p.stackSize === qtyTotal || p.gainVsImmediatePct < 1.0) continue;
      // Weight gain against realistic per-reset wait (+30s base effort per sell trip)
      const score = p.gainVsImmediate / (p.totalWaitSec + 30);
      if (score > bestScore) {
        bestScore = score;
        recommendedStackSize = p.stackSize;
      }
    }

    return {
      itemId,
      systemId: sysId,
      totalQty: qtyTotal,
      recommendedStackSize,
      plans
    };
  }

  function getMarketPriceCurve(itemId, systemId, options, data) {
    const D = getData(data);
    const opts = options || {};
    const sysId = systemId || 'system_1';
    const item = D.items[itemId];
    const ratios = [0, 0.15, 0.3, 0.5, 0.75, 1.0, 1.25, 1.5, 2.0, 2.5, 3.0];

    if (!item || item.basePrice <= 0) {
      return {
        itemId,
        systemId: sysId,
        points: ratios.map((r) => ({ ratio: r, stock: 0, sellPrice: 0, buyPrice: 0 })),
        baseSellPrice: 0,
        baseBuyPrice: 0,
        currentRatio: 1,
        currentSellPrice: 0,
        currentBuyPrice: 0,
        targetStock: 0,
        maxStock: 0,
        minSellPrice: 0,
        maxBuyPrice: 0,
        deltaPctVsBase: 0
      };
    }

    const effTarget = getEffectiveTargetStock(item, sysId, D);
    const maxStock = getEffectiveMaxStock(item, sysId, D);
    const soldHere = isItemSoldAtSystem(itemId, sysId, D);

    const points = ratios.map((ratio) => {
      const st = getStartStock(itemId, sysId, ratio, null, D);
      const sellP = item.notBought ? 0 : Math.round(simulateMarketSell(itemId, 1, sysId, null, st, D).avgUnitPrice);
      const buyP = soldHere ? Math.round(simulateMarketBuy(itemId, 1, sysId, null, st, D).avgUnitPrice) : 0;
      return { ratio, stock: st, sellPrice: sellP, buyPrice: buyP };
    });

    const basePt = points.find((p) => p.ratio === 1.0) || points[5];
    const currentRatio = resolveRatioForItem(itemId, opts.stockRatio, opts.itemStockRatios);
    const curStock = getStartStock(itemId, sysId, currentRatio, null, D);
    const currentSellPrice = item.notBought ? 0 : Math.round(simulateMarketSell(itemId, 1, sysId, null, curStock, D).avgUnitPrice);
    const currentBuyPrice = soldHere ? Math.round(simulateMarketBuy(itemId, 1, sysId, null, curStock, D).avgUnitPrice) : 0;
    const deltaPctVsBase = basePt.sellPrice > 0
      ? Number((((currentSellPrice - basePt.sellPrice) / basePt.sellPrice) * 100).toFixed(1))
      : 0;
    const range = getItemPriceRange(itemId, sysId, D);

    return {
      itemId,
      systemId: sysId,
      points,
      baseSellPrice: basePt.sellPrice,
      baseBuyPrice: basePt.buyPrice,
      currentRatio,
      currentSellPrice,
      currentBuyPrice,
      targetStock: effTarget,
      maxStock,
      minSellPrice: range.minSellPrice,
      maxBuyPrice: range.maxBuyPrice,
      deltaPctVsBase
    };
  }

  function getMarketResetMovers(systemId, options, data) {
    const D = getData(data);
    const opts = options || {};
    const sysId = systemId || 'system_1';
    const itemStockRatios = opts.itemStockRatios || {};
    const spreadSell = 1 - D.marketConfig.spread / 2;

    const risers = [];
    const seenRiserIds = new Set();

    // User-flagged scarce items first
    for (const [id, rVal] of Object.entries(itemStockRatios)) {
      const ratio = Number(rVal);
      const item = D.items[id];
      if (!item || item.notBought || item.basePrice <= 0 || ratio >= 0.85) continue;
      const baseSell = Math.round(simulateMarketSell(id, 1, sysId, 1.0, null, D).avgUnitPrice);
      const curSell = Math.round(simulateMarketSell(id, 1, sysId, ratio, null, D).avgUnitPrice);
      const deltaPct = baseSell > 0 ? Math.round(((curSell - baseSell) / baseSell) * 100) : 0;
      if (deltaPct > 0) {
        seenRiserIds.add(id);
        risers.push({
          itemId: id,
          name: item.name,
          reason: `Marktlage-Flag (${Math.round(ratio * 100)}% Lager)`,
          normalPrice: baseSell,
          bonusPrice: curSell,
          deltaPct,
          consumptionPerDay: 0,
          source: 'flag'
        });
      }
    }

    // Weekly bonus demand items for active system
    const weeklyList = (D.weeklyDemand && D.weeklyDemand[sysId]) || [];
    for (const wd of weeklyList) {
      if (seenRiserIds.has(wd.item)) continue;
      const item = D.items[wd.item];
      if (!item || item.basePrice <= 0) continue;
      const normalSell = Math.round(getSystemBasePrice(item, sysId, D) * spreadSell);
      const bonusSell = Math.round(item.basePrice * (1 + (wd.markup || 0)) * spreadSell);
      const deltaPct = normalSell > 0 ? Math.round(((bonusSell - normalSell) / normalSell) * 100) : Math.round((wd.markup || 0) * 100);
      if (deltaPct <= 0) continue;
      risers.push({
        itemId: wd.item,
        name: item.name,
        reason: `Wöchentl. Nachfrage-Pool (+${deltaPct}%)`,
        normalPrice: normalSell,
        bonusPrice: bonusSell,
        deltaPct,
        consumptionPerDay: wd.consumptionPerDay || 0,
        source: 'weekly'
      });
    }

    risers.sort((a, b) => (b.source === 'flag' ? 1 : 0) - (a.source === 'flag' ? 1 : 0) || b.deltaPct - a.deltaPct);

    const fallers = [];
    for (const [id, item] of Object.entries(D.items)) {
      if (!item || id === 'credits' || item.notBought || item.fixedPrice || item.basePrice <= 0) continue;
      if (item.group && item.group.startsWith('Schiffe')) continue;
      const p100 = Math.round(simulateMarketSell(id, 1, sysId, 1.0, null, D).avgUnitPrice);
      if (p100 <= 0) continue;

      const userRatio = itemStockRatios[id] != null ? Number(itemStockRatios[id]) : null;
      let comparePrice;
      let reason;
      if (userRatio != null && userRatio > 1.2) {
        comparePrice = Math.round(simulateMarketSell(id, 1, sysId, userRatio, null, D).avgUnitPrice);
        reason = `Flag: ${Math.round(userRatio * 100)}% Überangebot`;
      } else {
        const bulk = simulateMarketSell(id, 50, sysId, 1.0, null, D);
        comparePrice = Math.round(bulk.endUnitPrice);
        reason = `50er-Dump (Ziel ${getEffectiveTargetStock(item, sysId, D)})`;
      }

      const dropPct = Math.round(((comparePrice - p100) / p100) * 100);
      if (dropPct < -5) {
        fallers.push({
          itemId: id,
          name: item.name,
          reason,
          normalPrice: p100,
          dumpPrice: comparePrice,
          deltaPct: dropPct,
          targetStock: getEffectiveTargetStock(item, sysId, D)
        });
      }
    }

    fallers.sort((a, b) => a.deltaPct - b.deltaPct || b.normalPrice - a.normalPrice);

    return {
      systemId: sysId,
      risers: risers.slice(0, 8),
      fallers: fallers.slice(0, 8)
    };
  }

  // ---------- 8. Logistics, Cargo Mass, Expander Speed Penalty & Containers ----------

  const CONTAINER_SPECS = [
    { id: 'cont_cargo_small', name: 'Frachtcontainer S', kind: 'Fracht', capacityM3: 2000 },
    { id: 'cont_cargo_medium', name: 'Frachtcontainer M', kind: 'Fracht', capacityM3: 8000 },
    { id: 'cont_cargo_large', name: 'Frachtcontainer L', kind: 'Fracht', capacityM3: 25000 },
    { id: 'cont_secure_small', name: 'Sicherheitscontainer S', kind: 'Sicherheits', capacityM3: 1500 },
    { id: 'cont_secure_medium', name: 'Sicherheitscontainer M', kind: 'Sicherheits', capacityM3: 6000 },
    { id: 'cont_secure_large', name: 'Sicherheitscontainer L', kind: 'Sicherheits', capacityM3: 18000 }
  ];

  const LOGISTICS_EXPANDER_PRESETS = {
    none: { label: 'Keine Erweiterung (Basis)', modId: null, count: 0 },
    fe1_1: { label: '1× Frachtraumerweiterung I (+33 %, -5 % Tempo)', modId: 'mod_cargo_expander_1', count: 1 },
    fe2_1: { label: '1× Frachtraumerweiterung II (+50 %, -10 % Tempo)', modId: 'mod_cargo_expander_2', count: 1 },
    fe2_2: { label: '2× Frachtraumerweiterung II (+100 % Fracht)', modId: 'mod_cargo_expander_2', count: 2 },
    fe2_3: { label: '3× Frachtraumerweiterung II (+150 % Fracht)', modId: 'mod_cargo_expander_2', count: 3 },
    fe2_4: { label: '4× Frachtraumerweiterung II (+200 % Fracht)', modId: 'mod_cargo_expander_2', count: 4 }
  };

  function summarizeInventoryLogistics(inventory, options, data) {
    const D = getData(data);
    const opts = options || {};
    const sysId = opts.systemId || 'system_1';
    const stockRatio = opts.stockRatio != null ? opts.stockRatio : 1.0;
    const itemStockRatios = opts.itemStockRatios || {};
    const effectiveCargoM3 = Math.max(10, Number(opts.effectiveCargoM3 || 160));

    let distinctItems = 0;
    let totalUnits = 0;
    let totalVolumeM3 = 0;
    let totalMassKg = 0;
    let zeroVolItems = 0;
    let rawSellCredits = 0;
    const rows = [];

    for (const [id, rawQty] of Object.entries(inventory || {})) {
      const qty = Math.floor(Number(rawQty) || 0);
      if (qty <= 0) continue;
      const it = D.items[id];
      if (!it) continue;
      distinctItems++;
      totalUnits += qty;
      const unitVol = Number(it.volume || 0);
      const unitMass = Number(it.mass || 0);
      if (unitVol <= 0) zeroVolItems++;
      const rowVol = unitVol * qty;
      const rowMass = unitMass * qty;
      totalVolumeM3 += rowVol;
      totalMassKg += rowMass;

      const startSt = resolveStockForItem(id, sysId, stockRatio, itemStockRatios, D);
      const sellVal = it.notBought || it.basePrice <= 0
        ? 0
        : simulateMarketSell(id, qty, sysId, null, startSt, D).totalCredits;
      rawSellCredits += sellVal;

      rows.push({
        itemId: id,
        name: it.name,
        qty,
        volumeM3: Number(rowVol.toFixed(2)),
        massKg: Math.round(rowMass),
        sellCredits: Math.round(sellVal)
      });
    }

    const volRounded = Number(totalVolumeM3.toFixed(2));
    const utilizationPct = effectiveCargoM3 > 0 ? Number(((volRounded / effectiveCargoM3) * 100).toFixed(1)) : 0;
    const tripsNeeded = volRounded > 0 ? Math.ceil(volRounded / effectiveCargoM3) : 0;

    return {
      distinctItems,
      totalUnits,
      totalVolumeM3: volRounded,
      totalMassKg: Math.round(totalMassKg),
      totalMassTons: Number((totalMassKg / 1000).toFixed(2)),
      zeroVolItems,
      rawSellCredits: Math.round(rawSellCredits),
      effectiveCargoM3,
      utilizationPct,
      tripsNeeded,
      rows
    };
  }

  function calculateLogisticsPlan(options, data) {
    const D = getData(data);
    const opts = options || {};
    const sourceMode = opts.sourceMode === 'inventory' ? 'inventory' : 'single';
    const fromSystemId = opts.fromSystemId || 'system_1';
    const toSystemId = opts.toSystemId || fromSystemId;
    const ship = D.ships.find((s) => s.id === opts.shipId) || D.ships[0];
    const presetKey = opts.expanderPreset && LOGISTICS_EXPANDER_PRESETS[opts.expanderPreset] ? opts.expanderPreset : 'none';
    const preset = LOGISTICS_EXPANDER_PRESETS[presetKey];

    const maxLowSlots = (ship.slots && Array.isArray(ship.slots.low)) ? ship.slots.low.length : 2;
    const appliedExpanderCount = preset.modId ? Math.min(preset.count, maxLowSlots) : 0;
    const expanderCapped = Boolean(preset.modId && preset.count > maxLowSlots);
    const expMod = preset.modId ? D.modules[preset.modId] : null;
    const cargoBonusEach = expMod?.attributes?.cargo_capacity_bonus || 0;
    const speedPenaltyEach = expMod?.attributes?.max_velocity_bonus || 0;

    const cargoBonusTotal = Number((cargoBonusEach * appliedExpanderCount).toFixed(4));
    const computedCargoM3 = Math.round((ship.cargoCapacity || 121) * (1 + cargoBonusTotal));
    const customOverride = Number(opts.customCargoM3 || 0);
    const effectiveCargoM3 = customOverride >= 10
      ? Math.round(customOverride)
      : Math.max(10, computedCargoM3 - Math.max(0, Number(opts.cargoReserve || 0)));

    const speedModList = appliedExpanderCount > 0 ? Array(appliedExpanderCount).fill(speedPenaltyEach) : [];
    const speedFactor = Math.max(0.4, 1 + stackPercentBonuses(speedModList));
    const speedDeltaPct = Math.round((speedFactor - 1) * 100);

    const jumpsOneWay = getJumpDistance(fromSystemId, toSystemId, D);
    const warpDistAu = clamp(Number(opts.warpDistAu != null ? opts.warpDistAu : 2.5), 0.2, 25);
    const baseHandlingSec = clamp(Number(opts.handlingSec != null ? opts.handlingSec : 60), 0, 1200);
    const effectiveHandlingSec = Math.round(baseHandlingSec / speedFactor);

    const warpSummary = calculateWarpAndJump({
      shipId: ship.id,
      systemId: fromSystemId,
      roundTrip: true,
      distAu: warpDistAu,
      jumps: jumpsOneWay * 2,
      stockRatio: opts.stockRatio
    }, D);
    const drivePref = opts.driveId || 'auto';
    let chosenDrive = null;
    if (drivePref !== 'auto') {
      chosenDrive = warpSummary.drives.find((d) => d.id === drivePref);
    }
    if (!chosenDrive) {
      if (jumpsOneWay > 0) {
        chosenDrive = warpSummary.drives.find((d) => d.id === 'mod_jump_drive_1') || warpSummary.drives[0];
      } else {
        chosenDrive = warpSummary.drives.find((d) => d.id === 'mod_drive_2' && d.fitsShip)
          || warpSummary.drives.find((d) => d.id === 'mod_drive_1');
      }
    }

    const warpRoundTripSec = (chosenDrive ? chosenDrive.warpTimeOneWaySec : 12) * 2;
    const jumpGateSec = jumpsOneWay > 0 ? jumpsOneWay * 2 * 18 : 0;
    const roundTripSec = warpRoundTripSec + jumpGateSec + effectiveHandlingSec;
    const roundTripCostCr = chosenDrive ? chosenDrive.totalTripCostCr : 0;
    const jumpWarning = jumpsOneWay > 0 && chosenDrive && !chosenDrive.fitsShip ? chosenDrive.fitNote : null;

    let item = null;
    let totalUnits = 0;
    let totalVolumeM3 = 0;
    let totalMassKg = 0;
    let destSellGrossCr = 0;
    let sourceBuyCostCr = 0;

    if (sourceMode === 'inventory') {
      const invSum = summarizeInventoryLogistics(opts.inventory || {}, {
        systemId: toSystemId,
        stockRatio: opts.stockRatio,
        itemStockRatios: opts.itemStockRatios,
        effectiveCargoM3
      }, D);
      totalUnits = invSum.totalUnits;
      totalVolumeM3 = invSum.totalVolumeM3;
      totalMassKg = invSum.totalMassKg;
      destSellGrossCr = invSum.rawSellCredits;
    } else {
      const itemId = opts.itemId || 'ore_silicate';
      item = D.items[itemId] || D.items.ore_silicate;
      totalUnits = Math.max(1, Math.floor(Number(opts.qty || 100)));
      totalVolumeM3 = Number(((item.volume || 0) * totalUnits).toFixed(2));
      totalMassKg = Math.round((item.mass || 0) * totalUnits);

      const stDest = resolveStockForItem(item.id, toSystemId, opts.stockRatio, opts.itemStockRatios, D);
      destSellGrossCr = item.notBought || item.basePrice <= 0
        ? 0
        : Math.round(simulateMarketSell(item.id, totalUnits, toSystemId, null, stDest, D).totalCredits);

      const stSrc = resolveStockForItem(item.id, fromSystemId, opts.stockRatio, opts.itemStockRatios, D);
      sourceBuyCostCr = isItemSoldAtSystem(item.id, fromSystemId, D)
        ? Math.round(simulateMarketBuy(item.id, totalUnits, fromSystemId, null, stSrc, D).totalCredits)
        : 0;
    }

    const tripsNeeded = totalVolumeM3 > 0 ? Math.ceil(totalVolumeM3 / effectiveCargoM3) : (totalUnits > 0 ? 1 : 0);
    const totalTransportSec = tripsNeeded * roundTripSec;
    const totalTransportCostCr = tripsNeeded * roundTripCostCr;
    const costPerM3 = totalVolumeM3 > 0 ? Number((totalTransportCostCr / totalVolumeM3).toFixed(1)) : 0;
    const costPerUnit = totalUnits > 0 ? Number((totalTransportCostCr / totalUnits).toFixed(1)) : 0;

    let miningSec = 0;
    let lensWearCr = 0;
    if (opts.includeMining) {
      const mReqs = opts.miningReqs || computeMiningRequirements(fromSystemId, {
        shipId: opts.miningShipId || ship.id,
        laserCount: opts.laserCount || 1,
        laserTier: opts.laserTier || 1,
        lensType: opts.lensType || 'part_focus_lens',
        useRefinery: opts.useRefinery !== false,
        allowS2: opts.allowS2 !== false
      }, D);
      if (sourceMode === 'inventory') {
        for (const [id, q] of Object.entries(opts.inventory || {})) {
          const cnt = Math.floor(Number(q) || 0);
          if (cnt <= 0) continue;
          miningSec += cnt * (mReqs.miningSec[id] || 0);
          lensWearCr += cnt * (mReqs.lensCr[id] || 0);
        }
      } else if (item) {
        miningSec = Math.round(totalUnits * (mReqs.miningSec[item.id] || 0));
        lensWearCr = Math.round(totalUnits * (mReqs.lensCr[item.id] || 0));
      }
    }

    const destNetAfterTransportCr = Math.round(destSellGrossCr - totalTransportCostCr - lensWearCr);
    const endToEndSec = totalTransportSec + Math.round(miningSec);
    const transportCrPerHour = totalTransportSec > 0 ? Math.round((destNetAfterTransportCr / totalTransportSec) * 3600) : 0;
    const endToEndCrPerHour = endToEndSec > 0 ? Math.round((destNetAfterTransportCr / endToEndSec) * 3600) : 0;

    const craftMap = opts.selfCraftCosts || computeSelfCraftCosts(fromSystemId, {
      stockRatio: opts.stockRatio,
      itemStockRatios: opts.itemStockRatios,
      rawFree: false
    }, D).costs;

    const containers = CONTAINER_SPECS.map((c) => {
      const unitsFit = totalVolumeM3 > 0 ? Math.ceil(totalVolumeM3 / c.capacityM3) : 1;
      const fillPct = totalVolumeM3 > 0
        ? Math.min(100, Number(((totalVolumeM3 / (unitsFit * c.capacityM3)) * 100).toFixed(1)))
        : 0;
      const buyEach = isItemSoldAtSystem(c.id, fromSystemId, D)
        ? Math.round(simulateMarketBuy(c.id, 1, fromSystemId, opts.stockRatio, null, D).avgUnitPrice)
        : 0;
      const craftEach = Math.round(craftMap[c.id] || D.items[c.id]?.basePrice || 0);
      const tripsPerFullContainer = Math.ceil(c.capacityM3 / effectiveCargoM3);
      return {
        ...c,
        containersNeeded: unitsFit,
        fillPct,
        buyEach,
        craftEach,
        tripsPerFullContainer
      };
    });

    return {
      sourceMode,
      itemId: item?.id || null,
      itemName: item?.name || 'Optimierer-Bestand',
      shipId: ship.id,
      shipName: ship.name,
      shipBaseCargoM3: ship.cargoCapacity,
      appliedExpanderCount,
      expanderCapped,
      expanderLabel: preset.label,
      effectiveCargoM3,
      speedFactor: Number(speedFactor.toFixed(3)),
      speedDeltaPct,
      fromSystemId,
      toSystemId,
      fromSystemName: D.systems[fromSystemId]?.name || fromSystemId,
      toSystemName: D.systems[toSystemId]?.name || toSystemId,
      jumpsOneWay,
      driveName: chosenDrive?.name || 'Antrieb I',
      jumpWarning,
      roundTripSec,
      roundTripCostCr,
      totalUnits,
      totalVolumeM3: Number(totalVolumeM3.toFixed(2)),
      totalMassKg,
      totalMassTons: Number((totalMassKg / 1000).toFixed(2)),
      tripsNeeded,
      totalTransportSec,
      totalTransportCostCr,
      costPerM3,
      costPerUnit,
      destSellGrossCr,
      sourceBuyCostCr,
      miningSec: Math.round(miningSec),
      lensWearCr: Math.round(lensWearCr),
      endToEndSec,
      destNetAfterTransportCr,
      transportCrPerHour,
      endToEndCrPerHour,
      containers
    };
  }

  function parseReleaseTag(raw) {
    const cleaned = String(raw == null ? '' : raw).trim().replace(/^v/i, '');
    const dashIdx = cleaned.indexOf('-');
    const coreStr = dashIdx >= 0 ? cleaned.slice(0, dashIdx) : cleaned;
    const preStr = dashIdx >= 0 ? cleaned.slice(dashIdx + 1) : '';
    const core = coreStr.split('.').map((part) => {
      const n = parseInt(part, 10);
      return Number.isFinite(n) && n >= 0 ? n : 0;
    });
    while (core.length < 3) core.push(0);
    const pre = preStr
      ? preStr.split('.').map((tok) => (/^\d+$/.test(tok) ? Number(tok) : tok.toLowerCase()))
      : [];
    return { core, pre };
  }

  function compareReleaseTags(tagA, tagB) {
    const a = parseReleaseTag(tagA);
    const b = parseReleaseTag(tagB);
    const maxCore = Math.max(a.core.length, b.core.length);
    for (let i = 0; i < maxCore; i++) {
      const av = a.core[i] || 0;
      const bv = b.core[i] || 0;
      if (av !== bv) return av < bv ? -1 : 1;
    }
    if (a.pre.length === 0 && b.pre.length === 0) return 0;
    if (a.pre.length === 0) return 1;
    if (b.pre.length === 0) return -1;

    const maxPre = Math.max(a.pre.length, b.pre.length);
    for (let i = 0; i < maxPre; i++) {
      if (i >= a.pre.length) return -1;
      if (i >= b.pre.length) return 1;
      const ap = a.pre[i];
      const bp = b.pre[i];
      if (ap === bp) continue;
      const aNum = typeof ap === 'number';
      const bNum = typeof bp === 'number';
      if (aNum && bNum) return ap < bp ? -1 : 1;
      if (aNum !== bNum) return aNum ? -1 : 1;
      return ap < bp ? -1 : 1;
    }
    return 0;
  }

  // ---------- 9. Time-Boxed Production Planner ("Ich habe X Minuten Zeit") ----------

  function planProductionForTimeWindow(options, data) {
    const D = getData(data);
    const opts = options || {};
    const minutes = clamp(Math.round(Number(opts.minutes || 45)), 5, 480);
    const budgetSec = minutes * 60;
    const mode = ['stock', 'mine', 'buy'].includes(opts.mode) ? opts.mode : 'mine';
    const sysId = opts.systemId || 'system_1';
    const inventory = opts.inventory || {};
    const useRefinery = opts.useRefinery !== false;
    const allowS2 = opts.allowS2 !== false;
    const stockRatio = opts.stockRatio != null ? opts.stockRatio : 1.0;
    const itemStockRatios = opts.itemStockRatios || {};
    const search = String(opts.search || '').trim().toLowerCase();

    const miningReqs = computeMiningRequirements(sysId, {
      shipId: opts.shipId || 'hull_starter_utility',
      laserCount: opts.laserCount || 1,
      laserTier: opts.laserTier || 1,
      lensType: opts.lensType || 'part_focus_lens',
      useRefinery,
      allowS2
    }, D);
    const tiers = computeRecipeTiers(D);
    const selfCraftCosts = computeSelfCraftCosts(sysId, {
      stockRatio,
      itemStockRatios,
      rawFree: mode === 'mine',
      useRefinery,
      allowS2
    }, D);

    const candidates = [];

    for (const r of D.recipes || []) {
      if (Object.keys(r.outputs || {}).some((o) => o.startsWith('hull_'))) continue;
      if (!allowS2 && (r.id === 'make_deuterium' || (r.inputs && r.inputs.mat_deuterium > 0))) continue;

      const inEntries = Object.entries(r.inputs || {}).filter(([k]) => k !== 'credits');
      if (inEntries.length === 0) continue;

      const facId = pickDefaultRecipeFacility(r, useRefinery);
      const fac = D.facilities[facId] || D.facilities.factory;
      const lines = fac.lines || 1;
      const waveSec = Math.max(1, Math.round(r.duration * (fac.durationFactor || 1)));

      const timeForBatches = (n) => {
        const prodSec = Math.ceil(n / lines) * waveSec;
        if (mode !== 'mine') return { prodSec, mineSec: 0, totalSec: prodSec };
        let mineSec = 0;
        for (const [inId, q] of inEntries) {
          const needed = n * q;
          const have = Math.floor(inventory[inId] || 0);
          const missing = Math.max(0, needed - have);
          mineSec += missing * (miningReqs.miningSec[inId] || 0);
        }
        mineSec = Math.round(mineSec);
        return { prodSec, mineSec, totalSec: prodSec + mineSec };
      };

      let maxBatches = 0;
      const maxQueueBatches = Math.min(500, Math.floor(budgetSec / waveSec) * lines);

      if (mode === 'stock') {
        let maxStock = Infinity;
        for (const [inId, q] of inEntries) {
          const have = Math.floor(inventory[inId] || 0);
          maxStock = Math.min(maxStock, q > 0 ? Math.floor(have / q) : 0);
        }
        maxBatches = Math.min(maxQueueBatches, Number.isFinite(maxStock) ? maxStock : 0);
      } else if (mode === 'buy') {
        maxBatches = maxQueueBatches;
      } else {
        // Binary search exact max batches where mining missing ores + parallel prod <= budgetSec
        let lo = 1;
        let hi = maxQueueBatches;
        while (lo <= hi) {
          const mid = Math.floor((lo + hi) / 2);
          if (timeForBatches(mid).totalSec <= budgetSec) {
            maxBatches = mid;
            lo = mid + 1;
          } else {
            hi = mid - 1;
          }
        }
      }

      if (maxBatches < 1) continue;

      const evalAtBatches = (batches) => {
        if (batches < 1) return null;
        const ev = evaluateRecipeAdvanced(r.id, batches, facId, sysId, {
          stockRatio,
          itemStockRatios,
          valuationMode: mode === 'mine' ? 'farmed' : 'sell',
          sellModel: 'instant',
          includeMining: mode === 'mine',
          miningReqs,
          tiers,
          selfCraftCosts,
          allowS2,
          inventory
        }, D);
        if (!ev || ev.lockedReason) return null;

        const timing = timeForBatches(batches);
        let missingBuyCostCr = 0;
        const stockStatus = [];
        let totalInHangar = 0;
        let totalMissing = 0;

        for (const [inId, q] of inEntries) {
          const needed = batches * q;
          const have = Math.floor(inventory[inId] || 0);
          const usedFromHangar = Math.min(needed, have);
          const missing = Math.max(0, needed - usedFromHangar);
          totalInHangar += usedFromHangar;
          totalMissing += missing;

          let buyCost = 0;
          let mineItemSec = 0;
          if (missing > 0) {
            if (mode === 'mine' && (miningReqs.miningSec[inId] || 0) > 0) {
              mineItemSec = Math.round(missing * miningReqs.miningSec[inId]);
            } else {
              const st = resolveStockForItem(inId, sysId, stockRatio, itemStockRatios, D);
              buyCost = Math.round(simulateMarketBuy(inId, missing, sysId, null, st, D).totalCredits);
              missingBuyCostCr += buyCost;
            }
          }

          stockStatus.push({
            id: inId,
            name: D.items[inId]?.name || inId,
            needed,
            inHangar: usedFromHangar,
            missing,
            buyCostCr: buyCost,
            mineSec: mineItemSec
          });
        }

        const lensCost = mode === 'mine' ? ev.lensWearCr : 0;
        const cashNetProfit = mode === 'buy'
          ? Math.round(ev.outputSellValue - ev.totalFees - missingBuyCostCr)
          : (mode === 'mine'
              ? Math.round(ev.outputSellValue - ev.totalFees - lensCost - missingBuyCostCr)
              : Math.round(ev.outputSellValue - ev.totalFees));

        return { batches, ev, timing, missingBuyCostCr, stockStatus, totalInHangar, totalMissing, lensCost, cashNetProfit };
      };

      let bestEval = null;
      if (mode === 'buy' && maxBatches > 1) {
        // In buy mode, market saturation can make maxQueueBatches less profitable than an intermediate batch count
        const probes = Array.from(new Set([
          1, 2, 5, 10, 20, 35, 60, 100, 160, 250, 380, maxBatches,
          Math.max(1, Math.floor(maxBatches / 2)),
          Math.max(1, Math.floor(maxBatches / 4))
        ].filter((b) => b >= 1 && b <= maxBatches)));
        for (const b of probes) {
          const res = evalAtBatches(b);
          if (res && res.cashNetProfit > 0 && (!bestEval || res.cashNetProfit > bestEval.cashNetProfit)) {
            bestEval = res;
          }
        }
      } else {
        bestEval = evalAtBatches(maxBatches);
      }

      if (!bestEval || bestEval.cashNetProfit <= 0) continue;

      const { batches: chosenBatches, ev, timing, missingBuyCostCr, stockStatus, totalInHangar, totalMissing, lensCost, cashNetProfit } = bestEval;
      maxBatches = chosenBatches;

      if (search) {
        const outIds = Object.keys(ev.outputs || {});
        const bi = [...inEntries.map(([k]) => k), ...outIds].map((id) => getBilingualSearchText(id, D)).join(' ');
        const hay = `${ev.name} ${ev.facilityName} ${bi}`.toLowerCase();
        if (!hay.includes(search)) continue;
      }

      const usedSec = Math.max(1, timing.totalSec);
      const primaryOut = ev.outputList[0] || null;
      candidates.push({
        recipeId: r.id,
        name: ev.name,
        tier: ev.tier,
        facilityId: facId,
        facilityName: ev.facilityName,
        lines,
        batches: maxBatches,
        prodSec: timing.prodSec,
        mineSec: timing.mineSec,
        usedSec,
        utilizationPct: Math.min(100, Math.round((usedSec / budgetSec) * 100)),
        outputList: ev.outputList,
        primaryOutputId: primaryOut?.id || null,
        primaryOutputQty: primaryOut?.totalQty || 0,
        outputSellValue: ev.outputSellValue,
        totalFees: ev.totalFees,
        lensCost,
        missingBuyCostCr,
        netProfit: cashNetProfit,
        effectiveCrPerHour: Math.round((cashNetProfit / usedSec) * 3600),
        stockStatus,
        hasAllInHangar: totalMissing === 0,
        hasSomeInHangar: totalInHangar > 0
      });
    }

    candidates.sort((a, b) => b.netProfit - a.netProfit || b.effectiveCrPerHour - a.effectiveCrPerHour);

    return {
      minutes,
      budgetSec,
      mode,
      systemId: sysId,
      shipName: miningReqs.shipName,
      m3PerHour: miningReqs.m3PerHour,
      totalCandidates: candidates.length,
      results: candidates.slice(0, 30)
    };
  }

  function levenshteinDist(a, b) {
    const m = a.length;
    const n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    const dp = new Array(n + 1);
    for (let j = 0; j <= n; j++) dp[j] = j;
    for (let i = 1; i <= m; i++) {
      let prev = dp[0];
      dp[0] = i;
      for (let j = 1; j <= n; j++) {
        const tmp = dp[j];
        dp[j] = a[i - 1] === b[j - 1]
          ? prev
          : 1 + Math.min(prev, dp[j], dp[j - 1]);
        prev = tmp;
      }
    }
    return dp[n];
  }

  function normOcrText(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/ä/g, 'ae')
      .replace(/ö/g, 'oe')
      .replace(/ü/g, 'ue')
      .replace(/ß/g, 'ss')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function parseOcrQtyToken(tok) {
    const s = String(tok || '').trim();
    if (!s) return 0;
    if (/^\d{1,3}([.,]\d{3})+$/.test(s)) {
      return Number(s.replace(/[.,]/g, ''));
    }
    const digits = s.replace(/[^\d]/g, '');
    return digits ? Number(digits) : 0;
  }

  /**
   * Experimental (.exe-only): Parse WinRT OCR lines from a hangar screenshot into candidate item matches.
   * Never mutates inventory directly; returns matched items with confidence flags for user confirmation.
   */
  function parseHangarOcrLines(lines, data) {
    const D = getData(data);
    const candidates = [];
    for (const it of Object.values(D.items || {})) {
      if (!it || it.id === 'credits' || it.id === 'energy') continue;
      const deNorm = normOcrText(it.name);
      if (deNorm) candidates.push({ id: it.id, name: it.name, norm: deNorm });
      const en = getEnglishItemName(it.id);
      const enNorm = normOcrText(en);
      if (enNorm && enNorm !== deNorm) {
        candidates.push({ id: it.id, name: it.name, norm: enNorm });
      }
    }

    const byItemId = new Map();
    const unmatchedLines = [];

    for (const rawLine of (lines || [])) {
      const rawText = (typeof rawLine === 'string' ? rawLine : (rawLine && rawLine.text) || '').trim();
      if (!rawText || rawText.length < 2) continue;

      // Strip volume annotations like "(0.4 m³)" or "120 m3" before extracting item count
      const cleaned = rawText
        .replace(/\(\s*\d+(?:[.,]\d+)?\s*m[³3]?\s*\)/gi, ' ')
        .replace(/\b\d+(?:[.,]\d+)?\s*m[³3]\b/gi, ' ')
        .replace(/\s+/g, ' ')
        .trim();

      if (!cleaned) continue;

      let qty = 0;
      let namePart = cleaned;

      let m = cleaned.match(/^\s*(\d[\d.,]*)\s*[x×]?\s+(.+?)\s*$/i);
      if (m) {
        qty = parseOcrQtyToken(m[1]);
        namePart = m[2];
      } else {
        m = cleaned.match(/^(.+?)\s*[:\-–—]?\s*[x×]?\s*(\d[\d.,]*)\s*(?:stk\.?|st\.?|x)?\s*$/i);
        if (m) {
          namePart = m[1];
          qty = parseOcrQtyToken(m[2]);
        }
      }

      const normName = normOcrText(namePart);
      if (!normName || normName.length < 2) {
        unmatchedLines.push(rawText);
        continue;
      }

      let best = null;
      let confidence = 'uncertain';

      // 1. Exact normalized match
      const exactHit = candidates.find((c) => c.norm === normName);
      if (exactHit) {
        best = exactHit;
        confidence = 'exact';
      } else {
        // 2. Longest contained/prefix match
        let longest = null;
        for (const c of candidates) {
          if (c.norm.length >= 4 && (normName.includes(c.norm) || c.norm.includes(normName))) {
            if (!longest || c.norm.length > longest.norm.length) longest = c;
          }
        }
        if (longest && Math.abs(longest.norm.length - normName.length) <= 6) {
          best = longest;
          confidence = 'fuzzy';
        } else {
          // 3. Levenshtein fuzzy match for minor OCR typos (e.g. "Si1izium")
          let minDist = Infinity;
          let closest = null;
          for (const c of candidates) {
            if (Math.abs(c.norm.length - normName.length) > 3) continue;
            const d = levenshteinDist(normName, c.norm);
            const maxAllowed = Math.max(1, Math.floor(c.norm.length * 0.25));
            if (d <= maxAllowed && d < minDist) {
              minDist = d;
              closest = c;
            }
          }
          if (closest) {
            best = closest;
            confidence = 'uncertain';
          }
        }
      }

      if (!best) {
        unmatchedLines.push(rawText);
        continue;
      }

      const finalQty = qty > 0 ? Math.min(1000000, Math.round(qty)) : 1;
      const qtyMissing = qty <= 0;
      const warnHigh = finalQty > 50000;
      const rowConf = (qtyMissing || warnHigh) && confidence === 'exact' ? 'fuzzy' : confidence;

      if (byItemId.has(best.id)) {
        const prev = byItemId.get(best.id);
        prev.qty = Math.min(1000000, prev.qty + finalQty);
        prev.warnHigh = prev.qty > 50000;
        if (rowConf === 'uncertain' || (rowConf === 'fuzzy' && prev.confidence === 'exact')) {
          prev.confidence = rowConf;
        }
        prev.rawLines.push(rawText);
      } else {
        byItemId.set(best.id, {
          itemId: best.id,
          name: best.name,
          qty: finalQty,
          confidence: rowConf,
          qtyMissing,
          warnHigh,
          rawLines: [rawText]
        });
      }
    }

    return {
      matched: Array.from(byItemId.values()),
      unmatchedLines
    };
  }

  // ---------- 16. Multibox / 3er-Flotten-Rechner ----------

  function getMultiboxPresets() {
    return [
      {
        id: 'start_minmax',
        name: 'Startsystem-MinMax (2× Maulwurf + 1× Argonaut)',
        desc: '2 Miner (+15 % Ertrag) bleiben dauerhaft im Gürtel, 1 Argonaut (2.010 m³, -50 % Warp) pendelt.',
        mode: 'mining',
        effortLabel: 'Entspannt (Container-Abholung)',
        accounts: [
          { enabled: true, role: 'miner', shipId: 'hull_sr6', laserCount: 2, laserTier: 1, cargoCapacity: 200 },
          { enabled: true, role: 'miner', shipId: 'hull_sr6', laserCount: 2, laserTier: 1, cargoCapacity: 200 },
          { enabled: true, role: 'hauler', shipId: 'hull_rts42', laserCount: 0, laserTier: 1, cargoCapacity: 2010 }
        ]
      },
      {
        id: 'highend_mining',
        name: 'High-End Mining (2× Armadillo + 1× GX3)',
        desc: '6× Bergbaulaser II (+25 % Ertrag) ohne Wartezeit + GX3 Max-Hauler.',
        mode: 'mining',
        effortLabel: 'Entspannt (Max-Ertrag)',
        accounts: [
          { enabled: true, role: 'miner', shipId: 'hull_miner', laserCount: 3, laserTier: 2, cargoCapacity: 1200 },
          { enabled: true, role: 'miner', shipId: 'hull_miner', laserCount: 3, laserTier: 2, cargoCapacity: 1200 },
          { enabled: true, role: 'hauler', shipId: 'hull_hauler', laserCount: 0, laserTier: 1, cargoCapacity: 7500 }
        ]
      },
      {
        id: 'duo_starter',
        name: 'Duo-Einstieg (1× Weasel + 1× Argonaut)',
        desc: '2-Account-Setup: 1 Weasel (2× Laser) farmt, 1 Argonaut bringt alles zur Station.',
        mode: 'mining',
        effortLabel: 'Sehr entspannt (2 Accounts)',
        accounts: [
          { enabled: true, role: 'miner', shipId: 'hull_allrounder', laserCount: 2, laserTier: 1, cargoCapacity: 330 },
          { enabled: true, role: 'hauler', shipId: 'hull_rts42', laserCount: 0, laserTier: 1, cargoCapacity: 2010 },
          { enabled: false, role: 'miner', shipId: 'hull_sr6', laserCount: 2, laserTier: 1, cargoCapacity: 200 }
        ]
      },
      {
        id: 'dreadnought_trio',
        name: '3er-Dreadnought-Squad (3× Moskva)',
        desc: 'Optimiert für die 3er-Gruppengebiete in Austrini, Wolf 359 & Luytens Stern.',
        mode: 'combat',
        effortLabel: 'Aktiv / Hardcore (3× Kampf)',
        accounts: [
          { enabled: true, role: 'combat', shipId: 'hull_combat', laserCount: 4, laserTier: 2, cargoCapacity: 80 },
          { enabled: true, role: 'combat', shipId: 'hull_combat', laserCount: 4, laserTier: 2, cargoCapacity: 80 },
          { enabled: true, role: 'combat', shipId: 'hull_combat', laserCount: 4, laserTier: 2, cargoCapacity: 80 }
        ]
      }
    ];
  }

  function simulateMultiboxFleet(config, data) {
    const D = getData(data);
    const cfg = config || {};
    const mode = cfg.mode === 'combat' ? 'combat' : 'mining';
    const systemId = cfg.systemId || 'system_1';
    const sys = D.systems[systemId] || D.systems.system_1;
    const stockRatio = cfg.stockRatio != null ? cfg.stockRatio : 1.0;
    const oreId = cfg.oreId || 'ore_iron_nickel';
    const distAu = Math.max(0.5, Number(cfg.distAu || 2.5));
    const useRefinery = cfg.useRefinery !== false;

    const rawAccounts = Array.isArray(cfg.accounts) ? cfg.accounts.slice(0, 3) : getMultiboxPresets()[0].accounts;
    const activeAccounts = rawAccounts
      .map((a, idx) => ({ ...a, accountNo: idx + 1 }))
      .filter((a) => a && a.enabled !== false);

    if (mode === 'combat') {
      const siteId = cfg.combatSiteId || (D.combatSites && D.combatSites[0] && D.combatSites[0].id);
      const siteEval = siteId ? evaluateCombatSite(siteId, { stockRatio }, D) : null;
      let totalDps = 0;
      let totalEhp = 0;
      const accountBreakdown = activeAccounts.map((a) => {
        const ship = D.ships.find((s) => s.id === a.shipId) || D.ships[0];
        const highSlots = (ship.slots && ship.slots.high ? ship.slots.high.length : 2);
        const wpnMod = a.laserTier >= 2 ? D.modules.mod_ion_cannon_2 : D.modules.mod_ion_cannon_1;
        const perWpnDps = (wpnMod && wpnMod.dps) ? wpnMod.dps : (a.laserTier >= 2 ? 142.3 : 95);
        const guns = a.role === 'hauler' ? 0 : Math.min(highSlots, Math.max(1, Number(a.laserCount || highSlots)));
        const dps = Math.round(guns * perWpnDps);
        const defBase = ship.id === 'hull_combat' ? 9000 : (ship.id === 'hull_allrounder' || ship.id === 'hull_rts56' ? 6000 : 3000);
        const ehp = Math.round((ship.structureCapacity || 1500) + (ship.ablatorCapacity || 1500) + defBase);
        totalDps += dps;
        totalEhp += ehp;
        return {
          accountNo: a.accountNo,
          shipId: ship.id,
          shipName: ship.name,
          role: a.role || 'combat',
          guns,
          dps,
          ehp
        };
      });

      const baseSiteHp = siteEval ? Math.max(5000, siteEval.totalHp || 15000) : 25000;
      const soloDps = accountBreakdown[0] ? Math.max(50, accountBreakdown[0].dps) : 285;
      const soloClearMin = Number(((baseSiteHp / soloDps) / 60 + 2.5).toFixed(1));
      const fleetClearMin = Number(((baseSiteHp / Math.max(50, totalDps)) / 60 + 1.8).toFixed(1));
      const soloReward = siteEval ? (siteEval.totalReward || 45000) : 45000;
      const soloCrPerHour = Math.round((soloReward / Math.max(1, soloClearMin)) * 60);
      const fleetCrPerHour = Math.round((soloReward / Math.max(1, fleetClearMin)) * 60);
      const speedGainPct = Math.round(((soloClearMin / Math.max(0.5, fleetClearMin)) - 1) * 100);

      return {
        mode: 'combat',
        systemName: sys ? sys.name : systemId,
        activeCount: activeAccounts.length,
        accountBreakdown,
        totalDps,
        totalEhp,
        siteName: siteEval ? `${siteEval.systemName} · ${siteEval.name}` : 'Kampfgebiet',
        soloClearMin,
        fleetClearMin,
        soloCrPerHour,
        fleetCrPerHour,
        perAccountCrPerHour: activeAccounts.length > 0 ? Math.round(fleetCrPerHour / activeAccounts.length) : 0,
        speedGainPct,
        effortLabel: activeAccounts.length >= 3 ? 'Aktiv / Hardcore (3× Kampf)' : 'Aktiv (2× Kampf)',
        dreadnoughtReady: totalDps >= 900 && totalEhp >= 30000
      };
    }

    // Mining & Logistics Mode
    const oreItem = D.items[oreId] || D.items.ore_iron_nickel;
    const oreUnitVol = oreItem ? (oreItem.volume || 40) : 40;
    const oreCompare = getOreRefiningComparison(systemId, stockRatio, D).find((o) => o.oreId === oreId);
    const valuePerM3 = oreCompare
      ? (useRefinery ? oreCompare.refineryPerM3 : oreCompare.rawPerM3)
      : ((oreItem ? oreItem.basePrice : 100) * 0.85) / Math.max(1, oreUnitVol);

    let minerTotalM3PerMin = 0;
    let totalHaulerCargo = 0;
    let bestHaulerRoundTripMin = 0;
    let haulerWarpCostPerTrip = 0;
    let minerCount = 0;
    let haulerCount = 0;

    const accountBreakdown = activeAccounts.map((a) => {
      const ship = D.ships.find((s) => s.id === a.shipId) || D.ships[0];
      const role = a.role || 'miner';
      const highSlots = (ship.slots && ship.slots.high ? ship.slots.high.length : 0);
      if (role === 'miner') {
        minerCount++;
        const lasers = Math.min(highSlots, Math.max(0, Number(a.laserCount || highSlots || 1)));
        const tier = Number(a.laserTier || 1) >= 2 ? 2 : 1;
        const m3PerCycle = tier === 2 ? 25 : 15; // per 30s cycle
        const bonus = 1 + (ship.miningYieldBonus || 0);
        const m3PerMin = Number(((lasers * m3PerCycle * 2) * bonus).toFixed(1));
        minerTotalM3PerMin += m3PerMin;
        return {
          accountNo: a.accountNo,
          role,
          shipId: ship.id,
          shipName: ship.name,
          lasers,
          tier,
          m3PerMin,
          cargo: Number(a.cargoCapacity || ship.cargoCapacity || 120)
        };
      }
      if (role === 'hauler') {
        haulerCount++;
        const cargo = Math.max(10, Number(a.cargoCapacity || ship.cargoCapacity || 2000));
        totalHaulerCargo += cargo;
        const warp = calculateWarpAndJump({ shipId: ship.id, systemId, distAu, roundTrip: true, jumps: 0 }, D);
        const d1 = warp.drives.find((d) => d.id === 'mod_drive_1') || warp.drives[0];
        const warpFactor = ship.id === 'hull_rts42' ? 0.5 : 1.0; // Argonaut -50% warp fuel & wear
        const tripCost = d1 ? Math.round((d1.repairCostCr + d1.fuelBuyCostCr) * warpFactor) : 450;
        const warpSecOneWay = d1 ? d1.warpTimeOneWaySec : 12;
        const roundTripMin = Number((((warpSecOneWay * 2) + 90) / 60).toFixed(2)); // +90s docking/transfer
        bestHaulerRoundTripMin = Math.max(bestHaulerRoundTripMin, roundTripMin);
        haulerWarpCostPerTrip += tripCost;
        return {
          accountNo: a.accountNo,
          role,
          shipId: ship.id,
          shipName: ship.name,
          cargo,
          roundTripMin,
          tripCost
        };
      }
      return {
        accountNo: a.accountNo,
        role,
        shipId: ship.id,
        shipName: ship.name,
        cargo: Number(a.cargoCapacity || ship.cargoCapacity || 80)
      };
    });

    const haulerThroughputM3PerMin = (haulerCount > 0 && bestHaulerRoundTripMin > 0)
      ? Number((totalHaulerCargo / bestHaulerRoundTripMin).toFixed(1))
      : 0;
    const effectiveM3PerMin = haulerCount > 0
      ? Math.min(minerTotalM3PerMin, haulerThroughputM3PerMin)
      : Number((minerTotalM3PerMin * 0.72).toFixed(1)); // without dedicated hauler, miners must warp (~28% downtime)

    const zeroDowntime = haulerCount > 0 && haulerThroughputM3PerMin >= minerTotalM3PerMin;
    const haulerUtilizationPct = (haulerCount > 0 && haulerThroughputM3PerMin > 0)
      ? Math.round((minerTotalM3PerMin / haulerThroughputM3PerMin) * 100)
      : 100;

    const grossCrPerHour = Math.round(effectiveM3PerMin * 60 * valuePerM3);
    const tripsPerHour = (haulerCount > 0 && totalHaulerCargo > 0)
      ? ((effectiveM3PerMin * 60) / totalHaulerCargo)
      : 0;
    const warpCostPerHour = Math.round(tripsPerHour * haulerWarpCostPerTrip);
    const fleetCrPerHour = Math.max(0, grossCrPerHour - warpCostPerHour);

    // Solo baseline: 1st miner alone having to warp back and forth itself
    const firstMiner = accountBreakdown.find((a) => a.role === 'miner') || accountBreakdown[0];
    let soloCrPerHour = 45000;
    if (firstMiner && firstMiner.m3PerMin > 0) {
      const soloCycleMineMin = firstMiner.cargo / firstMiner.m3PerMin;
      const soloTotalCycleMin = soloCycleMineMin + 1.8; // warp + dock + refine/sell
      const soloEffM3PerMin = firstMiner.cargo / Math.max(1, soloTotalCycleMin);
      soloCrPerHour = Math.max(1000, Math.round(soloEffM3PerMin * 60 * valuePerM3 - 1500));
    }
    const efficiencyMultiplier = Number((fleetCrPerHour / Math.max(1, soloCrPerHour)).toFixed(2));
    const perAccountCrPerHour = activeAccounts.length > 0 ? Math.round(fleetCrPerHour / activeAccounts.length) : 0;

    return {
      mode: 'mining',
      systemName: sys ? sys.name : systemId,
      oreName: oreItem ? oreItem.name : oreId,
      activeCount: activeAccounts.length,
      minerCount,
      haulerCount,
      accountBreakdown,
      minerTotalM3PerMin: Number(minerTotalM3PerMin.toFixed(1)),
      totalHaulerCargo,
      haulerThroughputM3PerMin,
      effectiveM3PerMin: Number(effectiveM3PerMin.toFixed(1)),
      zeroDowntime,
      haulerUtilizationPct,
      warpCostPerHour,
      fleetCrPerHour,
      perAccountCrPerHour,
      soloCrPerHour,
      efficiencyMultiplier,
      effortLabel: haulerCount > 0 ? 'Entspannt (Zero-Downtime Mining)' : 'Aktiv (Alle Accounts pendeln)'
    };
  }

  const QA_SIGNATURE = Object.freeze({
    engine: 'SpaceGameCalc',
    author: 'Quiq Aerospace',
    build: 'QA-SG-0612-7F3A91',
    schemaHash: '7f3a91c4-061a-4e2b-9d17-c0ffee06127f',
    calibrationSeed: 0.35200731
  });

  function getProvenanceSignature() {
    return QA_SIGNATURE;
  }

  const API = {
    getProvenanceSignature,
    clamp,
    getJumpDistance,
    isItemSoldAtSystem,
    getEffectiveTargetStock,
    getEffectiveMaxStock,
    getSystemBasePrice,
    getStartStock,
    simulateMarketSell,
    simulateMarketBuy,
    getRecipeOutputs,
    evaluateRecipe,
    optimizeInventory,
    analyzeCargoFit,
    getCargoFitOverview,
    rankActivities,
    rankInterSystemTradeRoutes,
    getUpgradeRoadmap,
    getFittingPresets,
    evaluateFitting,
    calculateCraftingTree,
    simulateColony,
    suggestColonyOccupancy,
    calculateColonyBuildPlan,
    evaluateCombatSite,
    calculateWarpAndJump,
    getModuleComparisonList,
    getItemPriceRange,
    computeLoadoutStats,
    extractShipConfigFromFitting,
    computeSelfCraftCosts,
    evaluateRecipeAdvanced,
    getOreRefiningComparison,
    simulateStackSellPlan,
    getStackOptimizerComparison,
    getMarketPriceCurve,
    getMarketResetMovers,
    getEnglishItemName,
    getBilingualSearchText,
    computeRecipeTiers,
    getDirectOreBenchmarkRecipes,
    computeMiningRequirements,
    summarizeInventoryLogistics,
    calculateLogisticsPlan,
    planProductionForTimeWindow,
    parseHangarOcrLines,
    compareReleaseTags,
    getMultiboxPresets,
    simulateMultiboxFleet
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = API;
  }
  root.SpaceGameCalc = API;
})(typeof window !== 'undefined' ? window : globalThis);

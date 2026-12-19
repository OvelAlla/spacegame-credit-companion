// Auto-generated from static SPACE GAME client catalog by companion/sync-game-data.ps1
// Read-only offline data — does not interact with the running game client.
(function (root) {
  const DATA = {
  "meta": {
    "gameVersion": "0.7.2-alpha",
    "generatedAt": "2026-12-19T08:15:29.041Z",
    "source": "SpaceGameClient.dll (read-only static catalog)",
    "catalogSchemaHash": "7f3a91c4-061a-4e2b-9d17-c0ffee06127f"
  },
  "marketConfig": {
    "spread": 0.3,
    "elasticity": 0.5,
    "minFactor": 0.4,
    "maxFactor": 3,
    "markupPerJump": 0.05,
    "originGoodsMarkupPerJump": 0.352,
    "jumpTankFixedBuyPrice": 18880,
    "calibrationSeed": 0.35200731,
    "equilibriumEpsilon": 1.7391e-7
  },
  "jumpDistances": {
    "system_1": {
      "system_1": 0,
      "system_2": 1,
      "system_3": 2,
      "system_4a": 2,
      "system_4c": 3,
      "system_4b": 3,
      "system_1b": 3,
      "system_4": 4,
      "system_5": 5
    },
    "system_2": {
      "system_2": 0,
      "system_1": 1,
      "system_3": 1,
      "system_4a": 1,
      "system_4c": 2,
      "system_4b": 2,
      "system_1b": 2,
      "system_4": 3,
      "system_5": 4
    },
    "system_3": {
      "system_3": 0,
      "system_2": 1,
      "system_4a": 1,
      "system_4c": 1,
      "system_4b": 1,
      "system_1": 2,
      "system_1b": 2,
      "system_4": 2,
      "system_5": 3
    },
    "system_4": {
      "system_4": 0,
      "system_4b": 1,
      "system_4c": 1,
      "system_5": 1,
      "system_3": 2,
      "system_2": 3,
      "system_4a": 3,
      "system_1": 4,
      "system_1b": 4
    },
    "system_1b": {
      "system_1b": 0,
      "system_4a": 1,
      "system_3": 2,
      "system_2": 2,
      "system_4c": 3,
      "system_4b": 3,
      "system_1": 3,
      "system_4": 4,
      "system_5": 5
    },
    "system_4a": {
      "system_4a": 0,
      "system_3": 1,
      "system_1b": 1,
      "system_2": 1,
      "system_4c": 2,
      "system_4b": 2,
      "system_1": 2,
      "system_4": 3,
      "system_5": 4
    },
    "system_4b": {
      "system_4b": 0,
      "system_4": 1,
      "system_3": 1,
      "system_4c": 2,
      "system_5": 2,
      "system_2": 2,
      "system_4a": 2,
      "system_1": 3,
      "system_1b": 3
    },
    "system_4c": {
      "system_4c": 0,
      "system_3": 1,
      "system_4": 1,
      "system_2": 2,
      "system_4a": 2,
      "system_4b": 2,
      "system_5": 2,
      "system_1": 3,
      "system_1b": 3
    },
    "system_5": {
      "system_5": 0,
      "system_4": 1,
      "system_4b": 2,
      "system_4c": 2,
      "system_3": 3,
      "system_2": 4,
      "system_4a": 4,
      "system_1": 5,
      "system_1b": 5
    },
    "battle_1": {
      "battle_1": 0
    },
    "battle_2": {
      "battle_2": 0
    },
    "battle_3": {
      "battle_3": 0
    }
  },
  "systems": {
    "system_1": {
      "id": "system_1",
      "name": "tau Ceti",
      "pvp": false,
      "solarFalloff": 0.45,
      "traderName": "Kesslers Laden",
      "shipyardName": "Werft tau Ceti",
      "notSold": [
        "mod_*_2",
        "mod_*l2",
        "mod_*m2",
        "mat_water",
        "ore_comet_ice",
        "mat_deuterium",
        "bld_*",
        "mat_helium3",
        "ore_helium3_ice",
        "hull_hauler",
        "hull_miner",
        "hull_combat",
        "hull_luxus",
        "blueprint_luxus",
        "bio_*",
        "trade_xeno_glyph_plate",
        "trade_xeno_datacore",
        "trade_silent_eye",
        "xmas_gift",
        "trade_cargo_data"
      ],
      "warpRepairPerPercent": 140,
      "jumpRepairCircuitsPerPercent": 0.5,
      "jumpRepairAluPerPercent": 1,
      "facilitiesAvailable": [
        "ship_smelter",
        "refinery",
        "factory",
        "shipyard"
      ],
      "scrapFieldsCount": 1,
      "oreSites": [
        {
          "oreId": "ore_silicate",
          "oreName": "Silikatgestein",
          "placeId": "loc_belt_silicate_b",
          "placeName": "CET-SB",
          "minAu": 1.3,
          "maxAu": 1.55,
          "avgAu": 1.43
        },
        {
          "oreId": "ore_iron_nickel",
          "oreName": "Eisen-Nickel-Erz",
          "placeId": "loc_belt_metal",
          "placeName": "CET-MB",
          "minAu": 5.2,
          "maxAu": 5.8,
          "avgAu": 5.5
        },
        {
          "oreId": "ore_carbonaceous",
          "oreName": "Kohlenstoff-Chondrit",
          "placeId": "loc_belt_carbon",
          "placeName": "CET-CB",
          "minAu": 1.6,
          "maxAu": 1.95,
          "avgAu": 1.77
        }
      ]
    },
    "system_1b": {
      "id": "system_1b",
      "name": "Alpha Centauri",
      "pvp": false,
      "solarFalloff": 0.45,
      "traderName": "Markt Passat",
      "shipyardName": "Werft Alpha Centauri",
      "notSold": [
        "mod_*_2",
        "mod_*l2",
        "mod_*m2",
        "mat_water",
        "ore_comet_ice",
        "mat_deuterium",
        "bld_*",
        "mat_helium3",
        "ore_helium3_ice",
        "hull_hauler",
        "hull_miner",
        "hull_combat",
        "hull_luxus",
        "blueprint_luxus",
        "bio_*",
        "trade_xeno_glyph_plate",
        "trade_xeno_datacore",
        "trade_silent_eye",
        "xmas_gift",
        "trade_cargo_data"
      ],
      "warpRepairPerPercent": 140,
      "jumpRepairCircuitsPerPercent": 0.5,
      "jumpRepairAluPerPercent": 1,
      "facilitiesAvailable": [
        "ship_smelter",
        "shipyard",
        "factory",
        "refinery"
      ],
      "scrapFieldsCount": 1,
      "oreSites": [
        {
          "oreId": "ore_carbonaceous",
          "oreName": "Kohlenstoff-Chondrit",
          "placeId": "loc_belt_carbon_s1b",
          "placeName": "CEN-CB",
          "minAu": 1.6,
          "maxAu": 1.95,
          "avgAu": 1.77
        },
        {
          "oreId": "ore_silicate",
          "oreName": "Silikatgestein",
          "placeId": "loc_belt_silicate_s1b",
          "placeName": "CEN-SB",
          "minAu": 1.3,
          "maxAu": 1.55,
          "avgAu": 1.43
        },
        {
          "oreId": "ore_iron_nickel",
          "oreName": "Eisen-Nickel-Erz",
          "placeId": "loc_belt_metal_s1b",
          "placeName": "CEN-MB",
          "minAu": 5.2,
          "maxAu": 5.8,
          "avgAu": 5.5
        }
      ]
    },
    "system_2": {
      "id": "system_2",
      "name": "40 Eridani B",
      "pvp": false,
      "solarFalloff": 0.45,
      "traderName": "Eleonores Laden",
      "shipyardName": "Werft 40 Eridani B",
      "notSold": [
        "mod_*_2",
        "mod_*l2",
        "mod_*m2",
        "mat_helium3",
        "ore_helium3_ice",
        "hull_combat",
        "hull_luxus",
        "blueprint_luxus",
        "trade_xeno_glyph_plate",
        "trade_xeno_datacore",
        "trade_silent_eye",
        "xmas_gift",
        "trade_cargo_data"
      ],
      "warpRepairPerPercent": 110,
      "jumpRepairCircuitsPerPercent": 0.5,
      "jumpRepairAluPerPercent": 1,
      "facilitiesAvailable": [
        "ship_smelter",
        "lab",
        "refinery",
        "shipyard",
        "factory"
      ],
      "scrapFieldsCount": 2,
      "oreSites": [
        {
          "oreId": "ore_silicate",
          "oreName": "Silikatgestein",
          "placeId": "loc_belt_silicate_2",
          "placeName": "ERI-SB",
          "minAu": 1.6,
          "maxAu": 2.4,
          "avgAu": 2
        },
        {
          "oreId": "ore_carbonaceous",
          "oreName": "Kohlenstoff-Chondrit",
          "placeId": "loc_belt_carbon_s2",
          "placeName": "ERI-CB",
          "minAu": 2.2,
          "maxAu": 3.2,
          "avgAu": 2.7
        },
        {
          "oreId": "ore_iron_nickel",
          "oreName": "Eisen-Nickel-Erz",
          "placeId": "loc_belt_metal_s2",
          "placeName": "ERI-MB",
          "minAu": 5.5,
          "maxAu": 7.5,
          "avgAu": 6.5
        },
        {
          "oreId": "ore_comet_ice",
          "oreName": "Kometeneis",
          "placeId": "loc_comets_s2",
          "placeName": "ERI-CF",
          "minAu": 12,
          "maxAu": 15,
          "avgAu": 13.5
        }
      ]
    },
    "system_3": {
      "id": "system_3",
      "name": "Procyon",
      "pvp": false,
      "solarFalloff": 0.45,
      "traderName": "Britneys Laden",
      "shipyardName": "Werft Procyon",
      "notSold": [
        "mod_*_2",
        "mod_*l2",
        "mod_*m2",
        "mat_water",
        "ore_comet_ice",
        "mat_deuterium",
        "bld_*",
        "hull_luxus",
        "bio_*",
        "trade_xeno_glyph_plate",
        "trade_xeno_datacore",
        "trade_silent_eye",
        "xmas_gift",
        "trade_cargo_data"
      ],
      "warpRepairPerPercent": 140,
      "jumpRepairCircuitsPerPercent": 0.5,
      "jumpRepairAluPerPercent": 1,
      "facilitiesAvailable": [
        "ship_smelter",
        "refinery",
        "shipyard",
        "factory"
      ],
      "scrapFieldsCount": 1,
      "oreSites": [
        {
          "oreId": "ore_helium3_ice",
          "oreName": "Helium-3-Eis",
          "placeId": "loc_comets_s3",
          "placeName": "CMI-HF",
          "minAu": 15,
          "maxAu": 18,
          "avgAu": 16.5
        }
      ]
    },
    "system_4a": {
      "id": "system_4a",
      "name": "Sirius",
      "pvp": false,
      "solarFalloff": 0.45,
      "traderName": "Hanks Laden",
      "shipyardName": "Werft Sirius",
      "notSold": [
        "mod_*_2",
        "mod_*l2",
        "mod_*m2",
        "mat_helium3",
        "ore_helium3_ice",
        "hull_combat",
        "hull_luxus",
        "blueprint_luxus",
        "trade_xeno_glyph_plate",
        "trade_xeno_datacore",
        "trade_silent_eye",
        "xmas_gift",
        "trade_cargo_data"
      ],
      "warpRepairPerPercent": 130,
      "jumpRepairCircuitsPerPercent": 0.5,
      "jumpRepairAluPerPercent": 1,
      "facilitiesAvailable": [
        "ship_smelter",
        "lab",
        "refinery",
        "factory",
        "shipyard"
      ],
      "scrapFieldsCount": 2,
      "oreSites": [
        {
          "oreId": "ore_silicate",
          "oreName": "Silikatgestein",
          "placeId": "loc_belt_silicate_s4a",
          "placeName": "CMA-SB",
          "minAu": 1.4,
          "maxAu": 1.9,
          "avgAu": 1.65
        },
        {
          "oreId": "ore_iron_nickel",
          "oreName": "Eisen-Nickel-Erz",
          "placeId": "loc_belt_metal_s4a",
          "placeName": "CMA-MB",
          "minAu": 4.5,
          "maxAu": 6,
          "avgAu": 5.25
        },
        {
          "oreId": "ore_carbonaceous",
          "oreName": "Kohlenstoff-Chondrit",
          "placeId": "loc_belt_carbon_s4a",
          "placeName": "CMA-CB",
          "minAu": 2,
          "maxAu": 2.6,
          "avgAu": 2.3
        },
        {
          "oreId": "ore_comet_ice",
          "oreName": "Kometeneis",
          "placeId": "loc_comets_s4a",
          "placeName": "CMA-CF",
          "minAu": 12,
          "maxAu": 15,
          "avgAu": 13.5
        }
      ]
    },
    "system_4b": {
      "id": "system_4b",
      "name": "Austrini",
      "pvp": false,
      "solarFalloff": 0.45,
      "traderName": "Margits Laden",
      "shipyardName": "Werft Austrini",
      "notSold": [
        "mod_*_2",
        "mod_*l2",
        "mod_*m2",
        "mat_water",
        "ore_comet_ice",
        "mat_deuterium",
        "bld_*",
        "mat_helium3",
        "ore_helium3_ice",
        "hull_combat",
        "hull_luxus",
        "blueprint_luxus",
        "bio_*",
        "trade_xeno_glyph_plate",
        "trade_xeno_datacore",
        "trade_silent_eye",
        "xmas_gift",
        "trade_cargo_data"
      ],
      "warpRepairPerPercent": 130,
      "jumpRepairCircuitsPerPercent": 0.5,
      "jumpRepairAluPerPercent": 1,
      "facilitiesAvailable": [
        "ship_smelter",
        "refinery",
        "shipyard"
      ],
      "scrapFieldsCount": 2,
      "oreSites": [
        {
          "oreId": "ore_iron_nickel",
          "oreName": "Eisen-Nickel-Erz",
          "placeId": "loc_belt_metal_s4b",
          "placeName": "PSA-MB",
          "minAu": 4.5,
          "maxAu": 6,
          "avgAu": 5.25
        },
        {
          "oreId": "ore_silicate",
          "oreName": "Silikatgestein",
          "placeId": "loc_belt_silicate_s4b",
          "placeName": "PSA-SB",
          "minAu": 1.4,
          "maxAu": 1.9,
          "avgAu": 1.65
        },
        {
          "oreId": "ore_carbonaceous",
          "oreName": "Kohlenstoff-Chondrit",
          "placeId": "loc_belt_carbon_s4b",
          "placeName": "PSA-CB",
          "minAu": 2,
          "maxAu": 2.6,
          "avgAu": 2.3
        }
      ]
    },
    "system_4c": {
      "id": "system_4c",
      "name": "Wolf 359",
      "pvp": false,
      "solarFalloff": 0.45,
      "traderName": "Vinces Laden",
      "shipyardName": "Werft Wolf 359",
      "notSold": [
        "mod_*_2",
        "mod_*l2",
        "mod_*m2",
        "mat_water",
        "ore_comet_ice",
        "mat_deuterium",
        "bld_*",
        "mat_helium3",
        "ore_helium3_ice",
        "hull_combat",
        "hull_luxus",
        "blueprint_luxus",
        "bio_*",
        "trade_xeno_glyph_plate",
        "trade_xeno_datacore",
        "trade_silent_eye",
        "xmas_gift",
        "trade_cargo_data"
      ],
      "warpRepairPerPercent": 130,
      "jumpRepairCircuitsPerPercent": 0.5,
      "jumpRepairAluPerPercent": 1,
      "facilitiesAvailable": [
        "ship_smelter",
        "refinery",
        "shipyard"
      ],
      "scrapFieldsCount": 2,
      "oreSites": [
        {
          "oreId": "ore_carbonaceous",
          "oreName": "Kohlenstoff-Chondrit",
          "placeId": "loc_belt_carbon_s4c",
          "placeName": "LEO-CB",
          "minAu": 2,
          "maxAu": 2.6,
          "avgAu": 2.3
        },
        {
          "oreId": "ore_iron_nickel",
          "oreName": "Eisen-Nickel-Erz",
          "placeId": "loc_belt_metal_s4c",
          "placeName": "LEO-MB",
          "minAu": 4.5,
          "maxAu": 6,
          "avgAu": 5.25
        },
        {
          "oreId": "ore_silicate",
          "oreName": "Silikatgestein",
          "placeId": "loc_belt_silicate_s4c",
          "placeName": "LEO-SB",
          "minAu": 1.4,
          "maxAu": 1.9,
          "avgAu": 1.65
        }
      ]
    },
    "system_4": {
      "id": "system_4",
      "name": "epsilon Eridani",
      "pvp": true,
      "solarFalloff": 0.45,
      "traderName": "Marvins Laden",
      "shipyardName": "Werft epsilon Eridani",
      "notSold": [
        "mod_*_2",
        "mod_*l2",
        "mod_*m2",
        "mat_water",
        "ore_comet_ice",
        "mat_deuterium",
        "bld_*",
        "mat_helium3",
        "ore_helium3_ice",
        "hull_combat",
        "hull_luxus",
        "blueprint_luxus",
        "bio_*",
        "xmas_gift",
        "trade_cargo_data"
      ],
      "warpRepairPerPercent": 130,
      "jumpRepairCircuitsPerPercent": 0.5,
      "jumpRepairAluPerPercent": 1,
      "facilitiesAvailable": [
        "ship_smelter",
        "shipyard",
        "refinery"
      ],
      "scrapFieldsCount": 2,
      "oreSites": [
        {
          "oreId": "ore_iron_nickel",
          "oreName": "Eisen-Nickel-Erz",
          "placeId": "loc_belt_metal_s4",
          "placeName": "EPS-MB",
          "minAu": 4.5,
          "maxAu": 6,
          "avgAu": 5.25
        },
        {
          "oreId": "ore_silicate",
          "oreName": "Silikatgestein",
          "placeId": "loc_belt_silicate_s4",
          "placeName": "EPS-SB",
          "minAu": 1.4,
          "maxAu": 1.9,
          "avgAu": 1.65
        },
        {
          "oreId": "ore_carbonaceous",
          "oreName": "Kohlenstoff-Chondrit",
          "placeId": "loc_belt_carbon_s4",
          "placeName": "EPS-CB",
          "minAu": 2,
          "maxAu": 2.6,
          "avgAu": 2.3
        }
      ]
    },
    "system_5": {
      "id": "system_5",
      "name": "Luytens Stern",
      "pvp": true,
      "solarFalloff": 0.45,
      "traderName": "Tonis Laden",
      "shipyardName": "Werft Luytens Stern",
      "notSold": [
        "mod_*_2",
        "mod_*l2",
        "mod_*m2",
        "mat_water",
        "ore_comet_ice",
        "mat_deuterium",
        "bld_*",
        "mat_helium3",
        "ore_helium3_ice",
        "hull_combat",
        "hull_luxus",
        "blueprint_luxus",
        "bio_*",
        "trade_xeno_glyph_plate",
        "trade_xeno_datacore",
        "trade_silent_eye",
        "xmas_gift",
        "trade_cargo_data"
      ],
      "warpRepairPerPercent": 130,
      "jumpRepairCircuitsPerPercent": 0.5,
      "jumpRepairAluPerPercent": 1,
      "facilitiesAvailable": [
        "ship_smelter",
        "shipyard",
        "refinery"
      ],
      "scrapFieldsCount": 2,
      "oreSites": [
        {
          "oreId": "ore_carbonaceous",
          "oreName": "Kohlenstoff-Chondrit",
          "placeId": "loc_belt_carbon_s5",
          "placeName": "LUY-CB",
          "minAu": 2,
          "maxAu": 2.6,
          "avgAu": 2.3
        },
        {
          "oreId": "ore_silicate",
          "oreName": "Silikatgestein",
          "placeId": "loc_belt_silicate_s5",
          "placeName": "LUY-SB",
          "minAu": 1.4,
          "maxAu": 1.9,
          "avgAu": 1.65
        },
        {
          "oreId": "ore_iron_nickel",
          "oreName": "Eisen-Nickel-Erz",
          "placeId": "loc_belt_metal_s5",
          "placeName": "LUY-MB",
          "minAu": 4.5,
          "maxAu": 6,
          "avgAu": 5.25
        }
      ]
    }
  },
  "ships": [
    {
      "id": "hull_starter_utility",
      "name": "Matsushima",
      "role": "starter",
      "price": 43400,
      "packagedVolume": 1500,
      "cargoCapacity": 121,
      "cargoPodCapacity": 0,
      "fuelCapacity": 100,
      "cpu": 38,
      "powergrid": 78,
      "maxVelocityOffset": 0,
      "acceleration": 0,
      "turnRate": 14,
      "turnAcceleration": 10,
      "idleDraw": 8,
      "sensorRange": 250000,
      "signatureRadius": 20,
      "miningYieldBonus": 0,
      "dynamoHullFactor": 1,
      "deflectorHullFactor": 0.3,
      "ablatorCapacity": 1300,
      "structureCapacity": 1300,
      "slots": {
        "high": [
          "S",
          "S"
        ],
        "mid": [
          "S",
          "S"
        ],
        "low": [
          "S",
          "S"
        ],
        "harness": "S",
        "drive": "S"
      },
      "defaultFitting": [
        "mod_drive_1",
        "mod_harness_1",
        "mod_mining_laser_1",
        "mod_smelter_1",
        "mod_battery_1"
      ]
    },
    {
      "id": "hull_rts56",
      "name": "Sicrox Tyr",
      "role": "combat",
      "price": 65000,
      "packagedVolume": 1500,
      "cargoCapacity": 80,
      "cargoPodCapacity": 0,
      "fuelCapacity": 130,
      "cpu": 98,
      "powergrid": 135,
      "maxVelocityOffset": 10,
      "acceleration": 0,
      "turnRate": 25,
      "turnAcceleration": 20,
      "idleDraw": 8,
      "sensorRange": 300000,
      "signatureRadius": 25,
      "miningYieldBonus": 0,
      "dynamoHullFactor": 1.2,
      "deflectorHullFactor": 0.8,
      "ablatorCapacity": 2500,
      "structureCapacity": 2500,
      "slots": {
        "high": [
          "S"
        ],
        "launcher": [
          "S",
          "S"
        ],
        "mid": [
          "S",
          "S"
        ],
        "low": [
          "S",
          "S",
          "S"
        ],
        "harness": "S",
        "drive": "S",
        "ability": "S"
      },
      "defaultFitting": [
        "mod_drive_1",
        "mod_harness_1",
        "mod_battery_1",
        "mod_deflector",
        "mod_decoy_1"
      ]
    },
    {
      "id": "hull_sr6",
      "name": "Vidar Cohort „Maulwurf“",
      "role": "mining",
      "price": 73800,
      "packagedVolume": 2000,
      "cargoCapacity": 200,
      "cargoPodCapacity": 0,
      "fuelCapacity": 150,
      "cpu": 80,
      "powergrid": 120,
      "maxVelocityOffset": -5,
      "acceleration": 0,
      "turnRate": 15,
      "turnAcceleration": 10,
      "idleDraw": 10,
      "sensorRange": 200000,
      "signatureRadius": 40,
      "miningYieldBonus": 0.15,
      "dynamoHullFactor": 0.8,
      "deflectorHullFactor": 0.5,
      "ablatorCapacity": 1000,
      "structureCapacity": 3000,
      "slots": {
        "high": [
          "S",
          "S"
        ],
        "mid": [
          "S",
          "S",
          "S"
        ],
        "low": [
          "S",
          "S"
        ],
        "harness": "M",
        "drive": "S",
        "ability": "S"
      },
      "defaultFitting": [
        "mod_drive_1",
        "mod_harness_m1",
        "mod_battery_1",
        "mod_hide_1"
      ]
    },
    {
      "id": "hull_rts42",
      "name": "HMV Argonaut",
      "role": "hauler",
      "price": 100000,
      "packagedVolume": 2000,
      "cargoCapacity": 2010,
      "cargoPodCapacity": 2000,
      "fuelCapacity": 300,
      "cpu": 75,
      "powergrid": 100,
      "maxVelocityOffset": -25,
      "acceleration": 0,
      "turnRate": 8,
      "turnAcceleration": 5,
      "idleDraw": 15,
      "sensorRange": 250000,
      "signatureRadius": 50,
      "miningYieldBonus": 0,
      "dynamoHullFactor": 0.8,
      "deflectorHullFactor": 1,
      "ablatorCapacity": 800,
      "structureCapacity": 3200,
      "slots": {
        "high": [],
        "mid": [
          "S",
          "S"
        ],
        "low": [
          "S",
          "S",
          "S",
          "S",
          "S"
        ],
        "harness": "S",
        "drive": "S",
        "pod": "S"
      },
      "defaultFitting": [
        "mod_drive_1",
        "mod_harness_1",
        "mod_battery_1",
        "mod_cargo_pod_rts42"
      ]
    },
    {
      "id": "hull_allrounder",
      "name": "Weasel",
      "role": "allround",
      "price": 500000,
      "packagedVolume": 2500,
      "cargoCapacity": 250,
      "cargoPodCapacity": 0,
      "fuelCapacity": 150,
      "cpu": 114,
      "powergrid": 185,
      "maxVelocityOffset": 15,
      "acceleration": 0,
      "turnRate": 12,
      "turnAcceleration": 10,
      "idleDraw": 12,
      "sensorRange": 250000,
      "signatureRadius": 40,
      "miningYieldBonus": 0,
      "dynamoHullFactor": 1.4,
      "deflectorHullFactor": 0.75,
      "ablatorCapacity": 2000,
      "structureCapacity": 2000,
      "slots": {
        "high": [
          "S",
          "S",
          "S"
        ],
        "mid": [
          "S",
          "S",
          "S"
        ],
        "low": [
          "S",
          "S",
          "S"
        ],
        "harness": "M",
        "drive": "S",
        "jump": "S"
      },
      "defaultFitting": [
        "mod_drive_1",
        "mod_harness_m1",
        "mod_mining_laser_1",
        "mod_battery_1"
      ]
    },
    {
      "id": "hull_miner",
      "name": "Armadillo",
      "role": "mining",
      "price": 1475300,
      "packagedVolume": 3500,
      "cargoCapacity": 800,
      "cargoPodCapacity": 0,
      "fuelCapacity": 180,
      "cpu": 102,
      "powergrid": 172,
      "maxVelocityOffset": -30,
      "acceleration": -3,
      "turnRate": 10,
      "turnAcceleration": 7,
      "idleDraw": 12,
      "sensorRange": 250000,
      "signatureRadius": 45,
      "miningYieldBonus": 0.25,
      "dynamoHullFactor": 1,
      "deflectorHullFactor": 0.67,
      "ablatorCapacity": 1500,
      "structureCapacity": 1500,
      "slots": {
        "high": [
          "S",
          "S",
          "S"
        ],
        "mid": [
          "S",
          "S",
          "S"
        ],
        "low": [
          "S",
          "S"
        ],
        "harness": "L",
        "drive": "S",
        "jump": "S"
      },
      "defaultFitting": [
        "mod_drive_1",
        "mod_harness_l1",
        "mod_mining_laser_1",
        "mod_smelter_1",
        "mod_battery_1"
      ]
    },
    {
      "id": "hull_hauler",
      "name": "GX3",
      "role": "hauler",
      "price": 1475300,
      "packagedVolume": 10000,
      "cargoCapacity": 3000,
      "cargoPodCapacity": 0,
      "fuelCapacity": 400,
      "cpu": 95,
      "powergrid": 160,
      "maxVelocityOffset": -50,
      "acceleration": -5,
      "turnRate": 6,
      "turnAcceleration": 4,
      "idleDraw": 18,
      "sensorRange": 250000,
      "signatureRadius": 90,
      "miningYieldBonus": 0,
      "dynamoHullFactor": 1,
      "deflectorHullFactor": 0.8,
      "ablatorCapacity": 1600,
      "structureCapacity": 2000,
      "slots": {
        "high": [],
        "mid": [
          "S",
          "S",
          "S"
        ],
        "low": [
          "S",
          "S",
          "S",
          "S"
        ],
        "harness": "S",
        "drive": "S",
        "jump": "S"
      },
      "defaultFitting": [
        "mod_drive_1",
        "mod_harness_1",
        "mod_battery_1"
      ]
    },
    {
      "id": "hull_combat",
      "name": "Moskva",
      "role": "combat",
      "price": 1475300,
      "packagedVolume": 7200,
      "cargoCapacity": 80,
      "cargoPodCapacity": 0,
      "fuelCapacity": 200,
      "cpu": 141,
      "powergrid": 238,
      "maxVelocityOffset": 20,
      "acceleration": 3,
      "turnRate": 18,
      "turnAcceleration": 14,
      "idleDraw": 14,
      "sensorRange": 300000,
      "signatureRadius": 60,
      "miningYieldBonus": 0,
      "dynamoHullFactor": 1.8,
      "deflectorHullFactor": 1,
      "ablatorCapacity": 3000,
      "structureCapacity": 3000,
      "slots": {
        "high": [
          "S",
          "S",
          "S",
          "S"
        ],
        "mid": [
          "S",
          "S",
          "S"
        ],
        "low": [
          "S",
          "S",
          "S"
        ],
        "harness": "L",
        "drive": "S",
        "jump": "S"
      },
      "defaultFitting": [
        "mod_drive_1",
        "mod_harness_l1",
        "mod_battery_1"
      ]
    },
    {
      "id": "hull_luxus",
      "name": "Märzbach",
      "role": "luxury",
      "price": 9300000,
      "packagedVolume": 1500,
      "cargoCapacity": 60,
      "cargoPodCapacity": 0,
      "fuelCapacity": 120,
      "cpu": 104,
      "powergrid": 166,
      "maxVelocityOffset": 60,
      "acceleration": 6,
      "turnRate": 22,
      "turnAcceleration": 20,
      "idleDraw": 12,
      "sensorRange": 250000,
      "signatureRadius": 30,
      "miningYieldBonus": 0,
      "dynamoHullFactor": 1,
      "deflectorHullFactor": 0.6,
      "ablatorCapacity": 1600,
      "structureCapacity": 1600,
      "slots": {
        "high": [
          "S",
          "S"
        ],
        "mid": [
          "S",
          "S",
          "S"
        ],
        "low": [
          "S",
          "S",
          "S"
        ],
        "harness": "M",
        "drive": "S",
        "jump": "S"
      },
      "defaultFitting": [
        "mod_drive_2",
        "mod_harness_m1",
        "mod_battery_1"
      ]
    }
  ],
  "facilities": {
    "ship_smelter": {
      "id": "ship_smelter",
      "name": "Schmelze an Bord",
      "efficiency": 0.7,
      "durationFactor": 1.5,
      "powerDraw": 60,
      "range": null,
      "fee": 0,
      "lines": 1
    },
    "refinery": {
      "id": "refinery",
      "name": "Raffinerie",
      "efficiency": 0.9,
      "durationFactor": 0.5,
      "powerDraw": 0,
      "range": 10000,
      "fee": 0.1,
      "lines": 3
    },
    "factory": {
      "id": "factory",
      "name": "Fabrik",
      "efficiency": 1,
      "durationFactor": 1,
      "powerDraw": 0,
      "range": null,
      "fee": 0,
      "lines": 3
    },
    "lab": {
      "id": "lab",
      "name": "Labor",
      "efficiency": 1,
      "durationFactor": 1,
      "powerDraw": 0,
      "range": null,
      "fee": 0,
      "lines": 3
    },
    "shipyard": {
      "id": "shipyard",
      "name": "Werft-Fertigung",
      "efficiency": 1,
      "durationFactor": 1,
      "powerDraw": 0,
      "range": null,
      "fee": 0,
      "lines": 1
    }
  },
  "items": {
    "credits": {
      "id": "credits",
      "name": "Credits",
      "group": "Geld",
      "category": "currency",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "ore_silicate": {
      "id": "ore_silicate",
      "name": "Silikatgestein",
      "group": "Rohstoffe/Erze",
      "category": "ore",
      "ore": "Silikatgestein",
      "volume": 1,
      "mass": 2500,
      "basePrice": 60,
      "targetStock": 2000,
      "maxStock": 10000,
      "coreDepth": 12,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4",
        "system_4a",
        "system_4b",
        "system_4c",
        "system_5"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "ore_iron_nickel": {
      "id": "ore_iron_nickel",
      "name": "Eisen-Nickel-Erz",
      "group": "Rohstoffe/Erze",
      "category": "ore",
      "ore": "Eisen-Nickel-Erz",
      "volume": 1,
      "mass": 5000,
      "basePrice": 100,
      "targetStock": 1000,
      "maxStock": 6000,
      "coreDepth": 12,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4",
        "system_4a",
        "system_4b",
        "system_4c",
        "system_5"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "ore_carbonaceous": {
      "id": "ore_carbonaceous",
      "name": "Kohlenstoff-Chondrit",
      "group": "Rohstoffe/Erze",
      "category": "ore",
      "ore": "Kohlenstoff-Chondrit",
      "volume": 1,
      "mass": 2000,
      "basePrice": 70,
      "targetStock": 1000,
      "maxStock": 6000,
      "coreDepth": 12,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4",
        "system_4a",
        "system_4b",
        "system_4c",
        "system_5"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "ore_comet_ice": {
      "id": "ore_comet_ice",
      "name": "Kometeneis",
      "group": "Rohstoffe/Erze",
      "category": "ore",
      "ore": "Kometeneis",
      "volume": 1,
      "mass": 900,
      "basePrice": 50,
      "targetStock": 1000,
      "maxStock": 6000,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "ore_helium3_ice": {
      "id": "ore_helium3_ice",
      "name": "Helium-3-Eis",
      "group": "Rohstoffe/Erze",
      "category": "ore",
      "ore": "Helium-3-Eis",
      "volume": 1,
      "mass": 900,
      "basePrice": 150,
      "targetStock": 500,
      "maxStock": 3000,
      "coreDepth": 1,
      "originSystems": [
        "system_3"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mat_silicon": {
      "id": "mat_silicon",
      "name": "Silizium",
      "group": "Materialien",
      "category": "material",
      "ore": null,
      "volume": 0.4,
      "mass": 930,
      "basePrice": 200,
      "targetStock": 300,
      "maxStock": 2000,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4",
        "system_4a",
        "system_4b",
        "system_4c",
        "system_5"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mat_oxygen": {
      "id": "mat_oxygen",
      "name": "Sauerstoff",
      "group": "Materialien",
      "category": "material",
      "ore": null,
      "volume": 0.5,
      "mass": 570,
      "basePrice": 90,
      "targetStock": 400,
      "maxStock": 3000,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4",
        "system_4a",
        "system_4b",
        "system_4c",
        "system_5"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mat_iron": {
      "id": "mat_iron",
      "name": "Eisen",
      "group": "Materialien",
      "category": "material",
      "ore": null,
      "volume": 0.15,
      "mass": 1180,
      "basePrice": 185,
      "targetStock": 300,
      "maxStock": 2000,
      "coreDepth": 12,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": {
        "system_3": {
          "markup": 0.352,
          "target_stock": 7440,
          "start_stock": 300,
          "consumed_only": true,
          "consumption_per_day": 5357,
          "players_per_supplier": 5
        },
        "system_4": {
          "markup": 0.828,
          "target_stock": 10140,
          "consumption_per_day": 5357,
          "players_per_supplier": 5,
          "max_stock": 28740
        }
      },
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mat_nickel": {
      "id": "mat_nickel",
      "name": "Nickel",
      "group": "Materialien",
      "category": "material",
      "ore": null,
      "volume": 0.15,
      "mass": 1330,
      "basePrice": 370,
      "targetStock": 100,
      "maxStock": 800,
      "coreDepth": 12,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": {
        "system_3": {
          "markup": 0.352,
          "target_stock": 3680,
          "start_stock": 100,
          "consumed_only": true,
          "consumption_per_day": 1500,
          "players_per_supplier": 5
        },
        "system_4": {
          "markup": 0.828,
          "target_stock": 3100,
          "consumption_per_day": 1500,
          "players_per_supplier": 5,
          "max_stock": 12060
        }
      },
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mat_carbon": {
      "id": "mat_carbon",
      "name": "Kohlenstoff",
      "group": "Materialien",
      "category": "material",
      "ore": null,
      "volume": 0.45,
      "mass": 1000,
      "basePrice": 220,
      "targetStock": 300,
      "maxStock": 2000,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4",
        "system_4a",
        "system_4b",
        "system_4c",
        "system_5"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mat_water": {
      "id": "mat_water",
      "name": "Wasser",
      "group": "Materialien",
      "category": "material",
      "ore": null,
      "volume": 1,
      "mass": 1000,
      "basePrice": 120,
      "targetStock": 300,
      "maxStock": 3000,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mat_deuterium": {
      "id": "mat_deuterium",
      "name": "Deuterium",
      "group": "Materialien",
      "category": "material",
      "ore": null,
      "volume": 0.2,
      "mass": 30,
      "basePrice": 2700,
      "targetStock": 200,
      "maxStock": 2000,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": {
        "system_1": {
          "markup": 0.352,
          "target_stock": 1070,
          "consumption_per_day": 200
        },
        "system_1b": {
          "markup": 0.352,
          "target_stock": 1070,
          "consumption_per_day": 200
        },
        "system_3": {
          "markup": 0.352,
          "target_stock": 1070,
          "consumption_per_day": 200
        }
      },
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mat_helium3": {
      "id": "mat_helium3",
      "name": "Helium-3",
      "group": "Materialien",
      "category": "material",
      "ore": null,
      "volume": 0.2,
      "mass": 25,
      "basePrice": 2500,
      "targetStock": 50,
      "maxStock": 400,
      "coreDepth": 1,
      "originSystems": [
        "system_3"
      ],
      "originGood": false,
      "marketOverrides": {
        "system_1": {
          "markup": 0.828,
          "target_stock": 440,
          "consumption_per_day": 216,
          "max_stock": 1200
        },
        "system_1b": {
          "markup": 0.828,
          "target_stock": 440,
          "consumption_per_day": 216,
          "max_stock": 1200
        },
        "system_2": {
          "markup": 0.352,
          "target_stock": 1160,
          "consumption_per_day": 216
        },
        "system_4a": {
          "markup": 0.352,
          "target_stock": 1160,
          "consumption_per_day": 216
        }
      },
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mat_aluminium": {
      "id": "mat_aluminium",
      "name": "Aluminium",
      "group": "Materialien",
      "category": "material",
      "ore": null,
      "volume": 0.2,
      "mass": 540,
      "basePrice": 240,
      "targetStock": 200,
      "maxStock": 2000,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": {
        "system_3": {
          "markup": 0.352,
          "target_stock": 5770,
          "start_stock": 200,
          "consumed_only": true,
          "consumption_per_day": 714,
          "players_per_supplier": 5
        },
        "system_4": {
          "markup": 0.828,
          "target_stock": 2300,
          "consumption_per_day": 714,
          "players_per_supplier": 5,
          "max_stock": 7990
        }
      },
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mat_sulfur": {
      "id": "mat_sulfur",
      "name": "Schwefel",
      "group": "Materialien",
      "category": "material",
      "ore": null,
      "volume": 0.3,
      "mass": 621,
      "basePrice": 85,
      "targetStock": 200,
      "maxStock": 2000,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4",
        "system_4a",
        "system_4b",
        "system_4c",
        "system_5"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mat_slag": {
      "id": "mat_slag",
      "name": "Schlacke",
      "group": "Materialien",
      "category": "material",
      "ore": null,
      "volume": 0.3,
      "mass": 800,
      "basePrice": 20,
      "targetStock": 500,
      "maxStock": 5000,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "part_focus_lens": {
      "id": "part_focus_lens",
      "name": "Fokuslinse",
      "group": "Bauteile",
      "category": "product",
      "ore": null,
      "volume": 0.05,
      "mass": 2,
      "basePrice": 580,
      "targetStock": 30,
      "maxStock": 200,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4",
        "system_4a",
        "system_4b",
        "system_4c",
        "system_5"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 5,
      "lensCycles": 10,
      "lensYield": 1,
      "booster": null
    },
    "part_focus_lens_hard": {
      "id": "part_focus_lens_hard",
      "name": "Harte Fokuslinse",
      "group": "Bauteile",
      "category": "product",
      "ore": null,
      "volume": 0.05,
      "mass": 3,
      "basePrice": 665,
      "targetStock": 40,
      "maxStock": 300,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 5,
      "lensCycles": 30,
      "lensYield": 1,
      "booster": null
    },
    "part_focus_lens_precision": {
      "id": "part_focus_lens_precision",
      "name": "Präzisionslinse",
      "group": "Bauteile",
      "category": "product",
      "ore": null,
      "volume": 0.05,
      "mass": 2,
      "basePrice": 865,
      "targetStock": 40,
      "maxStock": 300,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 5,
      "lensCycles": 8,
      "lensYield": 1.35,
      "booster": null
    },
    "part_circuits": {
      "id": "part_circuits",
      "name": "Schaltkreise",
      "group": "Bauteile",
      "category": "product",
      "ore": null,
      "volume": 0.1,
      "mass": 5,
      "basePrice": 795,
      "targetStock": 40,
      "maxStock": 300,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 5,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "part_conductors": {
      "id": "part_conductors",
      "name": "Leiterkabel",
      "group": "Bauteile",
      "category": "product",
      "ore": null,
      "volume": 0.2,
      "mass": 40,
      "basePrice": 370,
      "targetStock": 60,
      "maxStock": 400,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 5,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "part_cells": {
      "id": "part_cells",
      "name": "Speicherzellen",
      "group": "Bauteile",
      "category": "product",
      "ore": null,
      "volume": 0.2,
      "mass": 30,
      "basePrice": 870,
      "targetStock": 40,
      "maxStock": 300,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 5,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "part_photocells": {
      "id": "part_photocells",
      "name": "Photozellen",
      "group": "Bauteile",
      "category": "product",
      "ore": null,
      "volume": 0.2,
      "mass": 10,
      "basePrice": 530,
      "targetStock": 40,
      "maxStock": 300,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 5,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "part_structure_plates": {
      "id": "part_structure_plates",
      "name": "Strukturplatten",
      "group": "Bauteile",
      "category": "product",
      "ore": null,
      "volume": 0.5,
      "mass": 120,
      "basePrice": 425,
      "targetStock": 60,
      "maxStock": 400,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 5,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "part_girders": {
      "id": "part_girders",
      "name": "Träger",
      "group": "Bauteile",
      "category": "product",
      "ore": null,
      "volume": 0.6,
      "mass": 150,
      "basePrice": 840,
      "targetStock": 40,
      "maxStock": 300,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 5,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "part_nozzles": {
      "id": "part_nozzles",
      "name": "Düsen",
      "group": "Bauteile",
      "category": "product",
      "ore": null,
      "volume": 0.3,
      "mass": 45,
      "basePrice": 960,
      "targetStock": 30,
      "maxStock": 200,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 5,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "part_coils": {
      "id": "part_coils",
      "name": "Spulen",
      "group": "Bauteile",
      "category": "product",
      "ore": null,
      "volume": 0.2,
      "mass": 35,
      "basePrice": 850,
      "targetStock": 40,
      "maxStock": 300,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 5,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "part_barrels": {
      "id": "part_barrels",
      "name": "Läufe",
      "group": "Bauteile",
      "category": "product",
      "ore": null,
      "volume": 0.4,
      "mass": 90,
      "basePrice": 1480,
      "targetStock": 30,
      "maxStock": 200,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 5,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "part_emitters": {
      "id": "part_emitters",
      "name": "Emitter",
      "group": "Bauteile",
      "category": "product",
      "ore": null,
      "volume": 0.2,
      "mass": 15,
      "basePrice": 3450,
      "targetStock": 40,
      "maxStock": 300,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 5,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "asm_drive_core": {
      "id": "asm_drive_core",
      "name": "Antriebskern",
      "group": "Baugruppen",
      "category": "assembly",
      "ore": null,
      "volume": 1,
      "mass": 120,
      "basePrice": 3450,
      "targetStock": 20,
      "maxStock": 150,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "asm_control_unit": {
      "id": "asm_control_unit",
      "name": "Steuereinheit",
      "group": "Baugruppen",
      "category": "assembly",
      "ore": null,
      "volume": 0.5,
      "mass": 25,
      "basePrice": 1850,
      "targetStock": 20,
      "maxStock": 150,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "asm_power_block": {
      "id": "asm_power_block",
      "name": "Energieblock",
      "group": "Baugruppen",
      "category": "assembly",
      "ore": null,
      "volume": 0.8,
      "mass": 70,
      "basePrice": 2200,
      "targetStock": 20,
      "maxStock": 150,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "asm_hull_segment": {
      "id": "asm_hull_segment",
      "name": "Rumpfsegment",
      "group": "Baugruppen",
      "category": "assembly",
      "ore": null,
      "volume": 4,
      "mass": 1100,
      "basePrice": 4750,
      "targetStock": 20,
      "maxStock": 150,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "fuel_co_o2": {
      "id": "fuel_co_o2",
      "name": "Treibstoff (CO/O₂)",
      "group": "Treibstoff und Verbrauch/Treibstoff",
      "category": "product",
      "ore": null,
      "volume": 0.1,
      "mass": 100,
      "basePrice": 100,
      "targetStock": 400,
      "maxStock": 3000,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "energy": {
      "id": "energy",
      "name": "Energie",
      "group": "Treibstoff und Verbrauch/Treibstoff",
      "category": "product",
      "ore": null,
      "volume": 0.25,
      "mass": 112.5,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "fuel_jump_tank": {
      "id": "fuel_jump_tank",
      "name": "Sprungtank, gefüllt",
      "group": "Treibstoff und Verbrauch/Treibstoff",
      "category": "product",
      "ore": null,
      "volume": 3.3,
      "mass": 700,
      "basePrice": 16417,
      "targetStock": 60,
      "maxStock": 360,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": true,
      "notBought": true,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "part_jump_tank": {
      "id": "part_jump_tank",
      "name": "Sprungtank",
      "group": "Treibstoff und Verbrauch/Treibstoff",
      "category": "product",
      "ore": null,
      "volume": 3.3,
      "mass": 667,
      "basePrice": 933,
      "targetStock": 60,
      "maxStock": 360,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "ammo_rail_slug_1": {
      "id": "ammo_rail_slug_1",
      "name": "Geschosse (Eisenkern)",
      "group": "Treibstoff und Verbrauch/Munition",
      "category": "product",
      "ore": null,
      "volume": 0.01,
      "mass": 2,
      "basePrice": 15,
      "targetStock": 1000,
      "maxStock": 10000,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": {
        "system_4": {
          "markup": 0.42,
          "target_stock": 204730,
          "consumption_per_day": 36018
        }
      },
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 100,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "missile_antimatter_1": {
      "id": "missile_antimatter_1",
      "name": "Falke",
      "group": "Treibstoff und Verbrauch/Munition",
      "category": "product",
      "ore": null,
      "volume": 0.5,
      "mass": 40,
      "basePrice": 250,
      "targetStock": 1000,
      "maxStock": 10000,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 100,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "part_hull_repair": {
      "id": "part_hull_repair",
      "name": "Strukturpaste",
      "group": "Treibstoff und Verbrauch/Reparatur",
      "category": "product",
      "ore": null,
      "volume": 2,
      "mass": 500,
      "basePrice": 490,
      "targetStock": 40,
      "maxStock": 300,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "consumable_nanite_paste": {
      "id": "consumable_nanite_paste",
      "name": "Naniten-Paste",
      "group": "Treibstoff und Verbrauch/Reparatur",
      "category": "product",
      "ore": null,
      "volume": 0.5,
      "mass": 30,
      "basePrice": 980,
      "targetStock": 60,
      "maxStock": 400,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": {
        "system_4": {
          "markup": 0.491,
          "target_stock": 3850,
          "consumption_per_day": 551
        }
      },
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_ion_cannon_1": {
      "id": "mod_ion_cannon_1",
      "name": "Ionenkanone I",
      "group": "Module/High",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 30000,
      "targetStock": 2,
      "maxStock": 15,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_ion_cannon_2": {
      "id": "mod_ion_cannon_2",
      "name": "Ionenkanone II",
      "group": "Module/High",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 82000,
      "targetStock": 2,
      "maxStock": 15,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_ion_cannon_long": {
      "id": "mod_ion_cannon_long",
      "name": "Langrohr-Ionenkanone",
      "group": "Module/High",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 159500,
      "targetStock": 1,
      "maxStock": 5,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_railgun_1": {
      "id": "mod_railgun_1",
      "name": "Railgun I",
      "group": "Module/High",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 30500,
      "targetStock": 2,
      "maxStock": 15,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_railgun_2": {
      "id": "mod_railgun_2",
      "name": "Railgun II",
      "group": "Module/High",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 83000,
      "targetStock": 2,
      "maxStock": 15,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_antimatter_launcher_1": {
      "id": "mod_antimatter_launcher_1",
      "name": "AM-Raketenwerfer I",
      "group": "Module/High",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 30500,
      "targetStock": 2,
      "maxStock": 15,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_antimatter_launcher_2": {
      "id": "mod_antimatter_launcher_2",
      "name": "AM-Raketenwerfer II",
      "group": "Module/High",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 78500,
      "targetStock": 2,
      "maxStock": 15,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_mining_laser_1": {
      "id": "mod_mining_laser_1",
      "name": "Bergbaulaser I",
      "group": "Module/High",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 13500,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_mining_laser_2": {
      "id": "mod_mining_laser_2",
      "name": "Bergbaulaser II",
      "group": "Module/High",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 80000,
      "targetStock": 2,
      "maxStock": 15,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_scrap_cutter": {
      "id": "mod_scrap_cutter",
      "name": "Schrottschneider",
      "group": "Module/High",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 18000,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_warp_rescue_1": {
      "id": "mod_warp_rescue_1",
      "name": "Warp-Reparaturmodul",
      "group": "Module/High",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 20000,
      "targetStock": 2,
      "maxStock": 15,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_smelter_1": {
      "id": "mod_smelter_1",
      "name": "Schmelze an Bord I",
      "group": "Module/Mid",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 13500,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_solar_1": {
      "id": "mod_solar_1",
      "name": "Solarzelle I",
      "group": "Module/Mid",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 15500,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_deflector": {
      "id": "mod_deflector",
      "name": "Deflektor-Modul I",
      "group": "Module/Mid",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 52000,
      "targetStock": 2,
      "maxStock": 15,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_deflector_2": {
      "id": "mod_deflector_2",
      "name": "Deflektor-Modul II",
      "group": "Module/Mid",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 221500,
      "targetStock": 1,
      "maxStock": 5,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_deflector_booster_1": {
      "id": "mod_deflector_booster_1",
      "name": "Deflektorverstärker I",
      "group": "Module/Mid",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 25500,
      "targetStock": 2,
      "maxStock": 15,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_deflector_booster_2": {
      "id": "mod_deflector_booster_2",
      "name": "Deflektorverstärker II",
      "group": "Module/Mid",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 191000,
      "targetStock": 1,
      "maxStock": 5,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_deflector_recharger": {
      "id": "mod_deflector_recharger",
      "name": "Deflektor-Nachlader",
      "group": "Module/Mid",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 220500,
      "targetStock": 1,
      "maxStock": 5,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_nanite_repair": {
      "id": "mod_nanite_repair",
      "name": "Nanitenreparatur",
      "group": "Module/Mid",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 11500,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_tracking_computer": {
      "id": "mod_tracking_computer",
      "name": "Nachführrechner",
      "group": "Module/Mid",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 11000,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_targeting_computer": {
      "id": "mod_targeting_computer",
      "name": "Zielrechner",
      "group": "Module/Mid",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 11000,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_alignment_aid": {
      "id": "mod_alignment_aid",
      "name": "Ausrichthilfe",
      "group": "Module/Mid",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 11000,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_afterburner": {
      "id": "mod_afterburner",
      "name": "Nachbrenner",
      "group": "Module/Mid",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 14000,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_warp_disruptor_1": {
      "id": "mod_warp_disruptor_1",
      "name": "Warp-Störer I",
      "group": "Module/Mid",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 11500,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_warp_disruptor_2": {
      "id": "mod_warp_disruptor_2",
      "name": "Warp-Störer II",
      "group": "Module/Mid",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 156500,
      "targetStock": 1,
      "maxStock": 5,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_deflector_hardener": {
      "id": "mod_deflector_hardener",
      "name": "Deflektor-Härter",
      "group": "Module/Mid",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 31000,
      "targetStock": 2,
      "maxStock": 15,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_stasis_web": {
      "id": "mod_stasis_web",
      "name": "Stasis-Netz",
      "group": "Module/Mid",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 9850,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_target_painter": {
      "id": "mod_target_painter",
      "name": "Zielmarkierer",
      "group": "Module/Mid",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 7700,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_collector_large": {
      "id": "mod_collector_large",
      "name": "Großer Sammler",
      "group": "Module/Mid",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 10500,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_battery_1": {
      "id": "mod_battery_1",
      "name": "Batterie I",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 13500,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_battery_2": {
      "id": "mod_battery_2",
      "name": "Batterie II",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 80000,
      "targetStock": 2,
      "maxStock": 15,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_armor_plate_1": {
      "id": "mod_armor_plate_1",
      "name": "Panzerplatte I",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 18000,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": {
        "system_4": {
          "markup": 0.42,
          "target_stock": 190,
          "consumption_per_day": 30
        }
      },
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_armor_plate_2": {
      "id": "mod_armor_plate_2",
      "name": "Panzerplatte II",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 85500,
      "targetStock": 2,
      "maxStock": 15,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_resist_ion_1": {
      "id": "mod_resist_ion_1",
      "name": "Resistenzbeschichtung Ionen I",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 34500,
      "targetStock": 2,
      "maxStock": 15,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_resist_ion_2": {
      "id": "mod_resist_ion_2",
      "name": "Resistenzbeschichtung Ionen II",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 228500,
      "targetStock": 1,
      "maxStock": 5,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_resist_ballistic_1": {
      "id": "mod_resist_ballistic_1",
      "name": "Resistenzbeschichtung Ballistik I",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 14000,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_resist_ballistic_2": {
      "id": "mod_resist_ballistic_2",
      "name": "Resistenzbeschichtung Ballistik II",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 77000,
      "targetStock": 2,
      "maxStock": 15,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_resist_antimatter_1": {
      "id": "mod_resist_antimatter_1",
      "name": "Resistenzbeschichtung Antimaterie I",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 12500,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_resist_antimatter_2": {
      "id": "mod_resist_antimatter_2",
      "name": "Resistenzbeschichtung Antimaterie II",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 73000,
      "targetStock": 2,
      "maxStock": 15,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_deflector_relay": {
      "id": "mod_deflector_relay",
      "name": "Deflektor-Taktgeber",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 20500,
      "targetStock": 2,
      "maxStock": 15,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_structure_reinforcement": {
      "id": "mod_structure_reinforcement",
      "name": "Strukturverstärkung",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 14500,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_overdrive": {
      "id": "mod_overdrive",
      "name": "Schubverstärker",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 14000,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_nanofiber": {
      "id": "mod_nanofiber",
      "name": "Leichtbaustreben",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 15500,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_dynamo_regulator": {
      "id": "mod_dynamo_regulator",
      "name": "Dynamo-Regler",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 9450,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_mining_upgrade": {
      "id": "mod_mining_upgrade",
      "name": "Abbauverstärker",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 9300,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_rail_stabilizer": {
      "id": "mod_rail_stabilizer",
      "name": "Railgun-Stabilisator",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 13000,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_ion_focuser": {
      "id": "mod_ion_focuser",
      "name": "Ionenfokussierer",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 7800,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_missile_guidance": {
      "id": "mod_missile_guidance",
      "name": "Raketenlenkung",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 10500,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_range_amplifier": {
      "id": "mod_range_amplifier",
      "name": "Reichweitenverstärker",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 8800,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_cargo_expander_1": {
      "id": "mod_cargo_expander_1",
      "name": "Frachtraumerweiterung I",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 13500,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_cargo_expander_2": {
      "id": "mod_cargo_expander_2",
      "name": "Frachtraumerweiterung II",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 80000,
      "targetStock": 2,
      "maxStock": 15,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_power_amplifier": {
      "id": "mod_power_amplifier",
      "name": "Energieverstärker",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 6550,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_weapon_amplifier": {
      "id": "mod_weapon_amplifier",
      "name": "Waffenverstärker",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 8650,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_heat_sink_1": {
      "id": "mod_heat_sink_1",
      "name": "Kühlkörper I",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 12500,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_heat_sink_2": {
      "id": "mod_heat_sink_2",
      "name": "Kühlkörper II",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 142500,
      "targetStock": 1,
      "maxStock": 5,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_warp_stabilizer": {
      "id": "mod_warp_stabilizer",
      "name": "Warp-Stabilisator",
      "group": "Module/Low",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 13000,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_drive_1": {
      "id": "mod_drive_1",
      "name": "Antrieb I",
      "group": "Module/Kern",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 1750,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_drive_2": {
      "id": "mod_drive_2",
      "name": "Antrieb II",
      "group": "Module/Kern",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 80000,
      "targetStock": 2,
      "maxStock": 15,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_jump_drive_1": {
      "id": "mod_jump_drive_1",
      "name": "Sprungantrieb I",
      "group": "Module/Kern",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 113043,
      "targetStock": 1,
      "maxStock": 5,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_decoy_1": {
      "id": "mod_decoy_1",
      "name": "Täuschkörper",
      "group": "Module/Kern",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 8500,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_hide_1": {
      "id": "mod_hide_1",
      "name": "Tarnfeld",
      "group": "Module/Kern",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 9000,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_harness_1": {
      "id": "mod_harness_1",
      "name": "Kabelbaum S I",
      "group": "Module/Kern",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 1100,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_harness_2": {
      "id": "mod_harness_2",
      "name": "Kabelbaum S II",
      "group": "Module/Kern",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 80000,
      "targetStock": 2,
      "maxStock": 15,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_harness_m1": {
      "id": "mod_harness_m1",
      "name": "Kabelbaum M I",
      "group": "Module/Kern",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 19000,
      "targetStock": 5,
      "maxStock": 30,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_harness_m2": {
      "id": "mod_harness_m2",
      "name": "Kabelbaum M II",
      "group": "Module/Kern",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 84000,
      "targetStock": 2,
      "maxStock": 15,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_harness_l1": {
      "id": "mod_harness_l1",
      "name": "Kabelbaum L I",
      "group": "Module/Kern",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 36500,
      "targetStock": 2,
      "maxStock": 15,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_harness_l2": {
      "id": "mod_harness_l2",
      "name": "Kabelbaum L II",
      "group": "Module/Kern",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 123000,
      "targetStock": 1,
      "maxStock": 5,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "upg_cpu_1": {
      "id": "upg_cpu_1",
      "name": "CPU-Ausbau I",
      "group": "Schiffe/Upgrades",
      "category": "ship",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "upg_cpu_2": {
      "id": "upg_cpu_2",
      "name": "CPU-Ausbau II",
      "group": "Schiffe/Upgrades",
      "category": "ship",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "upg_cpu_3": {
      "id": "upg_cpu_3",
      "name": "CPU-Ausbau III",
      "group": "Schiffe/Upgrades",
      "category": "ship",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "upg_cpu_4": {
      "id": "upg_cpu_4",
      "name": "CPU-Ausbau IV",
      "group": "Schiffe/Upgrades",
      "category": "ship",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "upg_powergrid_1": {
      "id": "upg_powergrid_1",
      "name": "Netz-Ausbau I",
      "group": "Schiffe/Upgrades",
      "category": "ship",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "upg_powergrid_2": {
      "id": "upg_powergrid_2",
      "name": "Netz-Ausbau II",
      "group": "Schiffe/Upgrades",
      "category": "ship",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "upg_powergrid_3": {
      "id": "upg_powergrid_3",
      "name": "Netz-Ausbau III",
      "group": "Schiffe/Upgrades",
      "category": "ship",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "upg_powergrid_4": {
      "id": "upg_powergrid_4",
      "name": "Netz-Ausbau IV",
      "group": "Schiffe/Upgrades",
      "category": "ship",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "upg_cargo_1": {
      "id": "upg_cargo_1",
      "name": "Frachtraum-Ausbau I",
      "group": "Schiffe/Upgrades",
      "category": "ship",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "upg_cargo_2": {
      "id": "upg_cargo_2",
      "name": "Frachtraum-Ausbau II",
      "group": "Schiffe/Upgrades",
      "category": "ship",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "upg_cargo_3": {
      "id": "upg_cargo_3",
      "name": "Frachtraum-Ausbau III",
      "group": "Schiffe/Upgrades",
      "category": "ship",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "upg_cargo_4": {
      "id": "upg_cargo_4",
      "name": "Frachtraum-Ausbau IV",
      "group": "Schiffe/Upgrades",
      "category": "ship",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "upg_hull_1": {
      "id": "upg_hull_1",
      "name": "Schutz-Ausbau I",
      "group": "Schiffe/Upgrades",
      "category": "ship",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "upg_hull_2": {
      "id": "upg_hull_2",
      "name": "Schutz-Ausbau II",
      "group": "Schiffe/Upgrades",
      "category": "ship",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "upg_hull_3": {
      "id": "upg_hull_3",
      "name": "Schutz-Ausbau III",
      "group": "Schiffe/Upgrades",
      "category": "ship",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "upg_hull_4": {
      "id": "upg_hull_4",
      "name": "Schutz-Ausbau IV",
      "group": "Schiffe/Upgrades",
      "category": "ship",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "hull_starter_utility": {
      "id": "hull_starter_utility",
      "name": "Matsushima",
      "group": "Schiffe",
      "category": "ship",
      "ore": null,
      "volume": 1500,
      "mass": 0,
      "basePrice": 43400,
      "targetStock": 1,
      "maxStock": 2,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "hull_miner": {
      "id": "hull_miner",
      "name": "Armadillo",
      "group": "Schiffe",
      "category": "ship",
      "ore": null,
      "volume": 3500,
      "mass": 0,
      "basePrice": 1475300,
      "targetStock": 1,
      "maxStock": 2,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "hull_allrounder": {
      "id": "hull_allrounder",
      "name": "Weasel",
      "group": "Schiffe",
      "category": "ship",
      "ore": null,
      "volume": 2500,
      "mass": 0,
      "basePrice": 500000,
      "targetStock": 1,
      "maxStock": 2,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "hull_combat": {
      "id": "hull_combat",
      "name": "Moskva",
      "group": "Schiffe",
      "category": "ship",
      "ore": null,
      "volume": 7200,
      "mass": 0,
      "basePrice": 1475300,
      "targetStock": 1,
      "maxStock": 2,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "hull_hauler": {
      "id": "hull_hauler",
      "name": "GX3",
      "group": "Schiffe",
      "category": "ship",
      "ore": null,
      "volume": 10000,
      "mass": 0,
      "basePrice": 1475300,
      "targetStock": 1,
      "maxStock": 2,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "hull_luxus": {
      "id": "hull_luxus",
      "name": "Märzbach",
      "group": "Schiffe",
      "category": "ship",
      "ore": null,
      "volume": 1500,
      "mass": 0,
      "basePrice": 9300000,
      "targetStock": 1,
      "maxStock": 2,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "hull_press": {
      "id": "hull_press",
      "name": "Presseschiff",
      "group": "Schiffe",
      "category": "ship",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "hull_dropship_r35": {
      "id": "hull_dropship_r35",
      "name": "Dropship R35",
      "group": "Schiffe",
      "category": "ship",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "hull_rts56": {
      "id": "hull_rts56",
      "name": "Sicrox Tyr",
      "group": "Schiffe",
      "category": "ship",
      "ore": null,
      "volume": 1500,
      "mass": 0,
      "basePrice": 65000,
      "targetStock": 1,
      "maxStock": 2,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "hull_sr6": {
      "id": "hull_sr6",
      "name": "Vidar Cohort „Maulwurf“",
      "group": "Schiffe",
      "category": "ship",
      "ore": null,
      "volume": 2000,
      "mass": 0,
      "basePrice": 73800,
      "targetStock": 1,
      "maxStock": 2,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "hull_rts42": {
      "id": "hull_rts42",
      "name": "HMV Argonaut",
      "group": "Schiffe",
      "category": "ship",
      "ore": null,
      "volume": 2000,
      "mass": 0,
      "basePrice": 100000,
      "targetStock": 1,
      "maxStock": 2,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "mod_cargo_pod_rts42": {
      "id": "mod_cargo_pod_rts42",
      "name": "Frachtkiste",
      "group": "Module/Kern",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 25000,
      "targetStock": 2,
      "maxStock": 15,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "cont_cargo_small": {
      "id": "cont_cargo_small",
      "name": "Frachtcontainer S",
      "group": "Container",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 4500,
      "targetStock": 20,
      "maxStock": 100,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "cont_cargo_medium": {
      "id": "cont_cargo_medium",
      "name": "Frachtcontainer M",
      "group": "Container",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 15000,
      "targetStock": 10,
      "maxStock": 50,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "cont_cargo_large": {
      "id": "cont_cargo_large",
      "name": "Frachtcontainer L",
      "group": "Container",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 40000,
      "targetStock": 5,
      "maxStock": 25,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "cont_secure_small": {
      "id": "cont_secure_small",
      "name": "Sicherheitscontainer S",
      "group": "Container",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 7500,
      "targetStock": 10,
      "maxStock": 50,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "cont_secure_medium": {
      "id": "cont_secure_medium",
      "name": "Sicherheitscontainer M",
      "group": "Container",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 24000,
      "targetStock": 5,
      "maxStock": 25,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "cont_secure_large": {
      "id": "cont_secure_large",
      "name": "Sicherheitscontainer L",
      "group": "Container",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 64000,
      "targetStock": 3,
      "maxStock": 15,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "cont_wreck": {
      "id": "cont_wreck",
      "name": "Wrackcontainer",
      "group": "Container",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "alien_shards": {
      "id": "alien_shards",
      "name": "Alien-Kristallsplitter",
      "group": "Loot/Splitter",
      "category": "product",
      "ore": null,
      "volume": 0.05,
      "mass": 20,
      "basePrice": 100,
      "targetStock": 50,
      "maxStock": 300,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "scrap_raw": {
      "id": "scrap_raw",
      "name": "Rohschrott",
      "group": "Rohstoffe/Schrott",
      "category": "product",
      "ore": null,
      "volume": 1,
      "mass": 1500,
      "basePrice": 57,
      "targetStock": 2000,
      "maxStock": 10000,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "scrap_large": {
      "id": "scrap_large",
      "name": "Großes Schrottteil",
      "group": "Rohstoffe/Schrott",
      "category": "product",
      "ore": null,
      "volume": 2,
      "mass": 4000,
      "basePrice": 400,
      "targetStock": 300,
      "maxStock": 2000,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "alien_crystal": {
      "id": "alien_crystal",
      "name": "Alien-Kristall",
      "group": "Loot/Splitter",
      "category": "product",
      "ore": null,
      "volume": 0.04,
      "mass": 12,
      "basePrice": 1500,
      "targetStock": 50,
      "maxStock": 300,
      "coreDepth": 12,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "alien_metal": {
      "id": "alien_metal",
      "name": "Metallsplitter",
      "group": "Loot/Splitter",
      "category": "product",
      "ore": null,
      "volume": 0.05,
      "mass": 25,
      "basePrice": 175,
      "targetStock": 50,
      "maxStock": 300,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "alien_fragment": {
      "id": "alien_fragment",
      "name": "Alien-Bruchstück",
      "group": "Loot/Splitter",
      "category": "product",
      "ore": null,
      "volume": 0.06,
      "mass": 18,
      "basePrice": 5900,
      "targetStock": 10,
      "maxStock": 100,
      "coreDepth": 12,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "blueprint_deflector_2": {
      "id": "blueprint_deflector_2",
      "name": "Alien-Bauplan Deflektor-Modul II",
      "group": "Loot/Baupläne",
      "category": "product",
      "ore": null,
      "volume": 0.1,
      "mass": 1,
      "basePrice": 50000,
      "targetStock": 3,
      "maxStock": 20,
      "coreDepth": 12,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "blueprint_deflector_booster_2": {
      "id": "blueprint_deflector_booster_2",
      "name": "Alien-Bauplan Deflektorverstärker II",
      "group": "Loot/Baupläne",
      "category": "product",
      "ore": null,
      "volume": 0.1,
      "mass": 1,
      "basePrice": 50000,
      "targetStock": 3,
      "maxStock": 20,
      "coreDepth": 12,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "blueprint_resist_ion_2": {
      "id": "blueprint_resist_ion_2",
      "name": "Alien-Bauplan Resistenzbeschichtung Ionen II",
      "group": "Loot/Baupläne",
      "category": "product",
      "ore": null,
      "volume": 0.1,
      "mass": 1,
      "basePrice": 50000,
      "targetStock": 3,
      "maxStock": 20,
      "coreDepth": 12,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "blueprint_jump_drive": {
      "id": "blueprint_jump_drive",
      "name": "Bauplan Sprungantrieb",
      "group": "Loot/Baupläne",
      "category": "product",
      "ore": null,
      "volume": 0.1,
      "mass": 1,
      "basePrice": 50000,
      "targetStock": 3,
      "maxStock": 20,
      "coreDepth": 12,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "blueprint_luxus": {
      "id": "blueprint_luxus",
      "name": "Bauplan Märzbach",
      "group": "Loot/Baupläne",
      "category": "product",
      "ore": null,
      "volume": 0.1,
      "mass": 1,
      "basePrice": 50000,
      "targetStock": 1,
      "maxStock": 5,
      "coreDepth": 1,
      "originSystems": [
        "system_3"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "blueprint_ion_cannon_long": {
      "id": "blueprint_ion_cannon_long",
      "name": "Bauplan Langrohr-Ionenkanone",
      "group": "Loot/Baupläne",
      "category": "product",
      "ore": null,
      "volume": 0.1,
      "mass": 1,
      "basePrice": 50000,
      "targetStock": 3,
      "maxStock": 20,
      "coreDepth": 12,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "blueprint_warp_disruptor_2": {
      "id": "blueprint_warp_disruptor_2",
      "name": "Bauplan Warp-Störer II",
      "group": "Loot/Baupläne",
      "category": "product",
      "ore": null,
      "volume": 0.1,
      "mass": 1,
      "basePrice": 50000,
      "targetStock": 3,
      "maxStock": 20,
      "coreDepth": 12,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "blueprint_heat_sink_2": {
      "id": "blueprint_heat_sink_2",
      "name": "Bauplan Kühlkörper II",
      "group": "Loot/Baupläne",
      "category": "product",
      "ore": null,
      "volume": 0.1,
      "mass": 1,
      "basePrice": 50000,
      "targetStock": 3,
      "maxStock": 20,
      "coreDepth": 12,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "blueprint_deflector_recharger": {
      "id": "blueprint_deflector_recharger",
      "name": "Bauplan Deflektor-Nachlader",
      "group": "Loot/Baupläne",
      "category": "product",
      "ore": null,
      "volume": 0.1,
      "mass": 1,
      "basePrice": 50000,
      "targetStock": 3,
      "maxStock": 20,
      "coreDepth": 12,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "salvage_damaged_ion_cannon": {
      "id": "salvage_damaged_ion_cannon",
      "name": "Beschädigte Ionenkanone I",
      "group": "Loot/Bergungsgut",
      "category": "product",
      "ore": null,
      "volume": 6,
      "mass": 1400,
      "basePrice": 6000,
      "targetStock": 10,
      "maxStock": 50,
      "coreDepth": 12,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "salvage_wreck_parts": {
      "id": "salvage_wreck_parts",
      "name": "Wrackteile",
      "group": "Loot/Bergungsgut",
      "category": "product",
      "ore": null,
      "volume": 2,
      "mass": 400,
      "basePrice": 2000,
      "targetStock": 50,
      "maxStock": 300,
      "coreDepth": 12,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "xmas_gift": {
      "id": "xmas_gift",
      "name": "Weihnachtspäckchen",
      "group": "Loot/Saison",
      "category": "product",
      "ore": null,
      "volume": 0.5,
      "mass": 2,
      "basePrice": 2117.7,
      "targetStock": 20,
      "maxStock": 100,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "xmas_star": {
      "id": "xmas_star",
      "name": "Funkelstern",
      "group": "Loot/Saison",
      "category": "product",
      "ore": null,
      "volume": 0.05,
      "mass": 0.5,
      "basePrice": 235.3,
      "targetStock": 1,
      "maxStock": 100000,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": true,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "trade_xeno_resonator": {
      "id": "trade_xeno_resonator",
      "name": "Xeno-Resonator",
      "group": "Handelswaren/Alien-Funde",
      "category": "product",
      "ore": null,
      "volume": 0.5,
      "mass": 20,
      "basePrice": 3000,
      "targetStock": 20,
      "maxStock": 100,
      "coreDepth": 12,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "trade_xeno_datacore": {
      "id": "trade_xeno_datacore",
      "name": "Xeno-Datenkern",
      "group": "Handelswaren/Alien-Funde",
      "category": "product",
      "ore": null,
      "volume": 0.3,
      "mass": 10,
      "basePrice": 5000,
      "targetStock": 80,
      "maxStock": 100,
      "coreDepth": 1,
      "originSystems": [
        "system_4"
      ],
      "originGood": true,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "trade_xeno_glyph_plate": {
      "id": "trade_xeno_glyph_plate",
      "name": "Xeno-Glyphenplatte",
      "group": "Handelswaren/Alien-Funde",
      "category": "product",
      "ore": null,
      "volume": 1,
      "mass": 60,
      "basePrice": 4000,
      "targetStock": 20,
      "maxStock": 100,
      "coreDepth": 1,
      "originSystems": [
        "system_4"
      ],
      "originGood": true,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "trade_xeno_capacitor": {
      "id": "trade_xeno_capacitor",
      "name": "Xeno-Kondensator",
      "group": "Handelswaren/Alien-Funde",
      "category": "product",
      "ore": null,
      "volume": 0.5,
      "mass": 30,
      "basePrice": 2500,
      "targetStock": 20,
      "maxStock": 100,
      "coreDepth": 12,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "trade_silent_eye": {
      "id": "trade_silent_eye",
      "name": "Stilles Auge",
      "group": "Handelswaren/Alien-Funde",
      "category": "product",
      "ore": null,
      "volume": 0.3,
      "mass": 15,
      "basePrice": 25000,
      "targetStock": 20,
      "maxStock": 20,
      "coreDepth": 1,
      "originSystems": [
        "system_4"
      ],
      "originGood": true,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "trade_geode": {
      "id": "trade_geode",
      "name": "Kristallgeode",
      "group": "Handelswaren/Fundstücke aus dem Gestein",
      "category": "product",
      "ore": null,
      "volume": 1,
      "mass": 30,
      "basePrice": 2500,
      "targetStock": 20,
      "maxStock": 100,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": true,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "trade_meteoric_iron": {
      "id": "trade_meteoric_iron",
      "name": "Meteoriteneisen",
      "group": "Handelswaren/Fundstücke aus dem Gestein",
      "category": "product",
      "ore": null,
      "volume": 1,
      "mass": 60,
      "basePrice": 3500,
      "targetStock": 20,
      "maxStock": 100,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": true,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "trade_trapped_gas": {
      "id": "trade_trapped_gas",
      "name": "Eingeschlossenes Gas",
      "group": "Handelswaren/Fundstücke aus dem Gestein",
      "category": "product",
      "ore": null,
      "volume": 0.5,
      "mass": 5,
      "basePrice": 3000,
      "targetStock": 20,
      "maxStock": 100,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "trade_stardust_vial": {
      "id": "trade_stardust_vial",
      "name": "Sternenstaub-Phiole",
      "group": "Handelswaren/Fundstücke aus dem Gestein",
      "category": "product",
      "ore": null,
      "volume": 0.2,
      "mass": 1,
      "basePrice": 2000,
      "targetStock": 20,
      "maxStock": 100,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "trade_cargo_data": {
      "id": "trade_cargo_data",
      "name": "Frachtdaten",
      "group": "Handelswaren/Aus gehackten Stationen",
      "category": "product",
      "ore": null,
      "volume": 0.01,
      "mass": 0.1,
      "basePrice": 1176.5,
      "targetStock": 1,
      "maxStock": 100000000,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": true,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "trade_coffee": {
      "id": "trade_coffee",
      "name": "Echter Kaffee",
      "group": "Handelswaren/Nachlass von der Erde",
      "category": "product",
      "ore": null,
      "volume": 0.5,
      "mass": 2,
      "basePrice": 1500,
      "targetStock": 20,
      "maxStock": 100,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "trade_whisky": {
      "id": "trade_whisky",
      "name": "Erd-Whisky",
      "group": "Handelswaren/Nachlass von der Erde",
      "category": "product",
      "ore": null,
      "volume": 1,
      "mass": 3,
      "basePrice": 3000,
      "targetStock": 20,
      "maxStock": 100,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "trade_vinyl": {
      "id": "trade_vinyl",
      "name": "Schallplatte",
      "group": "Handelswaren/Nachlass von der Erde",
      "category": "product",
      "ore": null,
      "volume": 0.3,
      "mass": 0.5,
      "basePrice": 2500,
      "targetStock": 20,
      "maxStock": 100,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "trade_paper_book": {
      "id": "trade_paper_book",
      "name": "Papierbuch",
      "group": "Handelswaren/Nachlass von der Erde",
      "category": "product",
      "ore": null,
      "volume": 0.3,
      "mass": 1,
      "basePrice": 2000,
      "targetStock": 20,
      "maxStock": 100,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "trade_flight_recorder": {
      "id": "trade_flight_recorder",
      "name": "Flugschreiber",
      "group": "Handelswaren/Nachlass von der Erde",
      "category": "product",
      "ore": null,
      "volume": 2,
      "mass": 20,
      "basePrice": 6000,
      "targetStock": 20,
      "maxStock": 100,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "trade_sealed_capsule": {
      "id": "trade_sealed_capsule",
      "name": "Versiegelte Frachtkapsel",
      "group": "Handelswaren/Nachlass von der Erde",
      "category": "product",
      "ore": null,
      "volume": 1,
      "mass": 15,
      "basePrice": 8000,
      "targetStock": 20,
      "maxStock": 100,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "trade_medkit": {
      "id": "trade_medkit",
      "name": "Medizinkiste",
      "group": "Handelswaren/Nachlass von der Erde",
      "category": "product",
      "ore": null,
      "volume": 0.5,
      "mass": 2,
      "basePrice": 1800,
      "targetStock": 20,
      "maxStock": 100,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "trade_seed_vault": {
      "id": "trade_seed_vault",
      "name": "Saatgut-Tresor",
      "group": "Handelswaren/Nachlass von der Erde",
      "category": "product",
      "ore": null,
      "volume": 0.5,
      "mass": 2,
      "basePrice": 2200,
      "targetStock": 20,
      "maxStock": 100,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bld_admin_center": {
      "id": "bld_admin_center",
      "name": "Verwaltungszentrum",
      "group": "Kolonie/Gebäude",
      "category": "product",
      "ore": null,
      "volume": 90.8,
      "mass": 27240,
      "basePrice": 165000,
      "targetStock": 10,
      "maxStock": 50,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": {
        "system_1": {
          "markup": 0.352,
          "target_stock": 20,
          "consumption_per_day": 3
        },
        "system_1b": {
          "markup": 0.352,
          "target_stock": 20,
          "consumption_per_day": 3
        }
      },
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bld_air_dome": {
      "id": "bld_air_dome",
      "name": "Luftkuppel",
      "group": "Kolonie/Gebäude",
      "category": "product",
      "ore": null,
      "volume": 15.1,
      "mass": 4530,
      "basePrice": 27500,
      "targetStock": 10,
      "maxStock": 50,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": {
        "system_1": {
          "markup": 0.352,
          "target_stock": 100,
          "consumption_per_day": 19
        },
        "system_1b": {
          "markup": 0.352,
          "target_stock": 100,
          "consumption_per_day": 19
        }
      },
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bld_clone_center": {
      "id": "bld_clone_center",
      "name": "Klonzentrum",
      "group": "Kolonie/Gebäude",
      "category": "product",
      "ore": null,
      "volume": 90.8,
      "mass": 27240,
      "basePrice": 165000,
      "targetStock": 10,
      "maxStock": 50,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": {
        "system_1": {
          "markup": 0.352,
          "target_stock": 20,
          "consumption_per_day": 3
        },
        "system_1b": {
          "markup": 0.352,
          "target_stock": 20,
          "consumption_per_day": 3
        }
      },
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bld_clone_pod": {
      "id": "bld_clone_pod",
      "name": "Klonkammer",
      "group": "Kolonie/Gebäude",
      "category": "product",
      "ore": null,
      "volume": 22.7,
      "mass": 6810,
      "basePrice": 41200,
      "targetStock": 10,
      "maxStock": 50,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": {
        "system_1": {
          "markup": 0.352,
          "target_stock": 70,
          "consumption_per_day": 13
        },
        "system_1b": {
          "markup": 0.352,
          "target_stock": 70,
          "consumption_per_day": 13
        }
      },
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bld_greenhouse": {
      "id": "bld_greenhouse",
      "name": "Gewächshaus",
      "group": "Kolonie/Gebäude",
      "category": "product",
      "ore": null,
      "volume": 90.8,
      "mass": 27240,
      "basePrice": 165000,
      "targetStock": 10,
      "maxStock": 50,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": {
        "system_1": {
          "markup": 0.352,
          "target_stock": 20,
          "consumption_per_day": 3
        },
        "system_1b": {
          "markup": 0.352,
          "target_stock": 20,
          "consumption_per_day": 3
        }
      },
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bld_insect_farm": {
      "id": "bld_insect_farm",
      "name": "Insektenfarm",
      "group": "Kolonie/Gebäude",
      "category": "product",
      "ore": null,
      "volume": 45.4,
      "mass": 13620,
      "basePrice": 82500,
      "targetStock": 10,
      "maxStock": 50,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": {
        "system_1": {
          "markup": 0.352,
          "target_stock": 30,
          "consumption_per_day": 6
        },
        "system_1b": {
          "markup": 0.352,
          "target_stock": 30,
          "consumption_per_day": 6
        }
      },
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bld_water_pump": {
      "id": "bld_water_pump",
      "name": "Wasserpumpe",
      "group": "Kolonie/Gebäude",
      "category": "product",
      "ore": null,
      "volume": 60.5,
      "mass": 18150,
      "basePrice": 110000,
      "targetStock": 10,
      "maxStock": 50,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": {
        "system_1": {
          "markup": 0.352,
          "target_stock": 20,
          "consumption_per_day": 4
        },
        "system_1b": {
          "markup": 0.352,
          "target_stock": 20,
          "consumption_per_day": 4
        }
      },
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bld_soil_mixer": {
      "id": "bld_soil_mixer",
      "name": "Mischanlage",
      "group": "Kolonie/Gebäude",
      "category": "product",
      "ore": null,
      "volume": 30.3,
      "mass": 9090,
      "basePrice": 55000,
      "targetStock": 10,
      "maxStock": 50,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": {
        "system_1": {
          "markup": 0.352,
          "target_stock": 50,
          "consumption_per_day": 9
        },
        "system_1b": {
          "markup": 0.352,
          "target_stock": 50,
          "consumption_per_day": 9
        }
      },
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bld_mill": {
      "id": "bld_mill",
      "name": "Mühle",
      "group": "Kolonie/Gebäude",
      "category": "product",
      "ore": null,
      "volume": 22.7,
      "mass": 6810,
      "basePrice": 41200,
      "targetStock": 10,
      "maxStock": 50,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": {
        "system_1": {
          "markup": 0.352,
          "target_stock": 70,
          "consumption_per_day": 13
        },
        "system_1b": {
          "markup": 0.352,
          "target_stock": 70,
          "consumption_per_day": 13
        }
      },
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bld_solar_field": {
      "id": "bld_solar_field",
      "name": "Solarfeld",
      "group": "Kolonie/Gebäude",
      "category": "product",
      "ore": null,
      "volume": 22.7,
      "mass": 6810,
      "basePrice": 41200,
      "targetStock": 10,
      "maxStock": 50,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": {
        "system_1": {
          "markup": 0.352,
          "target_stock": 70,
          "consumption_per_day": 13
        },
        "system_1b": {
          "markup": 0.352,
          "target_stock": 70,
          "consumption_per_day": 13
        }
      },
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bld_excavator": {
      "id": "bld_excavator",
      "name": "Abbau-Fahrzeug",
      "group": "Kolonie/Gebäude",
      "category": "product",
      "ore": null,
      "volume": 15.1,
      "mass": 4530,
      "basePrice": 27500,
      "targetStock": 10,
      "maxStock": 50,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": {
        "system_1": {
          "markup": 0.352,
          "target_stock": 100,
          "consumption_per_day": 19
        },
        "system_1b": {
          "markup": 0.352,
          "target_stock": 100,
          "consumption_per_day": 19
        }
      },
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bld_research_station": {
      "id": "bld_research_station",
      "name": "Forschungsstation",
      "group": "Kolonie/Gebäude",
      "category": "product",
      "ore": null,
      "volume": 60.5,
      "mass": 18150,
      "basePrice": 110000,
      "targetStock": 10,
      "maxStock": 50,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": {
        "system_1": {
          "markup": 0.352,
          "target_stock": 20,
          "consumption_per_day": 4
        },
        "system_1b": {
          "markup": 0.352,
          "target_stock": 20,
          "consumption_per_day": 4
        }
      },
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bld_corridor": {
      "id": "bld_corridor",
      "name": "Gangstück",
      "group": "Kolonie/Gangnetz",
      "category": "product",
      "ore": null,
      "volume": 0.4,
      "mass": 120,
      "basePrice": 687,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": {
        "system_1": {
          "markup": 0.352,
          "target_stock": 4180,
          "consumption_per_day": 786
        },
        "system_1b": {
          "markup": 0.352,
          "target_stock": 4180,
          "consumption_per_day": 786
        }
      },
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bld_corridor_hub": {
      "id": "bld_corridor_hub",
      "name": "Gangknoten",
      "group": "Kolonie/Gangnetz",
      "category": "product",
      "ore": null,
      "volume": 3.8,
      "mass": 1140,
      "basePrice": 6870,
      "targetStock": 10,
      "maxStock": 50,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": {
        "system_1": {
          "markup": 0.352,
          "target_stock": 420,
          "consumption_per_day": 78
        },
        "system_1b": {
          "markup": 0.352,
          "target_stock": 420,
          "consumption_per_day": 78
        }
      },
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bio_raw_soil": {
      "id": "bio_raw_soil",
      "name": "Rohboden",
      "group": "Kolonie/Erzeugnisse",
      "category": "product",
      "ore": null,
      "volume": 1,
      "mass": 1500,
      "basePrice": 5,
      "targetStock": 200,
      "maxStock": 2000,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bio_fertilizer": {
      "id": "bio_fertilizer",
      "name": "Dünger",
      "group": "Kolonie/Erzeugnisse",
      "category": "product",
      "ore": null,
      "volume": 0.5,
      "mass": 450,
      "basePrice": 26,
      "targetStock": 200,
      "maxStock": 2000,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bio_humus": {
      "id": "bio_humus",
      "name": "Fruchtbare Erde",
      "group": "Kolonie/Erzeugnisse",
      "category": "product",
      "ore": null,
      "volume": 1,
      "mass": 800,
      "basePrice": 23,
      "targetStock": 200,
      "maxStock": 2000,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bio_hemp": {
      "id": "bio_hemp",
      "name": "Hanf",
      "group": "Kolonie/Erzeugnisse",
      "category": "product",
      "ore": null,
      "volume": 1,
      "mass": 300,
      "basePrice": 189,
      "targetStock": 200,
      "maxStock": 2000,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bio_wheat": {
      "id": "bio_wheat",
      "name": "Weizen",
      "group": "Kolonie/Erzeugnisse",
      "category": "product",
      "ore": null,
      "volume": 0.5,
      "mass": 380,
      "basePrice": 216,
      "targetStock": 200,
      "maxStock": 2000,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bio_herb": {
      "id": "bio_herb",
      "name": "Heilkraut",
      "group": "Kolonie/Erzeugnisse",
      "category": "product",
      "ore": null,
      "volume": 0.5,
      "mass": 100,
      "basePrice": 321,
      "targetStock": 200,
      "maxStock": 2000,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bio_wheat_grist": {
      "id": "bio_wheat_grist",
      "name": "Weizenschrot",
      "group": "Kolonie/Erzeugnisse",
      "category": "product",
      "ore": null,
      "volume": 0.5,
      "mass": 300,
      "basePrice": 261,
      "targetStock": 200,
      "maxStock": 2000,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bio_plant_waste": {
      "id": "bio_plant_waste",
      "name": "Pflanzenreste",
      "group": "Kolonie/Erzeugnisse",
      "category": "product",
      "ore": null,
      "volume": 1,
      "mass": 250,
      "basePrice": 33,
      "targetStock": 200,
      "maxStock": 2000,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bio_protein": {
      "id": "bio_protein",
      "name": "Protein",
      "group": "Kolonie/Erzeugnisse",
      "category": "product",
      "ore": null,
      "volume": 0.2,
      "mass": 200,
      "basePrice": 68,
      "targetStock": 30,
      "maxStock": 300,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bio_seed_hemp": {
      "id": "bio_seed_hemp",
      "name": "Hanfsamen",
      "group": "Kolonie/Saatgut",
      "category": "product",
      "ore": null,
      "volume": 0.02,
      "mass": 12,
      "basePrice": 568,
      "targetStock": 200,
      "maxStock": 2000,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bio_seed_wheat": {
      "id": "bio_seed_wheat",
      "name": "Weizensaat",
      "group": "Kolonie/Saatgut",
      "category": "product",
      "ore": null,
      "volume": 0.02,
      "mass": 15,
      "basePrice": 648,
      "targetStock": 200,
      "maxStock": 2000,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bio_seed_herb": {
      "id": "bio_seed_herb",
      "name": "Heilkrautsamen",
      "group": "Kolonie/Saatgut",
      "category": "product",
      "ore": null,
      "volume": 0.02,
      "mass": 10,
      "basePrice": 964,
      "targetStock": 200,
      "maxStock": 2000,
      "coreDepth": 1,
      "originSystems": [
        "system_1",
        "system_1b",
        "system_2",
        "system_3",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 10,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bio_clone_culture": {
      "id": "bio_clone_culture",
      "name": "Biomasse-Startkultur",
      "group": "Kolonie/Erzeugnisse",
      "category": "product",
      "ore": null,
      "volume": 0.2,
      "mass": 150,
      "basePrice": 2200,
      "targetStock": 200,
      "maxStock": 2000,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bio_clone": {
      "id": "bio_clone",
      "name": "Arbeitsklon",
      "group": "Kolonie/Erzeugnisse",
      "category": "product",
      "ore": null,
      "volume": 2,
      "mass": 400,
      "basePrice": 68,
      "targetStock": 200,
      "maxStock": 2000,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "bio_stim_mining": {
      "id": "bio_stim_mining",
      "name": "Bergbau-Booster",
      "group": "Kolonie/Booster",
      "category": "product",
      "ore": null,
      "volume": 0.01,
      "mass": 1,
      "basePrice": 5730,
      "targetStock": 20,
      "maxStock": 100,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": {
        "minutes": 30,
        "attributes": {
          "mining_yield_bonus": 0.05
        }
      }
    },
    "bio_stim_attack": {
      "id": "bio_stim_attack",
      "name": "Angriffs-Booster",
      "group": "Kolonie/Booster",
      "category": "product",
      "ore": null,
      "volume": 0.01,
      "mass": 1,
      "basePrice": 5730,
      "targetStock": 20,
      "maxStock": 100,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": {
        "system_4": {
          "markup": 1.471,
          "target_stock": 100,
          "consumption_per_day": 94,
          "max_stock": 430
        }
      },
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": {
        "minutes": 30,
        "attributes": {
          "weapon_damage_bonus": 0.05
        }
      }
    },
    "bio_stim_defense": {
      "id": "bio_stim_defense",
      "name": "Abwehr-Booster",
      "group": "Kolonie/Booster",
      "category": "product",
      "ore": null,
      "volume": 0.01,
      "mass": 1,
      "basePrice": 5730,
      "targetStock": 20,
      "maxStock": 100,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": {
        "system_4": {
          "markup": 1.471,
          "target_stock": 100,
          "consumption_per_day": 94,
          "max_stock": 430
        }
      },
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": {
        "minutes": 30,
        "attributes": {
          "deflector_capacity_bonus": 0.0925,
          "ablator_capacity_bonus": 0.0925
        }
      }
    },
    "bio_stim_flight": {
      "id": "bio_stim_flight",
      "name": "Flug-Booster",
      "group": "Kolonie/Booster",
      "category": "product",
      "ore": null,
      "volume": 0.01,
      "mass": 1,
      "basePrice": 5730,
      "targetStock": 20,
      "maxStock": 100,
      "coreDepth": 1,
      "originSystems": [
        "system_2",
        "system_4a"
      ],
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": {
        "minutes": 30,
        "attributes": {
          "max_velocity_bonus": 0.025,
          "turn_rate_bonus": 0.05,
          "turn_acceleration_bonus": 0.05
        }
      }
    },
    "award_alpha_pioneer": {
      "id": "award_alpha_pioneer",
      "name": "Alpha-Pionier",
      "group": "Mission Patches",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "award_xmas_2026_gift": {
      "id": "award_xmas_2026_gift",
      "name": "Päckchenfinder 2026",
      "group": "Mission Patches",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "award_xmas_2026_most_gifts": {
      "id": "award_xmas_2026_most_gifts",
      "name": "Päckchen-Rekord 2026",
      "group": "Mission Patches",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "award_burps_top": {
      "id": "award_burps_top",
      "name": "Burps-Spitzenplatz",
      "group": "Mission Patches",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "award_battle_luyten_2026": {
      "id": "award_battle_luyten_2026",
      "name": "Schlacht um Luytens Stern",
      "group": "Mission Patches",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "award_battle_luyten_2026_kills_gold": {
      "id": "award_battle_luyten_2026_kills_gold",
      "name": "Schlacht um Luytens Stern: Abschüsse (Gold)",
      "group": "Medaillen",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "award_battle_luyten_2026_kills_silver": {
      "id": "award_battle_luyten_2026_kills_silver",
      "name": "Schlacht um Luytens Stern: Abschüsse (Silber)",
      "group": "Medaillen",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "award_battle_luyten_2026_kills_bronze": {
      "id": "award_battle_luyten_2026_kills_bronze",
      "name": "Schlacht um Luytens Stern: Abschüsse (Bronze)",
      "group": "Medaillen",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "award_battle_luyten_2026_damage_dealt_gold": {
      "id": "award_battle_luyten_2026_damage_dealt_gold",
      "name": "Schlacht um Luytens Stern: Ausgeteilter Schaden (Gold)",
      "group": "Medaillen",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "award_battle_luyten_2026_damage_dealt_silver": {
      "id": "award_battle_luyten_2026_damage_dealt_silver",
      "name": "Schlacht um Luytens Stern: Ausgeteilter Schaden (Silber)",
      "group": "Medaillen",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "award_battle_luyten_2026_damage_dealt_bronze": {
      "id": "award_battle_luyten_2026_damage_dealt_bronze",
      "name": "Schlacht um Luytens Stern: Ausgeteilter Schaden (Bronze)",
      "group": "Medaillen",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "award_battle_luyten_2026_damage_taken_gold": {
      "id": "award_battle_luyten_2026_damage_taken_gold",
      "name": "Schlacht um Luytens Stern: Eingesteckter Schaden (Gold)",
      "group": "Medaillen",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "award_battle_luyten_2026_damage_taken_silver": {
      "id": "award_battle_luyten_2026_damage_taken_silver",
      "name": "Schlacht um Luytens Stern: Eingesteckter Schaden (Silber)",
      "group": "Medaillen",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "award_battle_luyten_2026_damage_taken_bronze": {
      "id": "award_battle_luyten_2026_damage_taken_bronze",
      "name": "Schlacht um Luytens Stern: Eingesteckter Schaden (Bronze)",
      "group": "Medaillen",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "award_battle_luyten_2026_assists_gold": {
      "id": "award_battle_luyten_2026_assists_gold",
      "name": "Schlacht um Luytens Stern: Beteiligungen (Gold)",
      "group": "Medaillen",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "award_battle_luyten_2026_assists_silver": {
      "id": "award_battle_luyten_2026_assists_silver",
      "name": "Schlacht um Luytens Stern: Beteiligungen (Silber)",
      "group": "Medaillen",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "award_battle_luyten_2026_assists_bronze": {
      "id": "award_battle_luyten_2026_assists_bronze",
      "name": "Schlacht um Luytens Stern: Beteiligungen (Bronze)",
      "group": "Medaillen",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "award_battle_luyten_2026_front_time_gold": {
      "id": "award_battle_luyten_2026_front_time_gold",
      "name": "Schlacht um Luytens Stern: Zeit an der Front (Gold)",
      "group": "Medaillen",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "award_battle_luyten_2026_front_time_silver": {
      "id": "award_battle_luyten_2026_front_time_silver",
      "name": "Schlacht um Luytens Stern: Zeit an der Front (Silber)",
      "group": "Medaillen",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "award_battle_luyten_2026_front_time_bronze": {
      "id": "award_battle_luyten_2026_front_time_bronze",
      "name": "Schlacht um Luytens Stern: Zeit an der Front (Bronze)",
      "group": "Medaillen",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "award_burps_2026_gold": {
      "id": "award_burps_2026_gold",
      "name": "Burps List 2026: Reichste Piloten (Gold)",
      "group": "Medaillen",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "award_burps_2026_silver": {
      "id": "award_burps_2026_silver",
      "name": "Burps List 2026: Reichste Piloten (Silber)",
      "group": "Medaillen",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "award_burps_2026_bronze": {
      "id": "award_burps_2026_bronze",
      "name": "Burps List 2026: Reichste Piloten (Bronze)",
      "group": "Medaillen",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "award_xmas_2026_gifts_gold": {
      "id": "award_xmas_2026_gifts_gold",
      "name": "Weihnachten 2026: Päckchen (Gold)",
      "group": "Medaillen",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "award_xmas_2026_gifts_silver": {
      "id": "award_xmas_2026_gifts_silver",
      "name": "Weihnachten 2026: Päckchen (Silber)",
      "group": "Medaillen",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    },
    "award_xmas_2026_gifts_bronze": {
      "id": "award_xmas_2026_gifts_bronze",
      "name": "Weihnachten 2026: Päckchen (Bronze)",
      "group": "Medaillen",
      "category": "product",
      "ore": null,
      "volume": 0,
      "mass": 0,
      "basePrice": 0,
      "targetStock": 100,
      "maxStock": 500,
      "coreDepth": 1,
      "originSystems": null,
      "originGood": false,
      "marketOverrides": null,
      "fixedPrice": false,
      "notBought": false,
      "marketStep": 1,
      "lensCycles": null,
      "lensYield": null,
      "booster": null
    }
  },
  "recipes": [
    {
      "id": "smelt_silicate",
      "name": "Silikatgestein schmelzen",
      "duration": 120,
      "facilities": [
        "ship_smelter",
        "refinery"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "ore_silicate": 60
      },
      "outputs": {
        "mat_silicon": 18,
        "mat_oxygen": 24,
        "mat_aluminium": 6,
        "mat_slag": 12
      }
    },
    {
      "id": "smelt_scrap_raw",
      "name": "Rohschrott schmelzen",
      "duration": 240,
      "facilities": [
        "ship_smelter",
        "refinery"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "scrap_raw": 120
      },
      "outputs": {
        "mat_iron": 42,
        "mat_aluminium": 12,
        "mat_nickel": 6,
        "mat_slag": 30
      }
    },
    {
      "id": "smelt_scrap_large",
      "name": "Große Schrottteile zerlegen und schmelzen",
      "duration": 120,
      "facilities": [
        "ship_smelter",
        "refinery"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "scrap_large": 20
      },
      "outputs": {
        "mat_iron": 36,
        "mat_nickel": 12,
        "mat_aluminium": 8,
        "part_conductors": 10
      }
    },
    {
      "id": "smelt_iron_nickel",
      "name": "Eisen-Nickel-Erz schmelzen",
      "duration": 80,
      "facilities": [
        "refinery"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "ore_iron_nickel": 40
      },
      "outputs": {
        "mat_iron": 28,
        "mat_nickel": 8
      }
    },
    {
      "id": "smelt_carbon",
      "name": "Kohlenstoff gewinnen",
      "duration": 80,
      "facilities": [
        "ship_smelter",
        "refinery"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "ore_carbonaceous": 40
      },
      "outputs": {
        "mat_carbon": 24,
        "mat_sulfur": 6
      }
    },
    {
      "id": "melt_comet_ice",
      "name": "Kometeneis schmelzen",
      "duration": 30,
      "facilities": [
        "ship_smelter",
        "refinery"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "ore_comet_ice": 20
      },
      "outputs": {
        "mat_water": 16
      }
    },
    {
      "id": "extract_helium3",
      "name": "Helium-3 herauslösen",
      "duration": 180,
      "facilities": [
        "refinery"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "ore_helium3_ice": 60
      },
      "outputs": {
        "mat_helium3": 6,
        "mat_water": 36
      }
    },
    {
      "id": "make_fuel",
      "name": "Treibstoff herstellen (CO/O₂)",
      "duration": 30,
      "facilities": [
        "ship_smelter",
        "refinery"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "mat_carbon": 4,
        "mat_oxygen": 6
      },
      "outputs": {
        "fuel_co_o2": 20
      }
    },
    {
      "id": "make_focus_lens",
      "name": "Fokuslinsen schleifen",
      "duration": 120,
      "facilities": [
        "ship_smelter",
        "refinery"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "mat_silicon": 12
      },
      "outputs": {
        "part_focus_lens": 6
      }
    },
    {
      "id": "make_deuterium",
      "name": "Deuterium anreichern",
      "duration": 360,
      "facilities": [
        "refinery"
      ],
      "systems": [
        "system_2",
        "system_4a"
      ],
      "fullYield": false,
      "inputs": {
        "mat_water": 120
      },
      "outputs": {
        "mat_deuterium": 6
      }
    },
    {
      "id": "build_drive_1",
      "name": "Antrieb I bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "mat_iron": 8,
        "part_conductors": 1
      },
      "outputs": {
        "mod_drive_1": 1
      }
    },
    {
      "id": "build_harness_1",
      "name": "Kabelbaum S I bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "mat_iron": 4,
        "part_conductors": 1
      },
      "outputs": {
        "mod_harness_1": 1
      }
    },
    {
      "id": "build_mining_laser_1",
      "name": "Bergbaulaser I bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 4700,
        "mat_silicon": 12,
        "mat_iron": 12,
        "part_circuits": 3
      },
      "outputs": {
        "mod_mining_laser_1": 1
      }
    },
    {
      "id": "build_smelter_1",
      "name": "Schmelze an Bord I bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 3600,
        "mat_iron": 30,
        "mat_carbon": 12
      },
      "outputs": {
        "mod_smelter_1": 1
      }
    },
    {
      "id": "build_battery_1",
      "name": "Batterie I bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 5900,
        "mat_nickel": 6,
        "part_cells": 3
      },
      "outputs": {
        "mod_battery_1": 1
      }
    },
    {
      "id": "sort_alien_shards",
      "name": "Alien-Kristallsplitter sortieren",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "alien_shards": 20
      },
      "outputs": {
        "alien_metal": 3,
        "alien_crystal": 1
      }
    },
    {
      "id": "melt_alien_metal",
      "name": "Metallsplitter einschmelzen",
      "duration": 60,
      "facilities": [
        "refinery"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "alien_metal": 30
      },
      "outputs": {
        "mat_iron": 21,
        "mat_nickel": 6
      }
    },
    {
      "id": "press_rail_slugs",
      "name": "Geschosse (Eisenkern) aus Metallsplittern pressen",
      "duration": 30,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "alien_metal": 3
      },
      "outputs": {
        "ammo_rail_slug_1": 50
      }
    },
    {
      "id": "build_deflector",
      "name": "Deflektor-Modul I bauen",
      "duration": 180,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "alien_crystal": 20,
        "part_circuits": 2,
        "asm_power_block": 1
      },
      "outputs": {
        "mod_deflector": 1
      }
    },
    {
      "id": "build_ion_cannon_1",
      "name": "Ionenkanone I bauen",
      "duration": 120,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 14800,
        "mat_iron": 18,
        "part_conductors": 6,
        "part_cells": 3
      },
      "outputs": {
        "mod_ion_cannon_1": 1
      }
    },
    {
      "id": "build_railgun_1",
      "name": "Railgun I bauen",
      "duration": 120,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 12600,
        "mat_iron": 30,
        "mat_nickel": 12,
        "part_conductors": 3
      },
      "outputs": {
        "mod_railgun_1": 1
      }
    },
    {
      "id": "build_antimatter_launcher_1",
      "name": "AM-Raketenwerfer I bauen",
      "duration": 180,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 10700,
        "mat_iron": 24,
        "part_circuits": 6,
        "asm_control_unit": 3
      },
      "outputs": {
        "mod_antimatter_launcher_1": 1
      }
    },
    {
      "id": "make_rail_slugs_1",
      "name": "Geschosse (Eisenkern) gießen",
      "duration": 30,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "mat_iron": 2,
        "mat_nickel": 1
      },
      "outputs": {
        "ammo_rail_slug_1": 50
      }
    },
    {
      "id": "make_antimatter_missiles_1",
      "name": "Falke bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "mat_iron": 1,
        "part_cells": 1,
        "fuel_co_o2": 2,
        "mat_sulfur": 2
      },
      "outputs": {
        "missile_antimatter_1": 5
      }
    },
    {
      "id": "build_solar_1",
      "name": "Solarzelle I bauen",
      "duration": 120,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "part_photocells": 18,
        "mat_silicon": 30,
        "mat_iron": 12
      },
      "outputs": {
        "mod_solar_1": 1
      }
    },
    {
      "id": "build_drive_2",
      "name": "Antrieb II bauen",
      "duration": 180,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 29900,
        "asm_drive_core": 3,
        "asm_control_unit": 6,
        "mat_iron": 36,
        "mat_nickel": 12
      },
      "outputs": {
        "mod_drive_2": 1
      }
    },
    {
      "id": "build_jump_drive_1",
      "name": "Sprungantrieb I bauen",
      "duration": 600,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 14900,
        "blueprint_jump_drive": 1,
        "asm_drive_core": 3,
        "asm_control_unit": 3,
        "asm_power_block": 1,
        "alien_metal": 4,
        "mat_deuterium": 6,
        "mat_helium3": 3
      },
      "outputs": {
        "mod_jump_drive_1": 1
      }
    },
    {
      "id": "build_hull_luxus",
      "name": "Märzbach bauen",
      "duration": 3600,
      "facilities": [
        "shipyard"
      ],
      "systems": [
        "system_3"
      ],
      "fullYield": true,
      "inputs": {
        "blueprint_luxus": 1,
        "asm_hull_segment": 143,
        "asm_power_block": 308,
        "asm_drive_core": 196,
        "asm_control_unit": 366,
        "mat_deuterium": 974,
        "mat_helium3": 1052,
        "alien_fragment": 19
      },
      "outputs": {
        "hull_luxus": 1
      }
    },
    {
      "id": "build_harness_2",
      "name": "Kabelbaum S II bauen",
      "duration": 120,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 43200,
        "mat_iron": 30,
        "part_conductors": 24
      },
      "outputs": {
        "mod_harness_2": 1
      }
    },
    {
      "id": "build_cargo_expander_1",
      "name": "Frachtraumerweiterung I bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "mat_iron": 40,
        "mat_aluminium": 12
      },
      "outputs": {
        "mod_cargo_expander_1": 1
      }
    },
    {
      "id": "build_cargo_expander_2",
      "name": "Frachtraumerweiterung II bauen",
      "duration": 180,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 31800,
        "asm_control_unit": 3,
        "mat_iron": 90,
        "mat_aluminium": 36
      },
      "outputs": {
        "mod_cargo_expander_2": 1
      }
    },
    {
      "id": "build_battery_2",
      "name": "Batterie II bauen",
      "duration": 120,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 27000,
        "asm_power_block": 9,
        "mat_iron": 12,
        "mat_nickel": 9,
        "mat_sulfur": 12,
        "mat_water": 55
      },
      "outputs": {
        "mod_battery_2": 1
      }
    },
    {
      "id": "build_mining_laser_2",
      "name": "Bergbaulaser II bauen",
      "duration": 180,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 28900,
        "asm_control_unit": 6,
        "mat_silicon": 24,
        "mat_nickel": 18,
        "mat_water": 60
      },
      "outputs": {
        "mod_mining_laser_2": 1
      }
    },
    {
      "id": "make_focus_lens_hard",
      "name": "Harte Fokuslinsen schleifen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "mat_silicon": 4,
        "mat_carbon": 2
      },
      "outputs": {
        "part_focus_lens_hard": 2
      }
    },
    {
      "id": "make_focus_lens_precision",
      "name": "Präzisionslinsen schleifen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "mat_silicon": 6,
        "mat_aluminium": 2
      },
      "outputs": {
        "part_focus_lens_precision": 2
      }
    },
    {
      "id": "make_circuits",
      "name": "Schaltkreise fertigen",
      "duration": 30,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "mat_silicon": 3,
        "mat_nickel": 1
      },
      "outputs": {
        "part_circuits": 2
      }
    },
    {
      "id": "make_conductors",
      "name": "Leiterkabel ziehen",
      "duration": 30,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "mat_iron": 3,
        "mat_nickel": 1
      },
      "outputs": {
        "part_conductors": 4
      }
    },
    {
      "id": "make_conductors_aluminium",
      "name": "Leiterkabel aus Aluminium ziehen",
      "duration": 30,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "mat_aluminium": 3,
        "mat_iron": 1
      },
      "outputs": {
        "part_conductors": 4
      }
    },
    {
      "id": "build_cargo_container_s",
      "name": "Frachtcontainer S bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "mat_aluminium": 8,
        "mat_iron": 3
      },
      "outputs": {
        "cont_cargo_small": 1
      }
    },
    {
      "id": "build_cargo_container_m",
      "name": "Frachtcontainer M bauen",
      "duration": 120,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "mat_aluminium": 28,
        "mat_iron": 9
      },
      "outputs": {
        "cont_cargo_medium": 1
      }
    },
    {
      "id": "build_cargo_container_l",
      "name": "Frachtcontainer L bauen",
      "duration": 240,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "mat_aluminium": 70,
        "mat_iron": 20,
        "asm_control_unit": 1
      },
      "outputs": {
        "cont_cargo_large": 1
      }
    },
    {
      "id": "build_secure_container_s",
      "name": "Sicherheitscontainer S bauen",
      "duration": 90,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "cont_cargo_small": 1,
        "part_circuits": 2,
        "part_structure_plates": 4
      },
      "outputs": {
        "cont_secure_small": 1
      }
    },
    {
      "id": "build_secure_container_m",
      "name": "Sicherheitscontainer M bauen",
      "duration": 180,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "cont_cargo_medium": 1,
        "part_circuits": 4,
        "part_structure_plates": 12
      },
      "outputs": {
        "cont_secure_medium": 1
      }
    },
    {
      "id": "build_secure_container_l",
      "name": "Sicherheitscontainer L bauen",
      "duration": 300,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "cont_cargo_large": 1,
        "part_circuits": 8,
        "part_structure_plates": 30
      },
      "outputs": {
        "cont_secure_large": 1
      }
    },
    {
      "id": "make_cells",
      "name": "Speicherzellen fertigen",
      "duration": 30,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "mat_nickel": 2,
        "mat_carbon": 2
      },
      "outputs": {
        "part_cells": 2
      }
    },
    {
      "id": "make_photocells",
      "name": "Photozellen fertigen",
      "duration": 30,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "mat_silicon": 3,
        "mat_aluminium": 1
      },
      "outputs": {
        "part_photocells": 2
      }
    },
    {
      "id": "make_drive_core",
      "name": "Antriebskern bauen",
      "duration": 90,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "mat_iron": 8,
        "mat_nickel": 4,
        "part_conductors": 2
      },
      "outputs": {
        "asm_drive_core": 1
      }
    },
    {
      "id": "make_control_unit",
      "name": "Steuereinheit bauen",
      "duration": 90,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "part_circuits": 2,
        "part_conductors": 1,
        "mat_silicon": 2
      },
      "outputs": {
        "asm_control_unit": 1
      }
    },
    {
      "id": "make_power_block",
      "name": "Energieblock bauen",
      "duration": 90,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "part_cells": 2,
        "part_photocells": 1,
        "mat_nickel": 1
      },
      "outputs": {
        "asm_power_block": 1
      }
    },
    {
      "id": "fill_jump_tank",
      "name": "Sprungtank füllen",
      "duration": 120,
      "facilities": [
        "refinery"
      ],
      "systems": null,
      "fullYield": true,
      "inputs": {
        "mat_deuterium": 4,
        "mat_helium3": 2,
        "part_jump_tank": 1
      },
      "outputs": {
        "fuel_jump_tank": 1
      }
    },
    {
      "id": "make_structure_paste",
      "name": "Strukturpaste anrühren",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "mat_iron": 3,
        "mat_carbon": 2,
        "mat_sulfur": 1,
        "mat_slag": 2
      },
      "outputs": {
        "part_hull_repair": 4
      }
    },
    {
      "id": "make_nanite_paste",
      "name": "Naniten-Paste anrühren",
      "duration": 60,
      "facilities": [
        "lab"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "part_hull_repair": 2,
        "part_circuits": 1,
        "mat_silicon": 2,
        "mat_water": 2
      },
      "outputs": {
        "consumable_nanite_paste": 4
      }
    },
    {
      "id": "build_jump_tank",
      "name": "Sprungtank bauen",
      "duration": 120,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "mat_aluminium": 20,
        "mat_iron": 5
      },
      "outputs": {
        "part_jump_tank": 6
      }
    },
    {
      "id": "build_deflector_booster_1",
      "name": "Deflektorverstärker I bauen",
      "duration": 90,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "alien_crystal": 8,
        "part_circuits": 1,
        "mat_iron": 10
      },
      "outputs": {
        "mod_deflector_booster_1": 1
      }
    },
    {
      "id": "build_deflector_booster_2",
      "name": "Deflektorverstärker II bauen",
      "duration": 180,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 30000,
        "blueprint_deflector_booster_2": 1,
        "alien_fragment": 1,
        "alien_crystal": 20,
        "part_circuits": 3,
        "asm_control_unit": 2
      },
      "outputs": {
        "mod_deflector_booster_2": 1
      }
    },
    {
      "id": "build_deflector_relay",
      "name": "Deflektor-Taktgeber bauen",
      "duration": 90,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "alien_crystal": 6,
        "part_circuits": 2,
        "part_conductors": 4
      },
      "outputs": {
        "mod_deflector_relay": 1
      }
    },
    {
      "id": "build_armor_plate_1",
      "name": "Panzerplatte I bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "part_structure_plates": 10,
        "mat_iron": 50,
        "mat_nickel": 8
      },
      "outputs": {
        "mod_armor_plate_1": 1
      }
    },
    {
      "id": "build_armor_plate_2",
      "name": "Panzerplatte II bauen",
      "duration": 180,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 24000,
        "asm_hull_segment": 2,
        "mat_iron": 100,
        "mat_nickel": 30,
        "mat_carbon": 10,
        "mat_water": 50
      },
      "outputs": {
        "mod_armor_plate_2": 1
      }
    },
    {
      "id": "build_structure_reinforcement",
      "name": "Strukturverstärkung bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "mat_iron": 50,
        "mat_aluminium": 10
      },
      "outputs": {
        "mod_structure_reinforcement": 1
      }
    },
    {
      "id": "build_alignment_aid",
      "name": "Ausrichthilfe bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "part_circuits": 2,
        "mat_aluminium": 20,
        "mat_iron": 10
      },
      "outputs": {
        "mod_alignment_aid": 1
      }
    },
    {
      "id": "build_overdrive",
      "name": "Schubverstärker bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "mat_iron": 30,
        "mat_nickel": 10,
        "part_conductors": 6
      },
      "outputs": {
        "mod_overdrive": 1
      }
    },
    {
      "id": "build_nanofiber",
      "name": "Leichtbaustreben bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "mat_carbon": 40,
        "mat_aluminium": 15
      },
      "outputs": {
        "mod_nanofiber": 1
      }
    },
    {
      "id": "build_targeting_computer",
      "name": "Zielrechner bauen",
      "duration": 90,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "part_circuits": 4,
        "mat_silicon": 20,
        "mat_aluminium": 6
      },
      "outputs": {
        "mod_targeting_computer": 1
      }
    },
    {
      "id": "build_heat_sink_1",
      "name": "Kühlkörper I bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "mat_aluminium": 30,
        "part_conductors": 8
      },
      "outputs": {
        "mod_heat_sink_1": 1
      }
    },
    {
      "id": "build_dynamo_regulator",
      "name": "Dynamo-Regler bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "part_conductors": 12,
        "part_circuits": 2,
        "mat_iron": 10
      },
      "outputs": {
        "mod_dynamo_regulator": 1
      }
    },
    {
      "id": "build_mining_upgrade",
      "name": "Abbauverstärker bauen",
      "duration": 90,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "part_circuits": 3,
        "part_focus_lens": 2,
        "mat_silicon": 15
      },
      "outputs": {
        "mod_mining_upgrade": 1
      }
    },
    {
      "id": "build_weapon_amplifier",
      "name": "Waffenverstärker bauen",
      "duration": 90,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "part_circuits": 3,
        "part_conductors": 6,
        "mat_iron": 10
      },
      "outputs": {
        "mod_weapon_amplifier": 1
      }
    },
    {
      "id": "build_rail_stabilizer",
      "name": "Railgun-Stabilisator bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "mat_iron": 30,
        "mat_nickel": 10,
        "part_circuits": 1
      },
      "outputs": {
        "mod_rail_stabilizer": 1
      }
    },
    {
      "id": "build_ion_focuser",
      "name": "Ionenfokussierer bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "part_focus_lens": 2,
        "part_circuits": 2,
        "mat_silicon": 10
      },
      "outputs": {
        "mod_ion_focuser": 1
      }
    },
    {
      "id": "build_missile_guidance",
      "name": "Raketenlenkung bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "part_circuits": 3,
        "mat_silicon": 15,
        "mat_aluminium": 10
      },
      "outputs": {
        "mod_missile_guidance": 1
      }
    },
    {
      "id": "build_tracking_computer",
      "name": "Nachführrechner bauen",
      "duration": 90,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "part_circuits": 4,
        "mat_silicon": 20,
        "mat_aluminium": 6
      },
      "outputs": {
        "mod_tracking_computer": 1
      }
    },
    {
      "id": "build_range_amplifier",
      "name": "Reichweitenverstärker bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "part_focus_lens": 2,
        "part_circuits": 1,
        "mat_aluminium": 15
      },
      "outputs": {
        "mod_range_amplifier": 1
      }
    },
    {
      "id": "build_resist_ion_1",
      "name": "Resistenzbeschichtung Ionen I bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "mat_iron": 40,
        "alien_crystal": 10
      },
      "outputs": {
        "mod_resist_ion_1": 1
      }
    },
    {
      "id": "build_resist_ion_2",
      "name": "Resistenzbeschichtung Ionen II bauen",
      "duration": 180,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 30000,
        "blueprint_resist_ion_2": 1,
        "alien_fragment": 1,
        "mat_iron": 100,
        "alien_crystal": 30,
        "asm_control_unit": 1
      },
      "outputs": {
        "mod_resist_ion_2": 1
      }
    },
    {
      "id": "build_resist_ballistic_1",
      "name": "Resistenzbeschichtung Ballistik I bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "mat_iron": 40,
        "mat_nickel": 10
      },
      "outputs": {
        "mod_resist_ballistic_1": 1
      }
    },
    {
      "id": "build_resist_ballistic_2",
      "name": "Resistenzbeschichtung Ballistik II bauen",
      "duration": 180,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 30000,
        "mat_iron": 100,
        "mat_nickel": 30,
        "asm_control_unit": 1
      },
      "outputs": {
        "mod_resist_ballistic_2": 1
      }
    },
    {
      "id": "build_resist_antimatter_1",
      "name": "Resistenzbeschichtung Antimaterie I bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "mat_iron": 40,
        "mat_carbon": 10
      },
      "outputs": {
        "mod_resist_antimatter_1": 1
      }
    },
    {
      "id": "build_resist_antimatter_2",
      "name": "Resistenzbeschichtung Antimaterie II bauen",
      "duration": 180,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 30000,
        "mat_iron": 100,
        "mat_carbon": 30,
        "asm_control_unit": 1
      },
      "outputs": {
        "mod_resist_antimatter_2": 1
      }
    },
    {
      "id": "build_afterburner",
      "name": "Nachbrenner bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "mat_iron": 30,
        "mat_nickel": 10,
        "part_conductors": 8
      },
      "outputs": {
        "mod_afterburner": 1
      }
    },
    {
      "id": "build_decoy_1",
      "name": "Täuschkörper bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "part_circuits": 2,
        "mat_aluminium": 10,
        "mat_sulfur": 10
      },
      "outputs": {
        "mod_decoy_1": 1
      }
    },
    {
      "id": "build_hide_1",
      "name": "Tarnfeld bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "part_coils": 2,
        "part_circuits": 2,
        "mat_aluminium": 10
      },
      "outputs": {
        "mod_hide_1": 1
      }
    },
    {
      "id": "build_cargo_pod_rts42",
      "name": "Frachtkiste bauen",
      "duration": 120,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 9500,
        "cont_secure_small": 1,
        "part_structure_plates": 8,
        "part_circuits": 2
      },
      "outputs": {
        "mod_cargo_pod_rts42": 1
      }
    },
    {
      "id": "build_scrap_cutter",
      "name": "Schrottschneider bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 7300,
        "part_nozzles": 2,
        "part_coils": 2,
        "part_circuits": 2,
        "mat_iron": 12
      },
      "outputs": {
        "mod_scrap_cutter": 1
      }
    },
    {
      "id": "build_warp_rescue_1",
      "name": "Warp-Reparaturmodul bauen",
      "duration": 120,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 200,
        "asm_drive_core": 1,
        "asm_control_unit": 2,
        "asm_power_block": 2,
        "mat_deuterium": 1,
        "part_coils": 2,
        "part_circuits": 2
      },
      "outputs": {
        "mod_warp_rescue_1": 1
      }
    },
    {
      "id": "build_deflector_hardener",
      "name": "Deflektor-Härter bauen",
      "duration": 90,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "alien_crystal": 10,
        "part_circuits": 2,
        "mat_iron": 10
      },
      "outputs": {
        "mod_deflector_hardener": 1
      }
    },
    {
      "id": "build_nanite_repair",
      "name": "Nanitenreparatur bauen",
      "duration": 90,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "part_circuits": 3,
        "mat_silicon": 15,
        "mat_iron": 20
      },
      "outputs": {
        "mod_nanite_repair": 1
      }
    },
    {
      "id": "build_stasis_web",
      "name": "Stasis-Netz bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "part_conductors": 10,
        "part_circuits": 2,
        "mat_iron": 15
      },
      "outputs": {
        "mod_stasis_web": 1
      }
    },
    {
      "id": "build_target_painter",
      "name": "Zielmarkierer bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "part_focus_lens": 1,
        "part_circuits": 2,
        "mat_aluminium": 10
      },
      "outputs": {
        "mod_target_painter": 1
      }
    },
    {
      "id": "build_warp_disruptor_1",
      "name": "Warp-Störer I bauen",
      "duration": 90,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "part_conductors": 12,
        "part_circuits": 3,
        "mat_iron": 20
      },
      "outputs": {
        "mod_warp_disruptor_1": 1
      }
    },
    {
      "id": "build_warp_stabilizer",
      "name": "Warp-Stabilisator bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "mat_iron": 30,
        "mat_nickel": 10,
        "part_circuits": 1
      },
      "outputs": {
        "mod_warp_stabilizer": 1
      }
    },
    {
      "id": "build_harness_m1",
      "name": "Kabelbaum M I bauen",
      "duration": 90,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 8000,
        "mat_iron": 20,
        "part_conductors": 12
      },
      "outputs": {
        "mod_harness_m1": 1
      }
    },
    {
      "id": "make_structure_plates",
      "name": "Strukturplatten pressen",
      "duration": 30,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "mat_slag": 8,
        "mat_iron": 2
      },
      "outputs": {
        "part_structure_plates": 2
      }
    },
    {
      "id": "make_girders",
      "name": "Träger walzen",
      "duration": 30,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "mat_iron": 4,
        "mat_carbon": 1,
        "mat_oxygen": 1
      },
      "outputs": {
        "part_girders": 2
      }
    },
    {
      "id": "make_coils",
      "name": "Spulen wickeln",
      "duration": 30,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "part_conductors": 3,
        "mat_nickel": 1
      },
      "outputs": {
        "part_coils": 2
      }
    },
    {
      "id": "make_nozzles",
      "name": "Düsen gießen",
      "duration": 30,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "mat_nickel": 2,
        "mat_carbon": 1,
        "mat_aluminium": 1
      },
      "outputs": {
        "part_nozzles": 2
      }
    },
    {
      "id": "make_barrels",
      "name": "Läufe bohren",
      "duration": 45,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "mat_iron": 6,
        "mat_nickel": 2
      },
      "outputs": {
        "part_barrels": 2
      }
    },
    {
      "id": "make_emitters",
      "name": "Emitter schleifen",
      "duration": 45,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "alien_crystal": 1,
        "mat_aluminium": 2,
        "part_focus_lens": 1
      },
      "outputs": {
        "part_emitters": 1
      }
    },
    {
      "id": "make_hull_segment",
      "name": "Rumpfsegment bauen",
      "duration": 90,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "part_structure_plates": 6,
        "part_girders": 3,
        "part_conductors": 2
      },
      "outputs": {
        "asm_hull_segment": 1
      }
    },
    {
      "id": "build_ion_cannon_2",
      "name": "Ionenkanone II bauen",
      "duration": 180,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 33600,
        "part_emitters": 2,
        "part_coils": 3,
        "asm_power_block": 1,
        "mat_iron": 20,
        "mat_water": 70
      },
      "outputs": {
        "mod_ion_cannon_2": 1
      }
    },
    {
      "id": "build_railgun_2",
      "name": "Railgun II bauen",
      "duration": 180,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 37000,
        "part_barrels": 4,
        "part_coils": 4,
        "part_girders": 2,
        "asm_control_unit": 1,
        "mat_water": 75
      },
      "outputs": {
        "mod_railgun_2": 1
      }
    },
    {
      "id": "build_antimatter_launcher_2",
      "name": "AM-Raketenwerfer II bauen",
      "duration": 180,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 40000,
        "part_barrels": 3,
        "part_nozzles": 4,
        "asm_control_unit": 3,
        "mat_iron": 20
      },
      "outputs": {
        "mod_antimatter_launcher_2": 1
      }
    },
    {
      "id": "build_deflector_2",
      "name": "Deflektor-Modul II bauen",
      "duration": 240,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 30000,
        "blueprint_deflector_2": 1,
        "alien_fragment": 1,
        "alien_crystal": 30,
        "part_emitters": 2,
        "asm_power_block": 2
      },
      "outputs": {
        "mod_deflector_2": 1
      }
    },
    {
      "id": "build_ion_cannon_long",
      "name": "Langrohr-Ionenkanone bauen",
      "duration": 240,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 40000,
        "blueprint_ion_cannon_long": 1,
        "alien_metal": 10,
        "part_emitters": 2,
        "part_barrels": 3,
        "asm_power_block": 1
      },
      "outputs": {
        "mod_ion_cannon_long": 1
      }
    },
    {
      "id": "build_heat_sink_2",
      "name": "Kühlkörper II bauen",
      "duration": 180,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 24000,
        "blueprint_heat_sink_2": 1,
        "alien_metal": 10,
        "mat_aluminium": 40,
        "part_coils": 4,
        "mat_water": 50
      },
      "outputs": {
        "mod_heat_sink_2": 1
      }
    },
    {
      "id": "build_warp_disruptor_2",
      "name": "Warp-Störer II bauen",
      "duration": 240,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 35000,
        "blueprint_warp_disruptor_2": 1,
        "alien_metal": 15,
        "part_coils": 4,
        "asm_control_unit": 2,
        "part_circuits": 3,
        "trade_xeno_datacore": 1
      },
      "outputs": {
        "mod_warp_disruptor_2": 1
      }
    },
    {
      "id": "build_deflector_recharger",
      "name": "Deflektor-Nachlader bauen",
      "duration": 240,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 40000,
        "blueprint_deflector_recharger": 1,
        "alien_metal": 15,
        "alien_crystal": 25,
        "asm_power_block": 2,
        "part_emitters": 2
      },
      "outputs": {
        "mod_deflector_recharger": 1
      }
    },
    {
      "id": "dismantle_wreck_parts",
      "name": "Wrackteile zerlegen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "salvage_wreck_parts": 1
      },
      "outputs": {
        "part_structure_plates": 4,
        "part_girders": 2,
        "part_conductors": 3
      }
    },
    {
      "id": "dismantle_damaged_ion_cannon",
      "name": "Beschädigte Ionenkanone I zerlegen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "salvage_damaged_ion_cannon": 1
      },
      "outputs": {
        "part_emitters": 1,
        "part_coils": 2,
        "mat_iron": 10
      }
    },
    {
      "id": "repair_damaged_ion_cannon",
      "name": "Beschädigte Ionenkanone I instand setzen",
      "duration": 120,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 9000,
        "salvage_damaged_ion_cannon": 1,
        "part_emitters": 1,
        "part_coils": 2
      },
      "outputs": {
        "mod_ion_cannon_1": 1
      }
    },
    {
      "id": "build_power_amplifier",
      "name": "Energieverstärker bauen",
      "duration": 60,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "part_coils": 2,
        "part_conductors": 4,
        "part_circuits": 1
      },
      "outputs": {
        "mod_power_amplifier": 1
      }
    },
    {
      "id": "build_collector_large",
      "name": "Großen Sammler bauen",
      "duration": 90,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 2400,
        "asm_hull_segment": 1,
        "part_nozzles": 2,
        "part_coils": 2
      },
      "outputs": {
        "mod_collector_large": 1
      }
    },
    {
      "id": "build_harness_m2",
      "name": "Kabelbaum M II bauen",
      "duration": 180,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 43200,
        "mat_iron": 40,
        "part_conductors": 24,
        "asm_control_unit": 1
      },
      "outputs": {
        "mod_harness_m2": 1
      }
    },
    {
      "id": "build_harness_l1",
      "name": "Kabelbaum L I bauen",
      "duration": 90,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 15000,
        "mat_iron": 40,
        "part_conductors": 24
      },
      "outputs": {
        "mod_harness_l1": 1
      }
    },
    {
      "id": "build_harness_l2",
      "name": "Kabelbaum L II bauen",
      "duration": 180,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "credits": 60000,
        "mat_iron": 80,
        "part_conductors": 48,
        "asm_control_unit": 1
      },
      "outputs": {
        "mod_harness_l2": 1
      }
    },
    {
      "id": "build_bld_greenhouse",
      "name": "Gewächshaus (Bausatz) bauen",
      "duration": 720,
      "facilities": [
        "factory"
      ],
      "systems": [
        "system_2",
        "system_4a"
      ],
      "fullYield": false,
      "inputs": {
        "credits": 68500,
        "part_structure_plates": 27,
        "part_girders": 27,
        "mat_silicon": 54
      },
      "outputs": {
        "bld_greenhouse": 1
      }
    },
    {
      "id": "build_bld_insect_farm",
      "name": "Insektenfarm (Bausatz) bauen",
      "duration": 360,
      "facilities": [
        "factory"
      ],
      "systems": [
        "system_2",
        "system_4a"
      ],
      "fullYield": false,
      "inputs": {
        "credits": 34400,
        "part_structure_plates": 39,
        "part_conductors": 20
      },
      "outputs": {
        "bld_insect_farm": 1
      }
    },
    {
      "id": "build_bld_water_pump",
      "name": "Wasserpumpe (Bausatz) bauen",
      "duration": 480,
      "facilities": [
        "factory"
      ],
      "systems": [
        "system_2",
        "system_4a"
      ],
      "fullYield": false,
      "inputs": {
        "credits": 45500,
        "part_nozzles": 15,
        "part_coils": 15,
        "part_structure_plates": 15
      },
      "outputs": {
        "bld_water_pump": 1
      }
    },
    {
      "id": "build_bld_soil_mixer",
      "name": "Mischanlage (Bausatz) bauen",
      "duration": 240,
      "facilities": [
        "factory"
      ],
      "systems": [
        "system_2",
        "system_4a"
      ],
      "fullYield": false,
      "inputs": {
        "credits": 23000,
        "part_coils": 9,
        "part_structure_plates": 19
      },
      "outputs": {
        "bld_soil_mixer": 1
      }
    },
    {
      "id": "build_bld_mill",
      "name": "Mühle (Bausatz) bauen",
      "duration": 180,
      "facilities": [
        "factory"
      ],
      "systems": [
        "system_2",
        "system_4a"
      ],
      "fullYield": false,
      "inputs": {
        "credits": 17400,
        "part_coils": 7,
        "part_girders": 7
      },
      "outputs": {
        "bld_mill": 1
      }
    },
    {
      "id": "build_bld_research_station",
      "name": "Forschungsstation (Bausatz) bauen",
      "duration": 480,
      "facilities": [
        "factory"
      ],
      "systems": [
        "system_2",
        "system_4a"
      ],
      "fullYield": false,
      "inputs": {
        "credits": 46200,
        "part_circuits": 20,
        "part_coils": 10,
        "part_girders": 10
      },
      "outputs": {
        "bld_research_station": 1
      }
    },
    {
      "id": "build_bld_excavator",
      "name": "Abbau-Fahrzeug (Bausatz) bauen",
      "duration": 120,
      "facilities": [
        "factory"
      ],
      "systems": [
        "system_2",
        "system_4a"
      ],
      "fullYield": false,
      "inputs": {
        "credits": 11700,
        "part_coils": 3,
        "part_cells": 3,
        "part_girders": 3
      },
      "outputs": {
        "bld_excavator": 1
      }
    },
    {
      "id": "build_bld_admin_center",
      "name": "Verwaltungszentrum (Bausatz) bauen",
      "duration": 720,
      "facilities": [
        "factory"
      ],
      "systems": [
        "system_2",
        "system_4a"
      ],
      "fullYield": false,
      "inputs": {
        "credits": 68700,
        "part_structure_plates": 40,
        "part_girders": 20,
        "part_circuits": 20
      },
      "outputs": {
        "bld_admin_center": 1
      }
    },
    {
      "id": "build_bld_clone_center",
      "name": "Klonzentrum (Bausatz) bauen",
      "duration": 720,
      "facilities": [
        "factory"
      ],
      "systems": [
        "system_2",
        "system_4a"
      ],
      "fullYield": false,
      "inputs": {
        "credits": 63800,
        "part_circuits": 40,
        "part_cells": 20,
        "trade_xeno_resonator": 1,
        "bio_clone_culture": 1
      },
      "outputs": {
        "bld_clone_center": 1
      }
    },
    {
      "id": "build_bld_clone_pod",
      "name": "Klonkammer (Bausatz) bauen",
      "duration": 180,
      "facilities": [
        "factory"
      ],
      "systems": [
        "system_2",
        "system_4a"
      ],
      "fullYield": false,
      "inputs": {
        "credits": 17200,
        "part_cells": 9,
        "part_structure_plates": 9
      },
      "outputs": {
        "bld_clone_pod": 1
      }
    },
    {
      "id": "build_bld_air_dome",
      "name": "Luftkuppel (Bausatz) bauen",
      "duration": 120,
      "facilities": [
        "factory"
      ],
      "systems": [
        "system_2",
        "system_4a"
      ],
      "fullYield": false,
      "inputs": {
        "credits": 11500,
        "part_structure_plates": 8,
        "mat_silicon": 16
      },
      "outputs": {
        "bld_air_dome": 1
      }
    },
    {
      "id": "build_bld_solar_field",
      "name": "Solarfeld (Bausatz) bauen",
      "duration": 180,
      "facilities": [
        "factory"
      ],
      "systems": [
        "system_2",
        "system_4a"
      ],
      "fullYield": false,
      "inputs": {
        "credits": 17100,
        "part_photocells": 16,
        "part_conductors": 5
      },
      "outputs": {
        "bld_solar_field": 1
      }
    },
    {
      "id": "build_bld_corridor_hub",
      "name": "Gangknoten (Bausatz) bauen",
      "duration": 30,
      "facilities": [
        "factory"
      ],
      "systems": [
        "system_2",
        "system_4a"
      ],
      "fullYield": false,
      "inputs": {
        "credits": 2640,
        "part_structure_plates": 2,
        "part_girders": 2
      },
      "outputs": {
        "bld_corridor_hub": 1
      }
    },
    {
      "id": "build_bld_corridor",
      "name": "Gangstück (Bausatz) bauen",
      "duration": 10,
      "facilities": [
        "factory"
      ],
      "systems": [
        "system_2",
        "system_4a"
      ],
      "fullYield": false,
      "inputs": {
        "credits": 40,
        "part_structure_plates": 1,
        "mat_silicon": 1
      },
      "outputs": {
        "bld_corridor": 1
      }
    },
    {
      "id": "open_seed_vault",
      "name": "Saatgut-Tresor öffnen",
      "duration": 10,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "trade_seed_vault": 1
      },
      "outputs": {
        "bio_seed_hemp": 1,
        "bio_seed_wheat": 1,
        "bio_seed_herb": 1
      }
    },
    {
      "id": "make_whisky",
      "name": "Erd-Whisky brennen",
      "duration": 60,
      "facilities": [
        "lab"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "bio_wheat_grist": 3,
        "mat_water": 7
      },
      "outputs": {
        "trade_whisky": 1
      }
    },
    {
      "id": "make_medkit",
      "name": "Medizinkiste packen",
      "duration": 60,
      "facilities": [
        "lab"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "bio_herb": 7,
        "mat_water": 7
      },
      "outputs": {
        "trade_medkit": 3
      }
    },
    {
      "id": "make_bio_stim_mining",
      "name": "Bergbau-Booster mischen",
      "duration": 60,
      "facilities": [
        "lab"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "bio_herb": 7,
        "mat_water": 7
      },
      "outputs": {
        "bio_stim_mining": 1
      }
    },
    {
      "id": "make_bio_stim_attack",
      "name": "Angriffs-Booster mischen",
      "duration": 60,
      "facilities": [
        "lab"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "bio_herb": 7,
        "mat_water": 7
      },
      "outputs": {
        "bio_stim_attack": 1
      }
    },
    {
      "id": "make_bio_stim_defense",
      "name": "Abwehr-Booster mischen",
      "duration": 60,
      "facilities": [
        "lab"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "bio_herb": 7,
        "mat_water": 7
      },
      "outputs": {
        "bio_stim_defense": 1
      }
    },
    {
      "id": "make_bio_stim_flight",
      "name": "Flug-Booster mischen",
      "duration": 60,
      "facilities": [
        "lab"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "bio_herb": 7,
        "mat_water": 7
      },
      "outputs": {
        "bio_stim_flight": 1
      }
    },
    {
      "id": "make_fuel_bio",
      "name": "Bio-Treibstoff gären",
      "duration": 12,
      "facilities": [
        "refinery"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "bio_wheat_grist": 1,
        "mat_water": 1
      },
      "outputs": {
        "fuel_co_o2": 8
      }
    },
    {
      "id": "make_structure_plates_hemp",
      "name": "Strukturplatten aus Hanf pressen",
      "duration": 15,
      "facilities": [
        "factory"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "bio_hemp": 1,
        "mat_slag": 2
      },
      "outputs": {
        "part_structure_plates": 1
      }
    },
    {
      "id": "make_clone_culture",
      "name": "Biomasse-Startkultur ansetzen",
      "duration": 60,
      "facilities": [
        "lab"
      ],
      "systems": null,
      "fullYield": false,
      "inputs": {
        "bio_protein": 16,
        "bio_clone": 16,
        "bio_herb": 3
      },
      "outputs": {
        "bio_clone_culture": 1
      }
    }
  ],
  "modules": {
    "mod_drive_1": {
      "id": "mod_drive_1",
      "short": "AN1",
      "name": "Antrieb I",
      "slot": "drive",
      "size": "S",
      "cpu": 5,
      "powergrid": 10,
      "volume": 4,
      "mass": 1500,
      "attributes": {
        "max_velocity": 110,
        "acceleration": 10,
        "warp_speed": 2,
        "warp_calculation_time": 6,
        "fuel_per_thrust_second": 0.02,
        "warp_fuel_base": 0.49,
        "warp_fuel_per_au": 0.98,
        "dynamo_output": 120,
        "warp_wear_base": 0.5,
        "warp_wear_per_au": 0.375
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_drive_2": {
      "id": "mod_drive_2",
      "short": "AN2",
      "name": "Antrieb II",
      "slot": "drive",
      "size": "S",
      "cpu": 8,
      "powergrid": 18,
      "volume": 4,
      "mass": 1400,
      "attributes": {
        "max_velocity": 150,
        "acceleration": 14,
        "warp_speed": 3,
        "warp_calculation_time": 5,
        "fuel_per_thrust_second": 0.022,
        "warp_fuel_base": 0.49,
        "warp_fuel_per_au": 0.82,
        "dynamo_output": 180,
        "warp_wear_base": 0.375,
        "warp_wear_per_au": 0.25
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_jump_drive_1": {
      "id": "mod_jump_drive_1",
      "short": "SP1",
      "name": "Sprungantrieb I",
      "slot": "jump",
      "size": "S",
      "cpu": 5,
      "powergrid": 10,
      "volume": 12,
      "mass": 6000,
      "attributes": {
        "jump_wear": 10
      },
      "weapon": null,
      "facility": null,
      "jump": true,
      "active": null
    },
    "mod_decoy_1": {
      "id": "mod_decoy_1",
      "short": "TK",
      "name": "Täuschkörper",
      "slot": "ability",
      "size": "S",
      "cpu": 0,
      "powergrid": 0,
      "volume": 5,
      "mass": 1000,
      "attributes": {
        "decoy_chance": 1,
        "decoy_falloff": 0.5,
        "decoy_stage_seconds": 1.5
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": {
        "mode": "pulse",
        "draw_kw": 0,
        "duration_seconds": 4.5,
        "cooldown_seconds": 20,
        "tool": "decoy"
      }
    },
    "mod_hide_1": {
      "id": "mod_hide_1",
      "short": "TF",
      "name": "Tarnfeld",
      "slot": "ability",
      "size": "S",
      "cpu": 0,
      "powergrid": 0,
      "volume": 5,
      "mass": 1000,
      "attributes": {},
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": {
        "mode": "pulse",
        "draw_kw": 0,
        "duration_seconds": 20,
        "cooldown_seconds": 15,
        "tool": "hide",
        "attributes": {
          "max_velocity_bonus": -0.5
        }
      }
    },
    "mod_cargo_pod_rts42": {
      "id": "mod_cargo_pod_rts42",
      "short": "KI",
      "name": "Frachtkiste",
      "slot": "pod",
      "size": "S",
      "cpu": 0,
      "powergrid": 0,
      "volume": 25,
      "mass": 1400,
      "attributes": {},
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_harness_1": {
      "id": "mod_harness_1",
      "short": "KB1",
      "name": "Kabelbaum S I",
      "slot": "harness",
      "size": "S",
      "cpu": 2,
      "powergrid": 2,
      "volume": 1,
      "mass": 300,
      "attributes": {
        "harness_throughput": 175,
        "harness_loss": 0.08
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_harness_2": {
      "id": "mod_harness_2",
      "short": "KB2",
      "name": "Kabelbaum S II",
      "slot": "harness",
      "size": "S",
      "cpu": 3,
      "powergrid": 3,
      "volume": 1,
      "mass": 350,
      "attributes": {
        "harness_throughput": 220,
        "harness_loss": 0.05
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_harness_m1": {
      "id": "mod_harness_m1",
      "short": "KM1",
      "name": "Kabelbaum M I",
      "slot": "harness",
      "size": "M",
      "cpu": 4,
      "powergrid": 5,
      "volume": 2,
      "mass": 600,
      "attributes": {
        "harness_throughput": 260,
        "harness_loss": 0.08
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_harness_m2": {
      "id": "mod_harness_m2",
      "short": "KM2",
      "name": "Kabelbaum M II",
      "slot": "harness",
      "size": "M",
      "cpu": 6,
      "powergrid": 7,
      "volume": 2,
      "mass": 700,
      "attributes": {
        "harness_throughput": 325,
        "harness_loss": 0.05
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_harness_l1": {
      "id": "mod_harness_l1",
      "short": "KL1",
      "name": "Kabelbaum L I",
      "slot": "harness",
      "size": "L",
      "cpu": 6,
      "powergrid": 8,
      "volume": 3,
      "mass": 1000,
      "attributes": {
        "harness_throughput": 375,
        "harness_loss": 0.08
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_harness_l2": {
      "id": "mod_harness_l2",
      "short": "KL2",
      "name": "Kabelbaum L II",
      "slot": "harness",
      "size": "L",
      "cpu": 9,
      "powergrid": 11,
      "volume": 3,
      "mass": 1200,
      "attributes": {
        "harness_throughput": 470,
        "harness_loss": 0.05
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_mining_laser_1": {
      "id": "mod_mining_laser_1",
      "short": "BL1",
      "name": "Bergbaulaser I",
      "slot": "high",
      "size": "S",
      "cpu": 10,
      "powergrid": 20,
      "volume": 5,
      "mass": 900,
      "attributes": {
        "mining_range": 10000,
        "mining_cycle": 30,
        "mining_yield": 15,
        "mining_laser_tier": 1,
        "mining_lens_cycles": 10,
        "mining_laser_draw": 90
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_mining_laser_2": {
      "id": "mod_mining_laser_2",
      "short": "BL2",
      "name": "Bergbaulaser II",
      "slot": "high",
      "size": "S",
      "cpu": 14,
      "powergrid": 28,
      "volume": 5,
      "mass": 1000,
      "attributes": {
        "mining_range": 12000,
        "mining_cycle": 30,
        "mining_yield": 25,
        "mining_laser_tier": 2,
        "mining_lens_cycles": 10,
        "mining_laser_draw": 140
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_scrap_cutter": {
      "id": "mod_scrap_cutter",
      "short": "SS1",
      "name": "Schrottschneider",
      "slot": "high",
      "size": "S",
      "cpu": 12,
      "powergrid": 24,
      "volume": 5,
      "mass": 1100,
      "attributes": {
        "scrap_cut_range": 2000,
        "scrap_cut_firing_draw": 0.25
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": {
        "mode": "toggle",
        "draw_kw": 100,
        "cooldown_seconds": 0,
        "tool": "scrap_cutter"
      }
    },
    "mod_warp_rescue_1": {
      "id": "mod_warp_rescue_1",
      "short": "WR1",
      "name": "Warp-Reparaturmodul",
      "slot": "high",
      "size": "S",
      "cpu": 40,
      "powergrid": 60,
      "volume": 12,
      "mass": 6000,
      "attributes": {
        "warp_rescue_range": 2500,
        "warp_rescue_condition": 15,
        "warp_rescue_puzzle_size": 6,
        "warp_rescue_puzzle_seconds": 120,
        "warp_rescue_puzzle_blocked": 0.2
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": {
        "mode": "pulse",
        "draw_kw": 200,
        "duration_seconds": 30,
        "cooldown_seconds": 60,
        "tool": "warp_rescue"
      }
    },
    "mod_smelter_1": {
      "id": "mod_smelter_1",
      "short": "SM1",
      "name": "Schmelze an Bord I",
      "slot": "mid",
      "size": "S",
      "cpu": 8,
      "powergrid": 12,
      "volume": 6,
      "mass": 2000,
      "attributes": {},
      "weapon": null,
      "facility": "ship_smelter",
      "jump": false,
      "active": null
    },
    "mod_solar_1": {
      "id": "mod_solar_1",
      "short": "SO1",
      "name": "Solarzelle I",
      "slot": "mid",
      "size": "S",
      "cpu": 5,
      "powergrid": 2,
      "volume": 3,
      "mass": 400,
      "attributes": {
        "solar_output": 120
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_battery_1": {
      "id": "mod_battery_1",
      "short": "BT1",
      "name": "Batterie I",
      "slot": "low",
      "size": "S",
      "cpu": 3,
      "powergrid": 4,
      "volume": 2,
      "mass": 600,
      "attributes": {
        "battery_capacity": 3
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_cargo_expander_1": {
      "id": "mod_cargo_expander_1",
      "short": "FE1",
      "name": "Frachtraumerweiterung I",
      "slot": "low",
      "size": "S",
      "cpu": 4,
      "powergrid": 2,
      "volume": 5,
      "mass": 2000,
      "attributes": {
        "cargo_capacity_bonus": 0.33,
        "max_velocity_bonus": -0.05
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_cargo_expander_2": {
      "id": "mod_cargo_expander_2",
      "short": "FE2",
      "name": "Frachtraumerweiterung II",
      "slot": "low",
      "size": "S",
      "cpu": 6,
      "powergrid": 3,
      "volume": 8,
      "mass": 3500,
      "attributes": {
        "cargo_capacity_bonus": 0.5,
        "max_velocity_bonus": -0.1
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_battery_2": {
      "id": "mod_battery_2",
      "short": "BT2",
      "name": "Batterie II",
      "slot": "low",
      "size": "S",
      "cpu": 5,
      "powergrid": 6,
      "volume": 2,
      "mass": 900,
      "attributes": {
        "battery_capacity": 8
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_deflector": {
      "id": "mod_deflector",
      "short": "DEF",
      "name": "Deflektor-Modul I",
      "slot": "mid",
      "size": "S",
      "cpu": 15,
      "powergrid": 30,
      "volume": 5,
      "mass": 800,
      "attributes": {
        "deflector_capacity": 6000,
        "deflector_recharge_time": 240
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_deflector_2": {
      "id": "mod_deflector_2",
      "short": "DEF2",
      "name": "Deflektor-Modul II",
      "slot": "mid",
      "size": "S",
      "cpu": 15,
      "powergrid": 30,
      "volume": 6,
      "mass": 1000,
      "attributes": {
        "deflector_capacity": 9000,
        "deflector_recharge_time": 240
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_power_amplifier": {
      "id": "mod_power_amplifier",
      "short": "EV1",
      "name": "Energieverstärker",
      "slot": "low",
      "size": "S",
      "cpu": 8,
      "powergrid": 3,
      "volume": 3,
      "mass": 500,
      "attributes": {
        "harness_throughput_bonus": 0.25
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_collector_large": {
      "id": "mod_collector_large",
      "short": "GS1",
      "name": "Großer Sammler",
      "slot": "mid",
      "size": "S",
      "cpu": 6,
      "powergrid": 8,
      "volume": 8,
      "mass": 1500,
      "attributes": {
        "collector_range_bonus": 1.5,
        "idle_draw": 4
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_deflector_booster_1": {
      "id": "mod_deflector_booster_1",
      "short": "DV1",
      "name": "Deflektorverstärker I",
      "slot": "mid",
      "size": "S",
      "cpu": 10,
      "powergrid": 6,
      "volume": 5,
      "mass": 1200,
      "attributes": {
        "deflector_capacity_bonus": 0.37,
        "idle_draw": 6
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_deflector_booster_2": {
      "id": "mod_deflector_booster_2",
      "short": "DV2",
      "name": "Deflektorverstärker II",
      "slot": "mid",
      "size": "S",
      "cpu": 14,
      "powergrid": 9,
      "volume": 7,
      "mass": 1800,
      "attributes": {
        "deflector_capacity_bonus": 0.55,
        "idle_draw": 9
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_deflector_relay": {
      "id": "mod_deflector_relay",
      "short": "DTG",
      "name": "Deflektor-Taktgeber",
      "slot": "low",
      "size": "S",
      "cpu": 6,
      "powergrid": 4,
      "volume": 4,
      "mass": 1000,
      "attributes": {
        "deflector_recharge_time_bonus": -0.15,
        "deflector_capacity_bonus": -0.1
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_armor_plate_1": {
      "id": "mod_armor_plate_1",
      "short": "PP1",
      "name": "Panzerplatte I",
      "slot": "low",
      "size": "S",
      "cpu": 2,
      "powergrid": 6,
      "volume": 10,
      "mass": 6000,
      "attributes": {
        "ablator_capacity_bonus": 0.37,
        "acceleration_bonus": -0.05,
        "turn_acceleration_bonus": -0.05
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_armor_plate_2": {
      "id": "mod_armor_plate_2",
      "short": "PP2",
      "name": "Panzerplatte II",
      "slot": "low",
      "size": "S",
      "cpu": 3,
      "powergrid": 9,
      "volume": 14,
      "mass": 9000,
      "attributes": {
        "ablator_capacity_bonus": 0.55,
        "acceleration_bonus": -0.075,
        "turn_acceleration_bonus": -0.075
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_structure_reinforcement": {
      "id": "mod_structure_reinforcement",
      "short": "STV",
      "name": "Strukturverstärkung",
      "slot": "low",
      "size": "S",
      "cpu": 3,
      "powergrid": 5,
      "volume": 8,
      "mass": 4000,
      "attributes": {
        "structure_capacity_bonus": 0.2,
        "max_velocity_bonus": -0.05
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_alignment_aid": {
      "id": "mod_alignment_aid",
      "short": "AH1",
      "name": "Ausrichthilfe",
      "slot": "mid",
      "size": "S",
      "cpu": 8,
      "powergrid": 4,
      "volume": 4,
      "mass": 800,
      "attributes": {
        "turn_rate_bonus": 0.2,
        "turn_acceleration_bonus": 0.2,
        "idle_draw": 5
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_overdrive": {
      "id": "mod_overdrive",
      "short": "SBV",
      "name": "Schubverstärker",
      "slot": "low",
      "size": "S",
      "cpu": 4,
      "powergrid": 5,
      "volume": 5,
      "mass": 1200,
      "attributes": {
        "max_velocity_bonus": 0.1,
        "cargo_capacity_bonus": -0.1
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_nanofiber": {
      "id": "mod_nanofiber",
      "short": "LBS",
      "name": "Leichtbaustreben",
      "slot": "low",
      "size": "S",
      "cpu": 3,
      "powergrid": 2,
      "volume": 4,
      "mass": 500,
      "attributes": {
        "acceleration_bonus": 0.15,
        "turn_rate_bonus": 0.15,
        "turn_acceleration_bonus": 0.15,
        "ablator_capacity_bonus": -0.1
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_targeting_computer": {
      "id": "mod_targeting_computer",
      "short": "ZR1",
      "name": "Zielrechner",
      "slot": "mid",
      "size": "S",
      "cpu": 12,
      "powergrid": 3,
      "volume": 3,
      "mass": 500,
      "attributes": {
        "lock_time_bonus": -0.25,
        "lock_range_bonus": 0.2
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_heat_sink_1": {
      "id": "mod_heat_sink_1",
      "short": "KK1",
      "name": "Kühlkörper I",
      "slot": "low",
      "size": "S",
      "cpu": 4,
      "powergrid": 3,
      "volume": 5,
      "mass": 1500,
      "attributes": {
        "signature_radius_bonus": -0.2
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_heat_sink_2": {
      "id": "mod_heat_sink_2",
      "short": "KK2",
      "name": "Kühlkörper II",
      "slot": "low",
      "size": "S",
      "cpu": 5,
      "powergrid": 4,
      "volume": 5,
      "mass": 1600,
      "attributes": {
        "signature_radius_bonus": -0.3
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_dynamo_regulator": {
      "id": "mod_dynamo_regulator",
      "short": "DYR",
      "name": "Dynamo-Regler",
      "slot": "low",
      "size": "S",
      "cpu": 5,
      "powergrid": 2,
      "volume": 4,
      "mass": 1000,
      "attributes": {
        "dynamo_output_bonus": 0.15
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_mining_upgrade": {
      "id": "mod_mining_upgrade",
      "short": "ABV",
      "name": "Abbauverstärker",
      "slot": "low",
      "size": "S",
      "cpu": 10,
      "powergrid": 4,
      "volume": 4,
      "mass": 800,
      "attributes": {
        "mining_yield_bonus": 0.1
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_weapon_amplifier": {
      "id": "mod_weapon_amplifier",
      "short": "WV1",
      "name": "Waffenverstärker",
      "slot": "low",
      "size": "S",
      "cpu": 12,
      "powergrid": 4,
      "volume": 4,
      "mass": 800,
      "attributes": {
        "weapon_damage_bonus": 0.1,
        "idle_draw": 8
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_rail_stabilizer": {
      "id": "mod_rail_stabilizer",
      "short": "RST",
      "name": "Railgun-Stabilisator",
      "slot": "low",
      "size": "S",
      "cpu": 6,
      "powergrid": 2,
      "volume": 4,
      "mass": 900,
      "attributes": {
        "weapon_damage_ballistic_bonus": 0.1,
        "weapon_cycle_ballistic_bonus": -0.08
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_ion_focuser": {
      "id": "mod_ion_focuser",
      "short": "IFK",
      "name": "Ionenfokussierer",
      "slot": "low",
      "size": "S",
      "cpu": 6,
      "powergrid": 2,
      "volume": 4,
      "mass": 900,
      "attributes": {
        "weapon_damage_ion_bonus": 0.1,
        "weapon_cycle_ion_bonus": -0.08
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_missile_guidance": {
      "id": "mod_missile_guidance",
      "short": "RLK",
      "name": "Raketenlenkung",
      "slot": "low",
      "size": "S",
      "cpu": 6,
      "powergrid": 2,
      "volume": 4,
      "mass": 900,
      "attributes": {
        "weapon_damage_antimatter_bonus": 0.1,
        "weapon_cycle_antimatter_bonus": -0.08
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_tracking_computer": {
      "id": "mod_tracking_computer",
      "short": "NFR",
      "name": "Nachführrechner",
      "slot": "mid",
      "size": "S",
      "cpu": 12,
      "powergrid": 3,
      "volume": 3,
      "mass": 500,
      "attributes": {
        "weapon_tracking_bonus": 0.15
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_range_amplifier": {
      "id": "mod_range_amplifier",
      "short": "RWV",
      "name": "Reichweitenverstärker",
      "slot": "low",
      "size": "S",
      "cpu": 8,
      "powergrid": 2,
      "volume": 4,
      "mass": 700,
      "attributes": {
        "weapon_range_bonus": 0.15
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_resist_ion_1": {
      "id": "mod_resist_ion_1",
      "short": "RI1",
      "name": "Resistenzbeschichtung Ionen I",
      "slot": "low",
      "size": "S",
      "cpu": 2,
      "powergrid": 3,
      "volume": 5,
      "mass": 1500,
      "attributes": {
        "resist_deflector_ion": 0.15,
        "resist_ablator_ion": 0.15
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_resist_ion_2": {
      "id": "mod_resist_ion_2",
      "short": "RI2",
      "name": "Resistenzbeschichtung Ionen II",
      "slot": "low",
      "size": "S",
      "cpu": 3,
      "powergrid": 5,
      "volume": 5,
      "mass": 2500,
      "attributes": {
        "resist_deflector_ion": 0.25,
        "resist_ablator_ion": 0.25
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_resist_ballistic_1": {
      "id": "mod_resist_ballistic_1",
      "short": "RB1",
      "name": "Resistenzbeschichtung Ballistik I",
      "slot": "low",
      "size": "S",
      "cpu": 2,
      "powergrid": 3,
      "volume": 5,
      "mass": 1500,
      "attributes": {
        "resist_deflector_ballistic": 0.15,
        "resist_ablator_ballistic": 0.15
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_resist_ballistic_2": {
      "id": "mod_resist_ballistic_2",
      "short": "RB2",
      "name": "Resistenzbeschichtung Ballistik II",
      "slot": "low",
      "size": "S",
      "cpu": 3,
      "powergrid": 5,
      "volume": 5,
      "mass": 2500,
      "attributes": {
        "resist_deflector_ballistic": 0.25,
        "resist_ablator_ballistic": 0.25
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_resist_antimatter_1": {
      "id": "mod_resist_antimatter_1",
      "short": "RA1",
      "name": "Resistenzbeschichtung Antimaterie I",
      "slot": "low",
      "size": "S",
      "cpu": 2,
      "powergrid": 3,
      "volume": 5,
      "mass": 1500,
      "attributes": {
        "resist_deflector_antimatter": 0.15,
        "resist_ablator_antimatter": 0.15
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_resist_antimatter_2": {
      "id": "mod_resist_antimatter_2",
      "short": "RA2",
      "name": "Resistenzbeschichtung Antimaterie II",
      "slot": "low",
      "size": "S",
      "cpu": 3,
      "powergrid": 5,
      "volume": 5,
      "mass": 2500,
      "attributes": {
        "resist_deflector_antimatter": 0.25,
        "resist_ablator_antimatter": 0.25
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_afterburner": {
      "id": "mod_afterburner",
      "short": "NB1",
      "name": "Nachbrenner",
      "slot": "mid",
      "size": "S",
      "cpu": 8,
      "powergrid": 10,
      "volume": 5,
      "mass": 1000,
      "attributes": {},
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": {
        "mode": "toggle",
        "draw_kw": 80,
        "cooldown_seconds": 0,
        "attributes": {
          "max_velocity_bonus": 0.5,
          "signature_radius_bonus": 0.5
        }
      }
    },
    "mod_deflector_recharger": {
      "id": "mod_deflector_recharger",
      "short": "DNL",
      "name": "Deflektor-Nachlader",
      "slot": "mid",
      "size": "S",
      "cpu": 18,
      "powergrid": 20,
      "volume": 5,
      "mass": 1000,
      "attributes": {},
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": {
        "mode": "pulse",
        "draw_kw": 250,
        "duration_seconds": 5,
        "cooldown_seconds": 30,
        "deflector_restore": 0.4
      }
    },
    "mod_deflector_hardener": {
      "id": "mod_deflector_hardener",
      "short": "DH1",
      "name": "Deflektor-Härter",
      "slot": "mid",
      "size": "S",
      "cpu": 14,
      "powergrid": 3,
      "volume": 5,
      "mass": 900,
      "attributes": {},
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": {
        "mode": "toggle",
        "draw_kw": 60,
        "attributes": {
          "resist_deflector_ion": 0.3,
          "resist_deflector_ballistic": 0.3,
          "resist_deflector_antimatter": 0.3
        }
      }
    },
    "mod_nanite_repair": {
      "id": "mod_nanite_repair",
      "short": "NR1",
      "name": "Nanitenreparatur",
      "slot": "mid",
      "size": "S",
      "cpu": 12,
      "powergrid": 15,
      "volume": 6,
      "mass": 1200,
      "attributes": {},
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": {
        "mode": "pulse",
        "draw_kw": 150,
        "duration_seconds": 5,
        "cooldown_seconds": 20,
        "ablator_restore": 0.25,
        "consumes": "consumable_nanite_paste",
        "consumes_per_use": 1
      }
    },
    "mod_stasis_web": {
      "id": "mod_stasis_web",
      "short": "SN1",
      "name": "Stasis-Netz",
      "slot": "mid",
      "size": "S",
      "cpu": 12,
      "powergrid": 6,
      "volume": 5,
      "mass": 900,
      "attributes": {},
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": {
        "mode": "toggle",
        "draw_kw": 50,
        "range": 15000,
        "target_attributes": {
          "max_velocity_bonus": -0.6
        }
      }
    },
    "mod_target_painter": {
      "id": "mod_target_painter",
      "short": "ZM1",
      "name": "Zielmarkierer",
      "slot": "mid",
      "size": "S",
      "cpu": 10,
      "powergrid": 4,
      "volume": 4,
      "mass": 600,
      "attributes": {},
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": {
        "mode": "toggle",
        "draw_kw": 30,
        "range": 30000,
        "target_attributes": {
          "signature_radius_bonus": 0.3
        }
      }
    },
    "mod_warp_disruptor_1": {
      "id": "mod_warp_disruptor_1",
      "short": "WS1",
      "name": "Warp-Störer I",
      "slot": "mid",
      "size": "S",
      "cpu": 15,
      "powergrid": 10,
      "volume": 6,
      "mass": 1200,
      "attributes": {},
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": {
        "mode": "toggle",
        "draw_kw": 60,
        "range": 10000,
        "attributes": {
          "signature_radius_bonus": 0.25
        },
        "target_attributes": {
          "warp_disruption": 1
        }
      }
    },
    "mod_warp_disruptor_2": {
      "id": "mod_warp_disruptor_2",
      "short": "WS2",
      "name": "Warp-Störer II",
      "slot": "mid",
      "size": "S",
      "cpu": 18,
      "powergrid": 14,
      "volume": 7,
      "mass": 1500,
      "attributes": {},
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": {
        "mode": "toggle",
        "draw_kw": 140,
        "range": 15000,
        "attributes": {
          "signature_radius_bonus": 0.25
        },
        "target_attributes": {
          "warp_disruption": 2
        }
      }
    },
    "mod_warp_stabilizer": {
      "id": "mod_warp_stabilizer",
      "short": "WST",
      "name": "Warp-Stabilisator",
      "slot": "low",
      "size": "S",
      "cpu": 10,
      "powergrid": 2,
      "volume": 4,
      "mass": 1500,
      "attributes": {
        "warp_stability": 1
      },
      "weapon": null,
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_ion_cannon_1": {
      "id": "mod_ion_cannon_1",
      "short": "IK1",
      "name": "Ionenkanone I",
      "slot": "high",
      "size": "S",
      "cpu": 15,
      "powergrid": 35,
      "volume": 6,
      "mass": 1400,
      "attributes": {},
      "weapon": {
        "damage_type": "ion",
        "damage": 285,
        "cycle": 3,
        "optimal_range": 5000,
        "max_range": 9000,
        "tracking": 0.45,
        "power_draw": 60,
        "visual": "beam"
      },
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_railgun_1": {
      "id": "mod_railgun_1",
      "short": "RG1",
      "name": "Railgun I",
      "slot": "high",
      "size": "S",
      "cpu": 12,
      "powergrid": 25,
      "volume": 8,
      "mass": 2200,
      "attributes": {},
      "weapon": {
        "damage_type": "ballistic",
        "damage": 380,
        "cycle": 4,
        "optimal_range": 3000,
        "max_range": 6000,
        "tracking": 0.35,
        "ammo": "ammo_rail_slug_1",
        "ammo_per_shot": 1,
        "visual": "projectile"
      },
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_antimatter_launcher_1": {
      "id": "mod_antimatter_launcher_1",
      "short": "AR1",
      "name": "AM-Raketenwerfer I",
      "slot": "high",
      "size": "S",
      "cpu": 18,
      "powergrid": 20,
      "volume": 10,
      "mass": 1800,
      "attributes": {},
      "weapon": {
        "damage_type": "antimatter",
        "damage": 1140,
        "cycle": 12,
        "optimal_range": 10000,
        "max_range": 13000,
        "tracking": 0,
        "ammo": "missile_antimatter_1",
        "ammo_per_shot": 1,
        "projectile_speed": 1500,
        "explosion_radius": 60,
        "visual": "missile"
      },
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_ion_cannon_long": {
      "id": "mod_ion_cannon_long",
      "short": "ILR",
      "name": "Langrohr-Ionenkanone",
      "slot": "high",
      "size": "S",
      "cpu": 18,
      "powergrid": 45,
      "volume": 9,
      "mass": 2000,
      "attributes": {},
      "weapon": {
        "damage_type": "ion",
        "damage": 285,
        "cycle": 3,
        "optimal_range": 9000,
        "max_range": 14000,
        "tracking": 0.3,
        "power_draw": 110,
        "visual": "beam"
      },
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_ion_cannon_2": {
      "id": "mod_ion_cannon_2",
      "short": "IK2",
      "name": "Ionenkanone II",
      "slot": "high",
      "size": "S",
      "cpu": 15,
      "powergrid": 35,
      "volume": 7,
      "mass": 1700,
      "attributes": {},
      "weapon": {
        "damage_type": "ion",
        "damage": 427,
        "cycle": 3,
        "optimal_range": 5000,
        "max_range": 9000,
        "tracking": 0.45,
        "power_draw": 75,
        "visual": "beam"
      },
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_railgun_2": {
      "id": "mod_railgun_2",
      "short": "RG2",
      "name": "Railgun II",
      "slot": "high",
      "size": "S",
      "cpu": 12,
      "powergrid": 25,
      "volume": 9,
      "mass": 2600,
      "attributes": {},
      "weapon": {
        "damage_type": "ballistic",
        "damage": 570,
        "cycle": 4,
        "optimal_range": 3000,
        "max_range": 6000,
        "tracking": 0.35,
        "ammo": "ammo_rail_slug_1",
        "ammo_per_shot": 1,
        "visual": "projectile"
      },
      "facility": null,
      "jump": false,
      "active": null
    },
    "mod_antimatter_launcher_2": {
      "id": "mod_antimatter_launcher_2",
      "short": "AR2",
      "name": "AM-Raketenwerfer II",
      "slot": "high",
      "size": "S",
      "cpu": 18,
      "powergrid": 20,
      "volume": 11,
      "mass": 2100,
      "attributes": {},
      "weapon": {
        "damage_type": "antimatter",
        "damage": 1140,
        "cycle": 8,
        "optimal_range": 10000,
        "max_range": 13000,
        "tracking": 0,
        "ammo": "missile_antimatter_1",
        "ammo_per_shot": 1,
        "projectile_speed": 1500,
        "explosion_radius": 60,
        "visual": "missile"
      },
      "facility": null,
      "jump": false,
      "active": null
    }
  },
  "damageTypes": {
    "ion": {
      "id": "ion",
      "name": "Ionen",
      "description": "Energie — stark gegen den Deflektor.",
      "color": "#6ec8ff",
      "effectiveness": {
        "deflector": 1,
        "ablator": 0.5,
        "structure": 0.7
      }
    },
    "ballistic": {
      "id": "ballistic",
      "name": "Ballistisch",
      "description": "Wucht — stark gegen den Ablator.",
      "color": "#ffb45a",
      "effectiveness": {
        "deflector": 0.7,
        "ablator": 1,
        "structure": 0.5
      }
    },
    "antimatter": {
      "id": "antimatter",
      "name": "Antimaterie",
      "description": "Explosion — stark gegen die Strukturintegrität und große Ziele.",
      "color": "#c882ff",
      "effectiveness": {
        "deflector": 0.5,
        "ablator": 0.7,
        "structure": 1
      }
    }
  },
  "enemyHulls": {
    "npc_swarmer": {
      "id": "npc_swarmer",
      "name": "Schwärmer",
      "maxVelocity": 180,
      "signatureRadius": 20,
      "deflector": 630,
      "deflectorRechargeTime": 150,
      "ablator": 0,
      "structure": 400,
      "repairPerSec": 0,
      "bounty": 1200,
      "totalDps": 25,
      "dpsByType": {
        "ion": 25
      },
      "lootAlienShards": 40,
      "wreckFieldChance": 0,
      "lootChances": {
        "alien_fragment": 0.05,
        "trade_xeno_capacitor": 0.03
      }
    },
    "npc_guard": {
      "id": "npc_guard",
      "name": "Wächter",
      "maxVelocity": 120,
      "signatureRadius": 40,
      "deflector": 0,
      "deflectorRechargeTime": 120,
      "ablator": 2200,
      "structure": 800,
      "repairPerSec": 0,
      "bounty": 2600,
      "totalDps": 40,
      "dpsByType": {
        "ballistic": 40
      },
      "lootAlienShards": 60,
      "wreckFieldChance": 0.1,
      "lootChances": {
        "alien_fragment": 0.05,
        "salvage_wreck_parts": 0.3,
        "salvage_damaged_ion_cannon": 0.05,
        "trade_xeno_resonator": 0.04,
        "trade_xeno_capacitor": 0.04
      }
    },
    "npc_artillery": {
      "id": "npc_artillery",
      "name": "Artillerie",
      "maxVelocity": 60,
      "signatureRadius": 90,
      "deflector": 0,
      "deflectorRechargeTime": 120,
      "ablator": 3500,
      "structure": 1800,
      "repairPerSec": 0,
      "bounty": 4460,
      "totalDps": 70,
      "dpsByType": {
        "antimatter": 70
      },
      "lootAlienShards": 100,
      "wreckFieldChance": 0.2,
      "lootChances": {
        "alien_fragment": 0.05,
        "salvage_wreck_parts": 0.5,
        "salvage_damaged_ion_cannon": 0.08
      }
    },
    "npc_repairer": {
      "id": "npc_repairer",
      "name": "Reparierer",
      "maxVelocity": 110,
      "signatureRadius": 45,
      "deflector": 1800,
      "deflectorRechargeTime": 90,
      "ablator": 0,
      "structure": 900,
      "repairPerSec": 40,
      "bounty": 1100,
      "totalDps": 0,
      "dpsByType": {},
      "lootAlienShards": 40,
      "wreckFieldChance": 0.5,
      "lootChances": {
        "alien_fragment": 0.05,
        "salvage_wreck_parts": 0.3,
        "trade_xeno_resonator": 0.05
      }
    },
    "npc_flagship": {
      "id": "npc_flagship",
      "name": "Flaggschiff",
      "maxVelocity": 50,
      "signatureRadius": 150,
      "deflector": 6000,
      "deflectorRechargeTime": 180,
      "ablator": 6000,
      "structure": 4000,
      "repairPerSec": 0,
      "bounty": 20350,
      "totalDps": 120,
      "dpsByType": {
        "ballistic": 60,
        "ion": 60
      },
      "lootAlienShards": 250,
      "wreckFieldChance": 1,
      "lootChances": {
        "alien_fragment": 1,
        "salvage_wreck_parts": 1,
        "blueprint_deflector_2": 0.15,
        "blueprint_deflector_booster_2": 0.15,
        "blueprint_resist_ion_2": 0.15,
        "blueprint_jump_drive": 0.1,
        "blueprint_ion_cannon_long": 0.06,
        "blueprint_warp_disruptor_2": 0.06,
        "blueprint_heat_sink_2": 0.06,
        "blueprint_deflector_recharger": 0.06
      }
    },
    "npc_dreadnought": {
      "id": "npc_dreadnought",
      "name": "Dreadnought",
      "maxVelocity": 30,
      "signatureRadius": 450,
      "deflector": 18000,
      "deflectorRechargeTime": 180,
      "ablator": 18000,
      "structure": 12000,
      "repairPerSec": 0,
      "bounty": 74480,
      "totalDps": 360,
      "dpsByType": {
        "ballistic": 180,
        "ion": 180
      },
      "lootAlienShards": 750,
      "wreckFieldChance": 1,
      "lootChances": {
        "alien_fragment": 1,
        "salvage_wreck_parts": 1,
        "blueprint_deflector_2": 0.45,
        "blueprint_deflector_booster_2": 0.45,
        "blueprint_resist_ion_2": 0.45,
        "blueprint_jump_drive": 0.3,
        "blueprint_ion_cannon_long": 0.18,
        "blueprint_warp_disruptor_2": 0.18,
        "blueprint_heat_sink_2": 0.18,
        "blueprint_deflector_recharger": 0.18
      }
    }
  },
  "waveSets": {
    "waves_alien": {
      "id": "waves_alien",
      "name": "Alien-Wachen (fünf Wellen)",
      "pauseSeconds": 45,
      "waves": [
        {
          "enemies": [
            {
              "hull": "npc_swarmer",
              "count": 1
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_swarmer",
              "count": 3
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_guard",
              "count": 3
            },
            {
              "hull": "npc_swarmer",
              "count": 2
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_artillery",
              "count": 2
            },
            {
              "hull": "npc_repairer",
              "count": 1
            },
            {
              "hull": "npc_guard",
              "count": 2
            },
            {
              "hull": "npc_swarmer",
              "count": 2
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_flagship",
              "count": 1
            },
            {
              "hull": "npc_guard",
              "count": 2
            }
          ]
        }
      ],
      "reinforcement": {
        "hull": "npc_swarmer",
        "every_seconds": 45
      }
    },
    "waves_alien_easy": {
      "id": "waves_alien_easy",
      "name": "Alien-Wachen (fünf Wellen, leicht)",
      "pauseSeconds": 45,
      "waves": [
        {
          "enemies": [
            {
              "hull": "npc_swarmer",
              "count": 1
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_swarmer",
              "count": 3
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_guard",
              "count": 3
            },
            {
              "hull": "npc_swarmer",
              "count": 2
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_artillery",
              "count": 2
            },
            {
              "hull": "npc_repairer",
              "count": 1
            },
            {
              "hull": "npc_guard",
              "count": 2
            },
            {
              "hull": "npc_swarmer",
              "count": 2
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_flagship",
              "count": 1
            },
            {
              "hull": "npc_guard",
              "count": 2
            }
          ]
        }
      ],
      "reinforcement": {
        "hull": "npc_swarmer",
        "every_seconds": 45
      }
    },
    "waves_alien_light": {
      "id": "waves_alien_light",
      "name": "Alien-Wachen (drei Wellen, leicht)",
      "pauseSeconds": 45,
      "waves": [
        {
          "enemies": [
            {
              "hull": "npc_guard",
              "count": 1
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_swarmer",
              "count": 3
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_guard",
              "count": 3
            },
            {
              "hull": "npc_swarmer",
              "count": 2
            }
          ]
        }
      ],
      "reinforcement": {
        "hull": "npc_swarmer",
        "every_seconds": 45
      }
    },
    "waves_alien_escort": {
      "id": "waves_alien_escort",
      "name": "Alien-Wachen (fünf Wellen, starker Begleitschutz)",
      "pauseSeconds": 45,
      "waves": [
        {
          "enemies": [
            {
              "hull": "npc_swarmer",
              "count": 1
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_swarmer",
              "count": 3
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_guard",
              "count": 3
            },
            {
              "hull": "npc_swarmer",
              "count": 2
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_artillery",
              "count": 2
            },
            {
              "hull": "npc_repairer",
              "count": 1
            },
            {
              "hull": "npc_guard",
              "count": 2
            },
            {
              "hull": "npc_swarmer",
              "count": 2
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_flagship",
              "count": 1
            },
            {
              "hull": "npc_guard",
              "count": 4
            }
          ]
        }
      ],
      "reinforcement": {
        "hull": "npc_swarmer",
        "every_seconds": 45
      }
    },
    "waves_alien_escort_4": {
      "id": "waves_alien_escort_4",
      "name": "Alien-Wachen (fünf Wellen, starker Begleitschutz)",
      "pauseSeconds": 45,
      "waves": [
        {
          "enemies": [
            {
              "hull": "npc_swarmer",
              "count": 1
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_swarmer",
              "count": 3
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_guard",
              "count": 3
            },
            {
              "hull": "npc_swarmer",
              "count": 2
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_artillery",
              "count": 2
            },
            {
              "hull": "npc_repairer",
              "count": 1
            },
            {
              "hull": "npc_guard",
              "count": 2
            },
            {
              "hull": "npc_swarmer",
              "count": 2
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_flagship",
              "count": 1
            },
            {
              "hull": "npc_guard",
              "count": 4
            }
          ]
        }
      ],
      "reinforcement": {
        "hull": "npc_swarmer",
        "every_seconds": 45
      }
    },
    "waves_alien_escort_5": {
      "id": "waves_alien_escort_5",
      "name": "Alien-Wachen (fünf Wellen, starker Begleitschutz)",
      "pauseSeconds": 45,
      "waves": [
        {
          "enemies": [
            {
              "hull": "npc_swarmer",
              "count": 1
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_swarmer",
              "count": 3
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_guard",
              "count": 3
            },
            {
              "hull": "npc_swarmer",
              "count": 2
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_artillery",
              "count": 2
            },
            {
              "hull": "npc_repairer",
              "count": 1
            },
            {
              "hull": "npc_guard",
              "count": 2
            },
            {
              "hull": "npc_swarmer",
              "count": 2
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_flagship",
              "count": 1
            },
            {
              "hull": "npc_guard",
              "count": 4
            }
          ]
        }
      ],
      "reinforcement": {
        "hull": "npc_swarmer",
        "every_seconds": 45
      }
    },
    "waves_alien_strong": {
      "id": "waves_alien_strong",
      "name": "Alien-Wachen (fünf Wellen, zwei Flaggschiffe)",
      "pauseSeconds": 45,
      "waves": [
        {
          "enemies": [
            {
              "hull": "npc_swarmer",
              "count": 1
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_swarmer",
              "count": 3
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_guard",
              "count": 3
            },
            {
              "hull": "npc_swarmer",
              "count": 2
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_artillery",
              "count": 2
            },
            {
              "hull": "npc_repairer",
              "count": 1
            },
            {
              "hull": "npc_guard",
              "count": 2
            },
            {
              "hull": "npc_swarmer",
              "count": 2
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_flagship",
              "count": 2
            },
            {
              "hull": "npc_guard",
              "count": 2
            }
          ]
        }
      ],
      "reinforcement": {
        "hull": "npc_swarmer",
        "every_seconds": 45
      }
    },
    "waves_alien_strong_4": {
      "id": "waves_alien_strong_4",
      "name": "Alien-Wachen (fünf Wellen, zwei Flaggschiffe)",
      "pauseSeconds": 45,
      "waves": [
        {
          "enemies": [
            {
              "hull": "npc_swarmer",
              "count": 1
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_swarmer",
              "count": 3
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_guard",
              "count": 3
            },
            {
              "hull": "npc_swarmer",
              "count": 2
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_artillery",
              "count": 2
            },
            {
              "hull": "npc_repairer",
              "count": 1
            },
            {
              "hull": "npc_guard",
              "count": 2
            },
            {
              "hull": "npc_swarmer",
              "count": 2
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_flagship",
              "count": 2
            },
            {
              "hull": "npc_guard",
              "count": 2
            }
          ]
        }
      ],
      "reinforcement": {
        "hull": "npc_swarmer",
        "every_seconds": 45
      }
    },
    "waves_alien_strong_5": {
      "id": "waves_alien_strong_5",
      "name": "Alien-Wachen (fünf Wellen, zwei Flaggschiffe)",
      "pauseSeconds": 45,
      "waves": [
        {
          "enemies": [
            {
              "hull": "npc_swarmer",
              "count": 1
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_swarmer",
              "count": 3
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_guard",
              "count": 3
            },
            {
              "hull": "npc_swarmer",
              "count": 2
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_artillery",
              "count": 2
            },
            {
              "hull": "npc_repairer",
              "count": 1
            },
            {
              "hull": "npc_guard",
              "count": 2
            },
            {
              "hull": "npc_swarmer",
              "count": 2
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_flagship",
              "count": 2
            },
            {
              "hull": "npc_guard",
              "count": 2
            }
          ]
        }
      ],
      "reinforcement": {
        "hull": "npc_swarmer",
        "every_seconds": 45
      }
    },
    "waves_alien_group": {
      "id": "waves_alien_group",
      "name": "Alien-Wachen (fünf Wellen, für Gruppen)",
      "pauseSeconds": 45,
      "waves": [
        {
          "enemies": [
            {
              "hull": "npc_swarmer",
              "count": 2
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_swarmer",
              "count": 6
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_guard",
              "count": 6
            },
            {
              "hull": "npc_swarmer",
              "count": 4
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_artillery",
              "count": 4
            },
            {
              "hull": "npc_repairer",
              "count": 2
            },
            {
              "hull": "npc_guard",
              "count": 4
            },
            {
              "hull": "npc_swarmer",
              "count": 4
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_dreadnought",
              "count": 1
            },
            {
              "hull": "npc_guard",
              "count": 4
            }
          ]
        }
      ],
      "reinforcement": {
        "hull": "npc_swarmer",
        "every_seconds": 45
      }
    },
    "waves_alien_trio": {
      "id": "waves_alien_trio",
      "name": "Alien-Wachen (fünf Wellen, für drei Piloten)",
      "pauseSeconds": 45,
      "waves": [
        {
          "enemies": [
            {
              "hull": "npc_swarmer",
              "count": 3
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_swarmer",
              "count": 9
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_guard",
              "count": 9
            },
            {
              "hull": "npc_swarmer",
              "count": 6
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_artillery",
              "count": 6
            },
            {
              "hull": "npc_repairer",
              "count": 3
            },
            {
              "hull": "npc_guard",
              "count": 6
            },
            {
              "hull": "npc_swarmer",
              "count": 6
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_dreadnought",
              "count": 2
            },
            {
              "hull": "npc_guard",
              "count": 6
            }
          ]
        }
      ],
      "reinforcement": {
        "hull": "npc_swarmer",
        "every_seconds": 45
      }
    },
    "waves_alien_trio_4": {
      "id": "waves_alien_trio_4",
      "name": "Alien-Wachen (fünf Wellen, für drei Piloten)",
      "pauseSeconds": 45,
      "waves": [
        {
          "enemies": [
            {
              "hull": "npc_swarmer",
              "count": 3
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_swarmer",
              "count": 9
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_guard",
              "count": 9
            },
            {
              "hull": "npc_swarmer",
              "count": 6
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_artillery",
              "count": 6
            },
            {
              "hull": "npc_repairer",
              "count": 3
            },
            {
              "hull": "npc_guard",
              "count": 6
            },
            {
              "hull": "npc_swarmer",
              "count": 6
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_dreadnought",
              "count": 2
            },
            {
              "hull": "npc_guard",
              "count": 6
            }
          ]
        }
      ],
      "reinforcement": {
        "hull": "npc_swarmer",
        "every_seconds": 45
      }
    },
    "waves_alien_trio_5": {
      "id": "waves_alien_trio_5",
      "name": "Alien-Wachen (fünf Wellen, für drei Piloten)",
      "pauseSeconds": 45,
      "waves": [
        {
          "enemies": [
            {
              "hull": "npc_swarmer",
              "count": 3
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_swarmer",
              "count": 9
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_guard",
              "count": 9
            },
            {
              "hull": "npc_swarmer",
              "count": 6
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_artillery",
              "count": 6
            },
            {
              "hull": "npc_repairer",
              "count": 3
            },
            {
              "hull": "npc_guard",
              "count": 6
            },
            {
              "hull": "npc_swarmer",
              "count": 6
            }
          ]
        },
        {
          "enemies": [
            {
              "hull": "npc_dreadnought",
              "count": 2
            },
            {
              "hull": "npc_guard",
              "count": 6
            }
          ]
        }
      ],
      "reinforcement": {
        "hull": "npc_swarmer",
        "every_seconds": 45
      }
    }
  },
  "combatSites": [
    {
      "id": "loc_alien_ship",
      "siteId": "site_alien_ship",
      "systemId": "system_1",
      "systemName": "tau Ceti",
      "name": "CET-XS7",
      "isDynamic": false,
      "waveSet": "waves_alien_light",
      "rewardFactor": 1,
      "bountyFactor": 1,
      "roundLoot": [],
      "distanceAu": 1.7195
    },
    {
      "id": "signal",
      "siteId": "signal",
      "systemId": "system_1",
      "systemName": "tau Ceti",
      "name": "CET-XS",
      "isDynamic": true,
      "waveSet": "waves_alien_light",
      "rewardFactor": 1,
      "bountyFactor": 1,
      "roundLoot": [],
      "distanceAu": 1.7
    },
    {
      "id": "signal_s1b",
      "siteId": "signal_s1b",
      "systemId": "system_1b",
      "systemName": "Alpha Centauri",
      "name": "CEN-XS",
      "isDynamic": true,
      "waveSet": "waves_alien_light",
      "rewardFactor": 1,
      "bountyFactor": 1,
      "roundLoot": [],
      "distanceAu": 1.7
    },
    {
      "id": "loc_alien_ship_s1b",
      "siteId": "site_alien_ship_s1b",
      "systemId": "system_1b",
      "systemName": "Alpha Centauri",
      "name": "CEN-XS7",
      "isDynamic": false,
      "waveSet": "waves_alien_light",
      "rewardFactor": 1,
      "bountyFactor": 1,
      "roundLoot": [],
      "distanceAu": 1.7195
    },
    {
      "id": "signal_s2",
      "siteId": "signal_s2",
      "systemId": "system_2",
      "systemName": "40 Eridani B",
      "name": "ERI-XS",
      "isDynamic": true,
      "waveSet": "waves_alien_easy",
      "rewardFactor": 0.75,
      "bountyFactor": 1.3334,
      "roundLoot": [],
      "distanceAu": 1.7
    },
    {
      "id": "loc_derelict_hauler",
      "siteId": "site_derelict_hauler",
      "systemId": "system_2",
      "systemName": "40 Eridani B",
      "name": "ERI-XS1",
      "isDynamic": false,
      "waveSet": "waves_alien",
      "rewardFactor": 1,
      "bountyFactor": 1,
      "roundLoot": [],
      "distanceAu": 2.8441
    },
    {
      "id": "loc_alien_ship_s2",
      "siteId": "site_alien_ship_s2",
      "systemId": "system_2",
      "systemName": "40 Eridani B",
      "name": "ERI-XS7",
      "isDynamic": false,
      "waveSet": "waves_alien_easy",
      "rewardFactor": 0.75,
      "bountyFactor": 1.3334,
      "roundLoot": [],
      "distanceAu": 5.0419
    },
    {
      "id": "signal_s3",
      "siteId": "signal_s3",
      "systemId": "system_3",
      "systemName": "Procyon",
      "name": "CMI-XS",
      "isDynamic": true,
      "waveSet": "waves_alien_escort",
      "rewardFactor": 1.42,
      "bountyFactor": 1,
      "roundLoot": [],
      "distanceAu": 1.7
    },
    {
      "id": "loc_derelict_hauler_s3",
      "siteId": "site_derelict_hauler_s3",
      "systemId": "system_3",
      "systemName": "Procyon",
      "name": "CMI-XS2",
      "isDynamic": false,
      "waveSet": "waves_alien_strong",
      "rewardFactor": 1.27,
      "bountyFactor": 1,
      "roundLoot": [
        {
          "item": "blueprint_luxus",
          "chance": 0.11
        }
      ],
      "distanceAu": 2.8441
    },
    {
      "id": "loc_alien_ship_s3",
      "siteId": "site_alien_ship_s3",
      "systemId": "system_3",
      "systemName": "Procyon",
      "name": "CMI-XS1",
      "isDynamic": false,
      "waveSet": "waves_alien_escort",
      "rewardFactor": 1.42,
      "bountyFactor": 1,
      "roundLoot": [
        {
          "item": "blueprint_luxus",
          "chance": 0.11
        }
      ],
      "distanceAu": 1.7195
    },
    {
      "id": "loc_group_site_s3",
      "siteId": "site_group_site_s3",
      "systemId": "system_3",
      "systemName": "Procyon",
      "name": "CMI-XS3",
      "isDynamic": false,
      "waveSet": "waves_alien_trio",
      "rewardFactor": 1.59,
      "bountyFactor": 1,
      "roundLoot": [
        {
          "item": "blueprint_luxus",
          "chance": 0.22
        }
      ],
      "distanceAu": 5.0419
    },
    {
      "id": "loc_alien_ship_s4a",
      "siteId": "site_alien_ship_s4a",
      "systemId": "system_4a",
      "systemName": "Sirius",
      "name": "CMA-XS2",
      "isDynamic": false,
      "waveSet": "waves_alien_easy",
      "rewardFactor": 0.75,
      "bountyFactor": 1.3334,
      "roundLoot": [],
      "distanceAu": 2.4791
    },
    {
      "id": "loc_derelict_hauler_s4a",
      "siteId": "site_derelict_hauler_s4a",
      "systemId": "system_4a",
      "systemName": "Sirius",
      "name": "CMA-XS3",
      "isDynamic": false,
      "waveSet": "waves_alien",
      "rewardFactor": 1,
      "bountyFactor": 1,
      "roundLoot": [],
      "distanceAu": 2.8441
    },
    {
      "id": "signal_s4a",
      "siteId": "signal_s4a",
      "systemId": "system_4a",
      "systemName": "Sirius",
      "name": "CMA-XS",
      "isDynamic": true,
      "waveSet": "waves_alien_easy",
      "rewardFactor": 0.75,
      "bountyFactor": 1.3334,
      "roundLoot": [],
      "distanceAu": 1.7
    },
    {
      "id": "loc_alien_ship_s4b",
      "siteId": "site_alien_ship_s4b",
      "systemId": "system_4b",
      "systemName": "Austrini",
      "name": "PSA-XS2",
      "isDynamic": false,
      "waveSet": "waves_alien_escort_4",
      "rewardFactor": 2.83,
      "bountyFactor": 1,
      "roundLoot": [],
      "distanceAu": 2.4791
    },
    {
      "id": "signal_s4b",
      "siteId": "signal_s4b",
      "systemId": "system_4b",
      "systemName": "Austrini",
      "name": "PSA-XS",
      "isDynamic": true,
      "waveSet": "waves_alien_escort_4",
      "rewardFactor": 2.83,
      "bountyFactor": 1,
      "roundLoot": [],
      "distanceAu": 1.7
    },
    {
      "id": "loc_group_site_s4b",
      "siteId": "site_group_site_s4b",
      "systemId": "system_4b",
      "systemName": "Austrini",
      "name": "PSA-XS1",
      "isDynamic": false,
      "waveSet": "waves_alien_trio_4",
      "rewardFactor": 3.17,
      "bountyFactor": 1,
      "roundLoot": [],
      "distanceAu": 4.2
    },
    {
      "id": "loc_derelict_hauler_s4b",
      "siteId": "site_derelict_hauler_s4b",
      "systemId": "system_4b",
      "systemName": "Austrini",
      "name": "PSA-XS3",
      "isDynamic": false,
      "waveSet": "waves_alien_strong_4",
      "rewardFactor": 2.54,
      "bountyFactor": 1,
      "roundLoot": [],
      "distanceAu": 2.8441
    },
    {
      "id": "loc_derelict_hauler_s4c",
      "siteId": "site_derelict_hauler_s4c",
      "systemId": "system_4c",
      "systemName": "Wolf 359",
      "name": "LEO-XS3",
      "isDynamic": false,
      "waveSet": "waves_alien_strong_4",
      "rewardFactor": 2.54,
      "bountyFactor": 1,
      "roundLoot": [],
      "distanceAu": 2.8441
    },
    {
      "id": "loc_alien_ship_s4c",
      "siteId": "site_alien_ship_s4c",
      "systemId": "system_4c",
      "systemName": "Wolf 359",
      "name": "LEO-XS2",
      "isDynamic": false,
      "waveSet": "waves_alien_escort_4",
      "rewardFactor": 2.83,
      "bountyFactor": 1,
      "roundLoot": [],
      "distanceAu": 2.4791
    },
    {
      "id": "loc_group_site_s4c",
      "siteId": "site_group_site_s4c",
      "systemId": "system_4c",
      "systemName": "Wolf 359",
      "name": "LEO-XS1",
      "isDynamic": false,
      "waveSet": "waves_alien_trio_4",
      "rewardFactor": 3.17,
      "bountyFactor": 1,
      "roundLoot": [],
      "distanceAu": 4.2
    },
    {
      "id": "signal_s4c",
      "siteId": "signal_s4c",
      "systemId": "system_4c",
      "systemName": "Wolf 359",
      "name": "LEO-XS",
      "isDynamic": true,
      "waveSet": "waves_alien_escort_4",
      "rewardFactor": 2.83,
      "bountyFactor": 1,
      "roundLoot": [],
      "distanceAu": 1.7
    },
    {
      "id": "loc_derelict_hauler_s4",
      "siteId": "site_derelict_hauler_s4",
      "systemId": "system_4",
      "systemName": "epsilon Eridani",
      "name": "EPS-XS3",
      "isDynamic": false,
      "waveSet": "waves_alien_strong_4",
      "rewardFactor": 2.54,
      "bountyFactor": 2,
      "roundLoot": [
        {
          "item": "trade_xeno_datacore",
          "chance": 0.84
        },
        {
          "item": "trade_xeno_glyph_plate",
          "chance": 0.76
        },
        {
          "item": "trade_silent_eye",
          "chance": 0.1
        }
      ],
      "distanceAu": 2.8441
    },
    {
      "id": "signal_s4",
      "siteId": "signal_s4",
      "systemId": "system_4",
      "systemName": "epsilon Eridani",
      "name": "EPS-XS",
      "isDynamic": true,
      "waveSet": "waves_alien_escort_4",
      "rewardFactor": 2.83,
      "bountyFactor": 2,
      "roundLoot": [],
      "distanceAu": 1.7
    },
    {
      "id": "loc_alien_ship_s4",
      "siteId": "site_alien_ship_s4",
      "systemId": "system_4",
      "systemName": "epsilon Eridani",
      "name": "EPS-XS2",
      "isDynamic": false,
      "waveSet": "waves_alien_escort_4",
      "rewardFactor": 2.83,
      "bountyFactor": 2,
      "roundLoot": [
        {
          "item": "trade_xeno_datacore",
          "chance": 0.63
        },
        {
          "item": "trade_xeno_glyph_plate",
          "chance": 0.57
        },
        {
          "item": "trade_silent_eye",
          "chance": 0.075
        }
      ],
      "distanceAu": 2.4791
    },
    {
      "id": "loc_alien_temple_4",
      "siteId": "site_alien_temple_s4",
      "systemId": "system_4",
      "systemName": "epsilon Eridani",
      "name": "EPS-XS1",
      "isDynamic": false,
      "waveSet": "waves_alien_group",
      "rewardFactor": 3.88,
      "bountyFactor": 2,
      "roundLoot": [
        {
          "item": "trade_xeno_datacore",
          "chance": 1
        },
        {
          "item": "trade_xeno_glyph_plate",
          "chance": 0.95
        },
        {
          "item": "trade_silent_eye",
          "chance": 0.125
        }
      ],
      "distanceAu": 2.6729
    },
    {
      "id": "loc_derelict_hauler_s5",
      "siteId": "site_derelict_hauler_s5",
      "systemId": "system_5",
      "systemName": "Luytens Stern",
      "name": "LUY-XS2",
      "isDynamic": false,
      "waveSet": "waves_alien_strong_5",
      "rewardFactor": 2.54,
      "bountyFactor": 2,
      "roundLoot": [],
      "distanceAu": 2.8441
    },
    {
      "id": "loc_alien_ship_s5",
      "siteId": "site_alien_ship_s5",
      "systemId": "system_5",
      "systemName": "Luytens Stern",
      "name": "LUY-XS1",
      "isDynamic": false,
      "waveSet": "waves_alien_escort_5",
      "rewardFactor": 2.83,
      "bountyFactor": 2,
      "roundLoot": [],
      "distanceAu": 2.4791
    },
    {
      "id": "signal_s5",
      "siteId": "signal_s5",
      "systemId": "system_5",
      "systemName": "Luytens Stern",
      "name": "LUY-XS",
      "isDynamic": true,
      "waveSet": "waves_alien_escort_5",
      "rewardFactor": 2.83,
      "bountyFactor": 2,
      "roundLoot": [],
      "distanceAu": 1.7
    },
    {
      "id": "loc_group_site_s5",
      "siteId": "site_group_site_s5",
      "systemId": "system_5",
      "systemName": "Luytens Stern",
      "name": "LUY-XS3",
      "isDynamic": false,
      "waveSet": "waves_alien_trio_5",
      "rewardFactor": 3.17,
      "bountyFactor": 2,
      "roundLoot": [],
      "distanceAu": 5.0419
    }
  ],
  "weeklyDemand": {
    "system_1": [
      {
        "item": "bio_hemp",
        "markup": 0.352,
        "targetStock": 84430,
        "maxStock": 168860,
        "consumptionPerDay": 2858
      },
      {
        "item": "bio_herb",
        "markup": 0.352,
        "targetStock": 9070,
        "maxStock": 18140,
        "consumptionPerDay": 1683
      },
      {
        "item": "bio_protein",
        "markup": 0.352,
        "targetStock": 60820,
        "maxStock": 121640,
        "consumptionPerDay": 7945
      },
      {
        "item": "bio_stim_attack",
        "markup": 0.352,
        "targetStock": 500,
        "maxStock": 1000,
        "consumptionPerDay": 94
      },
      {
        "item": "bio_stim_defense",
        "markup": 0.352,
        "targetStock": 500,
        "maxStock": 1000,
        "consumptionPerDay": 94
      },
      {
        "item": "bio_stim_flight",
        "markup": 0.352,
        "targetStock": 500,
        "maxStock": 1000,
        "consumptionPerDay": 94
      },
      {
        "item": "bio_stim_mining",
        "markup": 0.352,
        "targetStock": 500,
        "maxStock": 1000,
        "consumptionPerDay": 94
      },
      {
        "item": "bio_wheat",
        "markup": 0.352,
        "targetStock": 16230,
        "maxStock": 32460,
        "consumptionPerDay": 2501
      },
      {
        "item": "bio_wheat_grist",
        "markup": 0.352,
        "targetStock": 12040,
        "maxStock": 24080,
        "consumptionPerDay": 2070
      },
      {
        "item": "blueprint_luxus",
        "markup": 0.828,
        "targetStock": 20,
        "maxStock": 60,
        "consumptionPerDay": 10
      },
      {
        "item": "mod_armor_plate_2",
        "markup": 0.352,
        "targetStock": 30,
        "maxStock": 60,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_battery_2",
        "markup": 0.352,
        "targetStock": 30,
        "maxStock": 60,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_heat_sink_2",
        "markup": 0.352,
        "targetStock": 20,
        "maxStock": 40,
        "consumptionPerDay": 3
      },
      {
        "item": "mod_ion_cannon_2",
        "markup": 0.352,
        "targetStock": 30,
        "maxStock": 60,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_mining_laser_2",
        "markup": 0.352,
        "targetStock": 30,
        "maxStock": 60,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_railgun_2",
        "markup": 0.352,
        "targetStock": 30,
        "maxStock": 60,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_warp_rescue_1",
        "markup": 0.352,
        "targetStock": 150,
        "maxStock": 300,
        "consumptionPerDay": 27
      },
      {
        "item": "ore_helium3_ice",
        "markup": 0.828,
        "targetStock": 109720,
        "maxStock": 219440,
        "consumptionPerDay": 3601
      }
    ],
    "system_1b": [
      {
        "item": "bio_hemp",
        "markup": 0.352,
        "targetStock": 84430,
        "maxStock": 168860,
        "consumptionPerDay": 2858
      },
      {
        "item": "bio_herb",
        "markup": 0.352,
        "targetStock": 9070,
        "maxStock": 18140,
        "consumptionPerDay": 1683
      },
      {
        "item": "bio_protein",
        "markup": 0.352,
        "targetStock": 60820,
        "maxStock": 121640,
        "consumptionPerDay": 7945
      },
      {
        "item": "bio_stim_attack",
        "markup": 0.352,
        "targetStock": 500,
        "maxStock": 1000,
        "consumptionPerDay": 94
      },
      {
        "item": "bio_stim_defense",
        "markup": 0.352,
        "targetStock": 500,
        "maxStock": 1000,
        "consumptionPerDay": 94
      },
      {
        "item": "bio_stim_flight",
        "markup": 0.352,
        "targetStock": 500,
        "maxStock": 1000,
        "consumptionPerDay": 94
      },
      {
        "item": "bio_stim_mining",
        "markup": 0.352,
        "targetStock": 500,
        "maxStock": 1000,
        "consumptionPerDay": 94
      },
      {
        "item": "bio_wheat",
        "markup": 0.352,
        "targetStock": 16230,
        "maxStock": 32460,
        "consumptionPerDay": 2501
      },
      {
        "item": "bio_wheat_grist",
        "markup": 0.352,
        "targetStock": 12040,
        "maxStock": 24080,
        "consumptionPerDay": 2070
      },
      {
        "item": "blueprint_luxus",
        "markup": 0.828,
        "targetStock": 20,
        "maxStock": 60,
        "consumptionPerDay": 10
      },
      {
        "item": "mod_armor_plate_2",
        "markup": 0.352,
        "targetStock": 30,
        "maxStock": 60,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_battery_2",
        "markup": 0.352,
        "targetStock": 30,
        "maxStock": 60,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_heat_sink_2",
        "markup": 0.352,
        "targetStock": 20,
        "maxStock": 40,
        "consumptionPerDay": 3
      },
      {
        "item": "mod_ion_cannon_2",
        "markup": 0.352,
        "targetStock": 30,
        "maxStock": 60,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_mining_laser_2",
        "markup": 0.352,
        "targetStock": 30,
        "maxStock": 60,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_railgun_2",
        "markup": 0.352,
        "targetStock": 30,
        "maxStock": 60,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_warp_rescue_1",
        "markup": 0.352,
        "targetStock": 150,
        "maxStock": 300,
        "consumptionPerDay": 27
      },
      {
        "item": "ore_helium3_ice",
        "markup": 0.828,
        "targetStock": 109720,
        "maxStock": 219440,
        "consumptionPerDay": 3601
      }
    ],
    "system_2": [
      {
        "item": "blueprint_luxus",
        "markup": 0.352,
        "targetStock": 60,
        "maxStock": 120,
        "consumptionPerDay": 10
      }
    ],
    "system_3": [
      {
        "item": "asm_control_unit",
        "markup": 0.352,
        "targetStock": 1560,
        "maxStock": 3120,
        "consumptionPerDay": 292
      },
      {
        "item": "asm_power_block",
        "markup": 0.352,
        "targetStock": 1310,
        "maxStock": 2620,
        "consumptionPerDay": 245
      },
      {
        "item": "bio_hemp",
        "markup": 0.352,
        "targetStock": 84430,
        "maxStock": 168860,
        "consumptionPerDay": 2858
      },
      {
        "item": "bio_herb",
        "markup": 0.352,
        "targetStock": 9070,
        "maxStock": 18140,
        "consumptionPerDay": 1683
      },
      {
        "item": "bio_protein",
        "markup": 0.352,
        "targetStock": 60820,
        "maxStock": 121640,
        "consumptionPerDay": 7945
      },
      {
        "item": "bio_stim_attack",
        "markup": 0.352,
        "targetStock": 500,
        "maxStock": 1000,
        "consumptionPerDay": 94
      },
      {
        "item": "bio_stim_defense",
        "markup": 0.352,
        "targetStock": 500,
        "maxStock": 1000,
        "consumptionPerDay": 94
      },
      {
        "item": "bio_stim_flight",
        "markup": 0.352,
        "targetStock": 500,
        "maxStock": 1000,
        "consumptionPerDay": 94
      },
      {
        "item": "bio_stim_mining",
        "markup": 0.352,
        "targetStock": 500,
        "maxStock": 1000,
        "consumptionPerDay": 94
      },
      {
        "item": "bio_wheat",
        "markup": 0.352,
        "targetStock": 16230,
        "maxStock": 32460,
        "consumptionPerDay": 2501
      },
      {
        "item": "bio_wheat_grist",
        "markup": 0.352,
        "targetStock": 12040,
        "maxStock": 24080,
        "consumptionPerDay": 2070
      },
      {
        "item": "bld_admin_center",
        "markup": 0.352,
        "targetStock": 20,
        "maxStock": 50,
        "consumptionPerDay": 3
      },
      {
        "item": "bld_air_dome",
        "markup": 0.352,
        "targetStock": 100,
        "maxStock": 200,
        "consumptionPerDay": 19
      },
      {
        "item": "bld_clone_center",
        "markup": 0.352,
        "targetStock": 20,
        "maxStock": 50,
        "consumptionPerDay": 3
      },
      {
        "item": "bld_clone_pod",
        "markup": 0.352,
        "targetStock": 70,
        "maxStock": 140,
        "consumptionPerDay": 13
      },
      {
        "item": "bld_corridor",
        "markup": 0.352,
        "targetStock": 4180,
        "maxStock": 8360,
        "consumptionPerDay": 786
      },
      {
        "item": "bld_corridor_hub",
        "markup": 0.352,
        "targetStock": 420,
        "maxStock": 840,
        "consumptionPerDay": 78
      },
      {
        "item": "bld_excavator",
        "markup": 0.352,
        "targetStock": 100,
        "maxStock": 200,
        "consumptionPerDay": 19
      },
      {
        "item": "bld_greenhouse",
        "markup": 0.352,
        "targetStock": 20,
        "maxStock": 50,
        "consumptionPerDay": 3
      },
      {
        "item": "bld_insect_farm",
        "markup": 0.352,
        "targetStock": 30,
        "maxStock": 60,
        "consumptionPerDay": 6
      },
      {
        "item": "bld_mill",
        "markup": 0.352,
        "targetStock": 70,
        "maxStock": 140,
        "consumptionPerDay": 13
      },
      {
        "item": "bld_research_station",
        "markup": 0.352,
        "targetStock": 20,
        "maxStock": 50,
        "consumptionPerDay": 4
      },
      {
        "item": "bld_soil_mixer",
        "markup": 0.352,
        "targetStock": 50,
        "maxStock": 100,
        "consumptionPerDay": 9
      },
      {
        "item": "bld_solar_field",
        "markup": 0.352,
        "targetStock": 70,
        "maxStock": 140,
        "consumptionPerDay": 13
      },
      {
        "item": "bld_water_pump",
        "markup": 0.352,
        "targetStock": 20,
        "maxStock": 50,
        "consumptionPerDay": 4
      },
      {
        "item": "cont_cargo_large",
        "markup": 0.352,
        "targetStock": 150,
        "maxStock": 300,
        "consumptionPerDay": 13
      },
      {
        "item": "cont_secure_large",
        "markup": 0.352,
        "targetStock": 70,
        "maxStock": 140,
        "consumptionPerDay": 8
      },
      {
        "item": "cont_secure_medium",
        "markup": 0.352,
        "targetStock": 180,
        "maxStock": 360,
        "consumptionPerDay": 22
      },
      {
        "item": "cont_secure_small",
        "markup": 0.352,
        "targetStock": 680,
        "maxStock": 1360,
        "consumptionPerDay": 72
      },
      {
        "item": "mat_carbon",
        "markup": 0.352,
        "targetStock": 15090,
        "maxStock": 30180,
        "consumptionPerDay": 2455
      },
      {
        "item": "mat_oxygen",
        "markup": 0.352,
        "targetStock": 233590,
        "maxStock": 467180,
        "consumptionPerDay": 6003
      },
      {
        "item": "mat_silicon",
        "markup": 0.352,
        "targetStock": 16440,
        "maxStock": 32880,
        "consumptionPerDay": 2701
      },
      {
        "item": "mat_sulfur",
        "markup": 0.352,
        "targetStock": 63850,
        "maxStock": 127700,
        "consumptionPerDay": 6356
      },
      {
        "item": "missile_antimatter_1",
        "markup": 0.352,
        "targetStock": 12940,
        "maxStock": 25880,
        "consumptionPerDay": 2161
      },
      {
        "item": "mod_alignment_aid",
        "markup": 0.352,
        "targetStock": 260,
        "maxStock": 520,
        "consumptionPerDay": 49
      },
      {
        "item": "mod_antimatter_launcher_1",
        "markup": 0.352,
        "targetStock": 90,
        "maxStock": 180,
        "consumptionPerDay": 17
      },
      {
        "item": "mod_antimatter_launcher_2",
        "markup": 0.352,
        "targetStock": 40,
        "maxStock": 80,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_armor_plate_2",
        "markup": 0.352,
        "targetStock": 30,
        "maxStock": 60,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_battery_1",
        "markup": 0.352,
        "targetStock": 210,
        "maxStock": 420,
        "consumptionPerDay": 40
      },
      {
        "item": "mod_battery_2",
        "markup": 0.352,
        "targetStock": 30,
        "maxStock": 60,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_cargo_expander_2",
        "markup": 0.352,
        "targetStock": 30,
        "maxStock": 60,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_cargo_pod_rts42",
        "markup": 0.352,
        "targetStock": 110,
        "maxStock": 220,
        "consumptionPerDay": 21
      },
      {
        "item": "mod_collector_large",
        "markup": 0.352,
        "targetStock": 280,
        "maxStock": 560,
        "consumptionPerDay": 51
      },
      {
        "item": "mod_decoy_1",
        "markup": 0.352,
        "targetStock": 340,
        "maxStock": 680,
        "consumptionPerDay": 63
      },
      {
        "item": "mod_deflector",
        "markup": 0.352,
        "targetStock": 60,
        "maxStock": 120,
        "consumptionPerDay": 10
      },
      {
        "item": "mod_deflector_2",
        "markup": 0.352,
        "targetStock": 10,
        "maxStock": 20,
        "consumptionPerDay": 2
      },
      {
        "item": "mod_deflector_booster_1",
        "markup": 0.352,
        "targetStock": 110,
        "maxStock": 220,
        "consumptionPerDay": 21
      },
      {
        "item": "mod_deflector_booster_2",
        "markup": 0.352,
        "targetStock": 10,
        "maxStock": 20,
        "consumptionPerDay": 2
      },
      {
        "item": "mod_deflector_hardener",
        "markup": 0.352,
        "targetStock": 90,
        "maxStock": 180,
        "consumptionPerDay": 17
      },
      {
        "item": "mod_deflector_recharger",
        "markup": 0.352,
        "targetStock": 10,
        "maxStock": 20,
        "consumptionPerDay": 2
      },
      {
        "item": "mod_deflector_relay",
        "markup": 0.352,
        "targetStock": 140,
        "maxStock": 280,
        "consumptionPerDay": 26
      },
      {
        "item": "mod_drive_2",
        "markup": 0.352,
        "targetStock": 30,
        "maxStock": 60,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_dynamo_regulator",
        "markup": 0.352,
        "targetStock": 300,
        "maxStock": 600,
        "consumptionPerDay": 57
      },
      {
        "item": "mod_harness_l2",
        "markup": 0.352,
        "targetStock": 20,
        "maxStock": 40,
        "consumptionPerDay": 4
      },
      {
        "item": "mod_harness_m2",
        "markup": 0.352,
        "targetStock": 30,
        "maxStock": 60,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_hide_1",
        "markup": 0.352,
        "targetStock": 320,
        "maxStock": 640,
        "consumptionPerDay": 60
      },
      {
        "item": "mod_ion_cannon_2",
        "markup": 0.352,
        "targetStock": 30,
        "maxStock": 60,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_ion_cannon_long",
        "markup": 0.352,
        "targetStock": 20,
        "maxStock": 40,
        "consumptionPerDay": 3
      },
      {
        "item": "mod_ion_focuser",
        "markup": 0.352,
        "targetStock": 370,
        "maxStock": 740,
        "consumptionPerDay": 69
      },
      {
        "item": "mod_mining_laser_1",
        "markup": 0.352,
        "targetStock": 210,
        "maxStock": 420,
        "consumptionPerDay": 40
      },
      {
        "item": "mod_mining_laser_2",
        "markup": 0.352,
        "targetStock": 30,
        "maxStock": 60,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_mining_upgrade",
        "markup": 0.352,
        "targetStock": 310,
        "maxStock": 620,
        "consumptionPerDay": 58
      },
      {
        "item": "mod_missile_guidance",
        "markup": 0.352,
        "targetStock": 280,
        "maxStock": 560,
        "consumptionPerDay": 51
      },
      {
        "item": "mod_nanite_repair",
        "markup": 0.352,
        "targetStock": 250,
        "maxStock": 500,
        "consumptionPerDay": 46
      },
      {
        "item": "mod_nanofiber",
        "markup": 0.352,
        "targetStock": 180,
        "maxStock": 360,
        "consumptionPerDay": 34
      },
      {
        "item": "mod_power_amplifier",
        "markup": 0.352,
        "targetStock": 440,
        "maxStock": 880,
        "consumptionPerDay": 82
      },
      {
        "item": "mod_rail_stabilizer",
        "markup": 0.352,
        "targetStock": 220,
        "maxStock": 440,
        "consumptionPerDay": 41
      },
      {
        "item": "mod_railgun_2",
        "markup": 0.352,
        "targetStock": 30,
        "maxStock": 60,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_range_amplifier",
        "markup": 0.352,
        "targetStock": 330,
        "maxStock": 660,
        "consumptionPerDay": 61
      },
      {
        "item": "mod_resist_antimatter_1",
        "markup": 0.352,
        "targetStock": 230,
        "maxStock": 460,
        "consumptionPerDay": 43
      },
      {
        "item": "mod_resist_antimatter_2",
        "markup": 0.352,
        "targetStock": 40,
        "maxStock": 80,
        "consumptionPerDay": 7
      },
      {
        "item": "mod_resist_ballistic_2",
        "markup": 0.352,
        "targetStock": 40,
        "maxStock": 80,
        "consumptionPerDay": 7
      },
      {
        "item": "mod_resist_ion_2",
        "markup": 0.352,
        "targetStock": 10,
        "maxStock": 20,
        "consumptionPerDay": 2
      },
      {
        "item": "mod_scrap_cutter",
        "markup": 0.352,
        "targetStock": 160,
        "maxStock": 320,
        "consumptionPerDay": 30
      },
      {
        "item": "mod_smelter_1",
        "markup": 0.352,
        "targetStock": 210,
        "maxStock": 420,
        "consumptionPerDay": 40
      },
      {
        "item": "mod_solar_1",
        "markup": 0.352,
        "targetStock": 180,
        "maxStock": 360,
        "consumptionPerDay": 34
      },
      {
        "item": "mod_stasis_web",
        "markup": 0.352,
        "targetStock": 290,
        "maxStock": 580,
        "consumptionPerDay": 54
      },
      {
        "item": "mod_target_painter",
        "markup": 0.352,
        "targetStock": 380,
        "maxStock": 760,
        "consumptionPerDay": 70
      },
      {
        "item": "mod_targeting_computer",
        "markup": 0.352,
        "targetStock": 260,
        "maxStock": 520,
        "consumptionPerDay": 49
      },
      {
        "item": "mod_tracking_computer",
        "markup": 0.352,
        "targetStock": 260,
        "maxStock": 520,
        "consumptionPerDay": 49
      },
      {
        "item": "mod_warp_disruptor_1",
        "markup": 0.352,
        "targetStock": 250,
        "maxStock": 500,
        "consumptionPerDay": 46
      },
      {
        "item": "mod_warp_rescue_1",
        "markup": 0.352,
        "targetStock": 150,
        "maxStock": 300,
        "consumptionPerDay": 27
      },
      {
        "item": "mod_warp_stabilizer",
        "markup": 0.352,
        "targetStock": 220,
        "maxStock": 440,
        "consumptionPerDay": 41
      },
      {
        "item": "mod_weapon_amplifier",
        "markup": 0.352,
        "targetStock": 330,
        "maxStock": 660,
        "consumptionPerDay": 62
      },
      {
        "item": "part_focus_lens",
        "markup": 0.352,
        "targetStock": 5000,
        "maxStock": 10000,
        "consumptionPerDay": 931
      },
      {
        "item": "part_focus_lens_hard",
        "markup": 0.352,
        "targetStock": 4350,
        "maxStock": 8700,
        "consumptionPerDay": 812
      },
      {
        "item": "part_focus_lens_precision",
        "markup": 0.352,
        "targetStock": 3340,
        "maxStock": 6680,
        "consumptionPerDay": 624
      },
      {
        "item": "part_photocells",
        "markup": 0.352,
        "targetStock": 5440,
        "maxStock": 10880,
        "consumptionPerDay": 1019
      }
    ],
    "system_4": [
      {
        "item": "asm_control_unit",
        "markup": 1.471,
        "targetStock": 300,
        "maxStock": 1330,
        "consumptionPerDay": 292
      },
      {
        "item": "asm_drive_core",
        "markup": 0.828,
        "targetStock": 320,
        "maxStock": 870,
        "consumptionPerDay": 156
      },
      {
        "item": "asm_hull_segment",
        "markup": 0.828,
        "targetStock": 230,
        "maxStock": 630,
        "consumptionPerDay": 113
      },
      {
        "item": "asm_power_block",
        "markup": 1.471,
        "targetStock": 250,
        "maxStock": 1110,
        "consumptionPerDay": 245
      },
      {
        "item": "bio_hemp",
        "markup": 1.471,
        "targetStock": 10990,
        "maxStock": 21980,
        "consumptionPerDay": 2858
      },
      {
        "item": "bio_herb",
        "markup": 1.471,
        "targetStock": 1760,
        "maxStock": 7530,
        "consumptionPerDay": 1683
      },
      {
        "item": "bio_protein",
        "markup": 1.471,
        "targetStock": 12640,
        "maxStock": 36410,
        "consumptionPerDay": 7945
      },
      {
        "item": "bio_seed_hemp",
        "markup": 0.828,
        "targetStock": 1940,
        "maxStock": 5270,
        "consumptionPerDay": 951
      },
      {
        "item": "bio_seed_herb",
        "markup": 0.828,
        "targetStock": 1140,
        "maxStock": 3100,
        "consumptionPerDay": 560
      },
      {
        "item": "bio_seed_wheat",
        "markup": 0.828,
        "targetStock": 1700,
        "maxStock": 4620,
        "consumptionPerDay": 833
      },
      {
        "item": "bio_stim_flight",
        "markup": 1.471,
        "targetStock": 100,
        "maxStock": 430,
        "consumptionPerDay": 94
      },
      {
        "item": "bio_stim_mining",
        "markup": 1.471,
        "targetStock": 100,
        "maxStock": 430,
        "consumptionPerDay": 94
      },
      {
        "item": "bio_wheat",
        "markup": 1.471,
        "targetStock": 3280,
        "maxStock": 11100,
        "consumptionPerDay": 2501
      },
      {
        "item": "bio_wheat_grist",
        "markup": 1.471,
        "targetStock": 2400,
        "maxStock": 9140,
        "consumptionPerDay": 2070
      },
      {
        "item": "bld_admin_center",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 3
      },
      {
        "item": "bld_air_dome",
        "markup": 1.471,
        "targetStock": 20,
        "maxStock": 90,
        "consumptionPerDay": 19
      },
      {
        "item": "bld_clone_center",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 3
      },
      {
        "item": "bld_clone_pod",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 60,
        "consumptionPerDay": 13
      },
      {
        "item": "bld_corridor",
        "markup": 1.471,
        "targetStock": 800,
        "maxStock": 3560,
        "consumptionPerDay": 786
      },
      {
        "item": "bld_corridor_hub",
        "markup": 1.471,
        "targetStock": 80,
        "maxStock": 360,
        "consumptionPerDay": 78
      },
      {
        "item": "bld_excavator",
        "markup": 1.471,
        "targetStock": 20,
        "maxStock": 90,
        "consumptionPerDay": 19
      },
      {
        "item": "bld_greenhouse",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 3
      },
      {
        "item": "bld_insect_farm",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 6
      },
      {
        "item": "bld_mill",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 60,
        "consumptionPerDay": 13
      },
      {
        "item": "bld_research_station",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 4
      },
      {
        "item": "bld_soil_mixer",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 9
      },
      {
        "item": "bld_solar_field",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 60,
        "consumptionPerDay": 13
      },
      {
        "item": "bld_water_pump",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 4
      },
      {
        "item": "blueprint_luxus",
        "markup": 0.828,
        "targetStock": 20,
        "maxStock": 60,
        "consumptionPerDay": 10
      },
      {
        "item": "cont_cargo_large",
        "markup": 1.471,
        "targetStock": 30,
        "maxStock": 70,
        "consumptionPerDay": 13
      },
      {
        "item": "cont_cargo_medium",
        "markup": 0.828,
        "targetStock": 170,
        "maxStock": 340,
        "consumptionPerDay": 36
      },
      {
        "item": "cont_cargo_small",
        "markup": 0.828,
        "targetStock": 680,
        "maxStock": 1360,
        "consumptionPerDay": 120
      },
      {
        "item": "cont_secure_large",
        "markup": 1.471,
        "targetStock": 20,
        "maxStock": 50,
        "consumptionPerDay": 8
      },
      {
        "item": "cont_secure_medium",
        "markup": 1.471,
        "targetStock": 40,
        "maxStock": 110,
        "consumptionPerDay": 22
      },
      {
        "item": "cont_secure_small",
        "markup": 1.471,
        "targetStock": 130,
        "maxStock": 350,
        "consumptionPerDay": 72
      },
      {
        "item": "mat_deuterium",
        "markup": 1.471,
        "targetStock": 210,
        "maxStock": 2000,
        "consumptionPerDay": 200
      },
      {
        "item": "mat_helium3",
        "markup": 0.828,
        "targetStock": 440,
        "maxStock": 1200,
        "consumptionPerDay": 216
      },
      {
        "item": "missile_antimatter_1",
        "markup": 1.471,
        "targetStock": 2580,
        "maxStock": 10000,
        "consumptionPerDay": 2161
      },
      {
        "item": "mod_afterburner",
        "markup": 0.828,
        "targetStock": 80,
        "maxStock": 220,
        "consumptionPerDay": 38
      },
      {
        "item": "mod_alignment_aid",
        "markup": 1.471,
        "targetStock": 50,
        "maxStock": 230,
        "consumptionPerDay": 49
      },
      {
        "item": "mod_antimatter_launcher_1",
        "markup": 1.471,
        "targetStock": 20,
        "maxStock": 80,
        "consumptionPerDay": 17
      },
      {
        "item": "mod_antimatter_launcher_2",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_armor_plate_2",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_battery_1",
        "markup": 1.471,
        "targetStock": 40,
        "maxStock": 180,
        "consumptionPerDay": 40
      },
      {
        "item": "mod_battery_2",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_cargo_expander_1",
        "markup": 0.828,
        "targetStock": 80,
        "maxStock": 220,
        "consumptionPerDay": 40
      },
      {
        "item": "mod_cargo_expander_2",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_cargo_pod_rts42",
        "markup": 1.471,
        "targetStock": 20,
        "maxStock": 100,
        "consumptionPerDay": 21
      },
      {
        "item": "mod_collector_large",
        "markup": 1.471,
        "targetStock": 50,
        "maxStock": 230,
        "consumptionPerDay": 51
      },
      {
        "item": "mod_decoy_1",
        "markup": 1.471,
        "targetStock": 70,
        "maxStock": 300,
        "consumptionPerDay": 63
      },
      {
        "item": "mod_deflector",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 10
      },
      {
        "item": "mod_deflector_2",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 20,
        "consumptionPerDay": 2
      },
      {
        "item": "mod_deflector_booster_1",
        "markup": 1.471,
        "targetStock": 20,
        "maxStock": 100,
        "consumptionPerDay": 21
      },
      {
        "item": "mod_deflector_booster_2",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 20,
        "consumptionPerDay": 2
      },
      {
        "item": "mod_deflector_hardener",
        "markup": 1.471,
        "targetStock": 20,
        "maxStock": 80,
        "consumptionPerDay": 17
      },
      {
        "item": "mod_deflector_recharger",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 20,
        "consumptionPerDay": 2
      },
      {
        "item": "mod_deflector_relay",
        "markup": 1.471,
        "targetStock": 30,
        "maxStock": 130,
        "consumptionPerDay": 26
      },
      {
        "item": "mod_drive_1",
        "markup": 0.828,
        "targetStock": 780,
        "maxStock": 1750,
        "consumptionPerDay": 308
      },
      {
        "item": "mod_drive_2",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_dynamo_regulator",
        "markup": 1.471,
        "targetStock": 60,
        "maxStock": 260,
        "consumptionPerDay": 57
      },
      {
        "item": "mod_harness_1",
        "markup": 0.828,
        "targetStock": 1010,
        "maxStock": 2730,
        "consumptionPerDay": 491
      },
      {
        "item": "mod_harness_2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_harness_l1",
        "markup": 0.828,
        "targetStock": 30,
        "maxStock": 80,
        "consumptionPerDay": 14
      },
      {
        "item": "mod_harness_l2",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 30,
        "consumptionPerDay": 4
      },
      {
        "item": "mod_harness_m1",
        "markup": 0.828,
        "targetStock": 60,
        "maxStock": 160,
        "consumptionPerDay": 28
      },
      {
        "item": "mod_harness_m2",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_heat_sink_1",
        "markup": 0.828,
        "targetStock": 90,
        "maxStock": 250,
        "consumptionPerDay": 43
      },
      {
        "item": "mod_heat_sink_2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 30,
        "consumptionPerDay": 3
      },
      {
        "item": "mod_hide_1",
        "markup": 1.471,
        "targetStock": 60,
        "maxStock": 270,
        "consumptionPerDay": 60
      },
      {
        "item": "mod_ion_cannon_1",
        "markup": 0.828,
        "targetStock": 40,
        "maxStock": 110,
        "consumptionPerDay": 18
      },
      {
        "item": "mod_ion_cannon_2",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_ion_cannon_long",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 30,
        "consumptionPerDay": 3
      },
      {
        "item": "mod_ion_focuser",
        "markup": 1.471,
        "targetStock": 70,
        "maxStock": 320,
        "consumptionPerDay": 69
      },
      {
        "item": "mod_jump_drive_1",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 30,
        "consumptionPerDay": 4
      },
      {
        "item": "mod_mining_laser_1",
        "markup": 1.471,
        "targetStock": 40,
        "maxStock": 180,
        "consumptionPerDay": 40
      },
      {
        "item": "mod_mining_laser_2",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_mining_upgrade",
        "markup": 1.471,
        "targetStock": 60,
        "maxStock": 270,
        "consumptionPerDay": 58
      },
      {
        "item": "mod_missile_guidance",
        "markup": 1.471,
        "targetStock": 50,
        "maxStock": 230,
        "consumptionPerDay": 51
      },
      {
        "item": "mod_nanite_repair",
        "markup": 1.471,
        "targetStock": 50,
        "maxStock": 220,
        "consumptionPerDay": 46
      },
      {
        "item": "mod_nanofiber",
        "markup": 1.471,
        "targetStock": 40,
        "maxStock": 160,
        "consumptionPerDay": 34
      },
      {
        "item": "mod_overdrive",
        "markup": 0.828,
        "targetStock": 80,
        "maxStock": 220,
        "consumptionPerDay": 38
      },
      {
        "item": "mod_power_amplifier",
        "markup": 1.471,
        "targetStock": 90,
        "maxStock": 380,
        "consumptionPerDay": 82
      },
      {
        "item": "mod_rail_stabilizer",
        "markup": 1.471,
        "targetStock": 40,
        "maxStock": 190,
        "consumptionPerDay": 41
      },
      {
        "item": "mod_railgun_1",
        "markup": 0.828,
        "targetStock": 40,
        "maxStock": 100,
        "consumptionPerDay": 17
      },
      {
        "item": "mod_railgun_2",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_range_amplifier",
        "markup": 1.471,
        "targetStock": 60,
        "maxStock": 280,
        "consumptionPerDay": 61
      },
      {
        "item": "mod_resist_antimatter_1",
        "markup": 1.471,
        "targetStock": 50,
        "maxStock": 210,
        "consumptionPerDay": 43
      },
      {
        "item": "mod_resist_antimatter_2",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 7
      },
      {
        "item": "mod_resist_ballistic_1",
        "markup": 0.828,
        "targetStock": 80,
        "maxStock": 220,
        "consumptionPerDay": 38
      },
      {
        "item": "mod_resist_ballistic_2",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 7
      },
      {
        "item": "mod_resist_ion_1",
        "markup": 0.828,
        "targetStock": 30,
        "maxStock": 90,
        "consumptionPerDay": 15
      },
      {
        "item": "mod_resist_ion_2",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 20,
        "consumptionPerDay": 2
      },
      {
        "item": "mod_scrap_cutter",
        "markup": 1.471,
        "targetStock": 30,
        "maxStock": 140,
        "consumptionPerDay": 30
      },
      {
        "item": "mod_smelter_1",
        "markup": 1.471,
        "targetStock": 40,
        "maxStock": 180,
        "consumptionPerDay": 40
      },
      {
        "item": "mod_solar_1",
        "markup": 1.471,
        "targetStock": 40,
        "maxStock": 160,
        "consumptionPerDay": 34
      },
      {
        "item": "mod_stasis_web",
        "markup": 1.471,
        "targetStock": 60,
        "maxStock": 250,
        "consumptionPerDay": 54
      },
      {
        "item": "mod_structure_reinforcement",
        "markup": 0.828,
        "targetStock": 80,
        "maxStock": 210,
        "consumptionPerDay": 37
      },
      {
        "item": "mod_target_painter",
        "markup": 1.471,
        "targetStock": 70,
        "maxStock": 320,
        "consumptionPerDay": 70
      },
      {
        "item": "mod_targeting_computer",
        "markup": 1.471,
        "targetStock": 50,
        "maxStock": 230,
        "consumptionPerDay": 49
      },
      {
        "item": "mod_tracking_computer",
        "markup": 1.471,
        "targetStock": 50,
        "maxStock": 230,
        "consumptionPerDay": 49
      },
      {
        "item": "mod_warp_disruptor_1",
        "markup": 1.471,
        "targetStock": 50,
        "maxStock": 220,
        "consumptionPerDay": 46
      },
      {
        "item": "mod_warp_disruptor_2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 30,
        "consumptionPerDay": 3
      },
      {
        "item": "mod_warp_rescue_1",
        "markup": 1.471,
        "targetStock": 30,
        "maxStock": 130,
        "consumptionPerDay": 27
      },
      {
        "item": "mod_warp_stabilizer",
        "markup": 1.471,
        "targetStock": 40,
        "maxStock": 190,
        "consumptionPerDay": 41
      },
      {
        "item": "mod_weapon_amplifier",
        "markup": 1.471,
        "targetStock": 70,
        "maxStock": 290,
        "consumptionPerDay": 62
      },
      {
        "item": "ore_helium3_ice",
        "markup": 0.828,
        "targetStock": 109720,
        "maxStock": 219440,
        "consumptionPerDay": 3601
      },
      {
        "item": "part_barrels",
        "markup": 0.828,
        "targetStock": 750,
        "maxStock": 2030,
        "consumptionPerDay": 365
      },
      {
        "item": "part_emitters",
        "markup": 0.828,
        "targetStock": 320,
        "maxStock": 870,
        "consumptionPerDay": 156
      },
      {
        "item": "part_focus_lens_hard",
        "markup": 1.471,
        "targetStock": 830,
        "maxStock": 3680,
        "consumptionPerDay": 812
      },
      {
        "item": "part_focus_lens_precision",
        "markup": 1.471,
        "targetStock": 640,
        "maxStock": 2830,
        "consumptionPerDay": 624
      },
      {
        "item": "part_girders",
        "markup": 0.828,
        "targetStock": 1320,
        "maxStock": 3580,
        "consumptionPerDay": 643
      },
      {
        "item": "part_jump_tank",
        "markup": 0.828,
        "targetStock": 2230,
        "maxStock": 4460,
        "consumptionPerDay": 579
      },
      {
        "item": "part_photocells",
        "markup": 1.471,
        "targetStock": 1040,
        "maxStock": 4610,
        "consumptionPerDay": 1019
      }
    ],
    "system_4a": [
      {
        "item": "blueprint_luxus",
        "markup": 0.352,
        "targetStock": 60,
        "maxStock": 120,
        "consumptionPerDay": 10
      }
    ],
    "system_4b": [
      {
        "item": "ammo_rail_slug_1",
        "markup": 0.352,
        "targetStock": 177860,
        "maxStock": 355720,
        "consumptionPerDay": 36018
      },
      {
        "item": "asm_control_unit",
        "markup": 0.828,
        "targetStock": 600,
        "maxStock": 1630,
        "consumptionPerDay": 292
      },
      {
        "item": "asm_drive_core",
        "markup": 0.352,
        "targetStock": 840,
        "maxStock": 1680,
        "consumptionPerDay": 156
      },
      {
        "item": "asm_hull_segment",
        "markup": 0.352,
        "targetStock": 600,
        "maxStock": 1200,
        "consumptionPerDay": 113
      },
      {
        "item": "asm_power_block",
        "markup": 0.828,
        "targetStock": 500,
        "maxStock": 1360,
        "consumptionPerDay": 245
      },
      {
        "item": "bio_hemp",
        "markup": 0.828,
        "targetStock": 24300,
        "maxStock": 48600,
        "consumptionPerDay": 2858
      },
      {
        "item": "bio_herb",
        "markup": 0.828,
        "targetStock": 3500,
        "maxStock": 9290,
        "consumptionPerDay": 1683
      },
      {
        "item": "bio_protein",
        "markup": 0.828,
        "targetStock": 24260,
        "maxStock": 48520,
        "consumptionPerDay": 7945
      },
      {
        "item": "bio_seed_hemp",
        "markup": 0.352,
        "targetStock": 5060,
        "maxStock": 10120,
        "consumptionPerDay": 951
      },
      {
        "item": "bio_seed_herb",
        "markup": 0.352,
        "targetStock": 2990,
        "maxStock": 5980,
        "consumptionPerDay": 560
      },
      {
        "item": "bio_seed_wheat",
        "markup": 0.352,
        "targetStock": 4440,
        "maxStock": 8880,
        "consumptionPerDay": 833
      },
      {
        "item": "bio_stim_attack",
        "markup": 0.828,
        "targetStock": 190,
        "maxStock": 520,
        "consumptionPerDay": 94
      },
      {
        "item": "bio_stim_defense",
        "markup": 0.828,
        "targetStock": 190,
        "maxStock": 520,
        "consumptionPerDay": 94
      },
      {
        "item": "bio_stim_flight",
        "markup": 0.828,
        "targetStock": 190,
        "maxStock": 520,
        "consumptionPerDay": 94
      },
      {
        "item": "bio_stim_mining",
        "markup": 0.828,
        "targetStock": 190,
        "maxStock": 520,
        "consumptionPerDay": 94
      },
      {
        "item": "bio_wheat",
        "markup": 0.828,
        "targetStock": 6380,
        "maxStock": 14210,
        "consumptionPerDay": 2501
      },
      {
        "item": "bio_wheat_grist",
        "markup": 0.828,
        "targetStock": 4710,
        "maxStock": 11460,
        "consumptionPerDay": 2070
      },
      {
        "item": "bld_admin_center",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 3
      },
      {
        "item": "bld_air_dome",
        "markup": 0.828,
        "targetStock": 40,
        "maxStock": 110,
        "consumptionPerDay": 19
      },
      {
        "item": "bld_clone_center",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 3
      },
      {
        "item": "bld_clone_pod",
        "markup": 0.828,
        "targetStock": 30,
        "maxStock": 80,
        "consumptionPerDay": 13
      },
      {
        "item": "bld_corridor",
        "markup": 0.828,
        "targetStock": 1600,
        "maxStock": 4360,
        "consumptionPerDay": 786
      },
      {
        "item": "bld_corridor_hub",
        "markup": 0.828,
        "targetStock": 160,
        "maxStock": 440,
        "consumptionPerDay": 78
      },
      {
        "item": "bld_excavator",
        "markup": 0.828,
        "targetStock": 40,
        "maxStock": 110,
        "consumptionPerDay": 19
      },
      {
        "item": "bld_greenhouse",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 3
      },
      {
        "item": "bld_insect_farm",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 6
      },
      {
        "item": "bld_mill",
        "markup": 0.828,
        "targetStock": 30,
        "maxStock": 80,
        "consumptionPerDay": 13
      },
      {
        "item": "bld_research_station",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 4
      },
      {
        "item": "bld_soil_mixer",
        "markup": 0.828,
        "targetStock": 20,
        "maxStock": 60,
        "consumptionPerDay": 9
      },
      {
        "item": "bld_solar_field",
        "markup": 0.828,
        "targetStock": 30,
        "maxStock": 80,
        "consumptionPerDay": 13
      },
      {
        "item": "bld_water_pump",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 4
      },
      {
        "item": "blueprint_luxus",
        "markup": 0.352,
        "targetStock": 60,
        "maxStock": 120,
        "consumptionPerDay": 10
      },
      {
        "item": "cont_cargo_large",
        "markup": 0.828,
        "targetStock": 60,
        "maxStock": 120,
        "consumptionPerDay": 13
      },
      {
        "item": "cont_cargo_medium",
        "markup": 0.352,
        "targetStock": 450,
        "maxStock": 900,
        "consumptionPerDay": 36
      },
      {
        "item": "cont_cargo_small",
        "markup": 0.352,
        "targetStock": 1950,
        "maxStock": 3900,
        "consumptionPerDay": 120
      },
      {
        "item": "cont_secure_large",
        "markup": 0.828,
        "targetStock": 30,
        "maxStock": 60,
        "consumptionPerDay": 8
      },
      {
        "item": "cont_secure_medium",
        "markup": 0.828,
        "targetStock": 70,
        "maxStock": 140,
        "consumptionPerDay": 22
      },
      {
        "item": "cont_secure_small",
        "markup": 0.828,
        "targetStock": 260,
        "maxStock": 520,
        "consumptionPerDay": 72
      },
      {
        "item": "mat_deuterium",
        "markup": 0.828,
        "targetStock": 410,
        "maxStock": 2000,
        "consumptionPerDay": 200
      },
      {
        "item": "mat_helium3",
        "markup": 0.352,
        "targetStock": 1160,
        "maxStock": 2320,
        "consumptionPerDay": 216
      },
      {
        "item": "missile_antimatter_1",
        "markup": 0.828,
        "targetStock": 5050,
        "maxStock": 12030,
        "consumptionPerDay": 2161
      },
      {
        "item": "mod_afterburner",
        "markup": 0.352,
        "targetStock": 210,
        "maxStock": 420,
        "consumptionPerDay": 38
      },
      {
        "item": "mod_alignment_aid",
        "markup": 0.828,
        "targetStock": 100,
        "maxStock": 280,
        "consumptionPerDay": 49
      },
      {
        "item": "mod_antimatter_launcher_1",
        "markup": 0.828,
        "targetStock": 40,
        "maxStock": 100,
        "consumptionPerDay": 17
      },
      {
        "item": "mod_antimatter_launcher_2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_armor_plate_1",
        "markup": 0.352,
        "targetStock": 160,
        "maxStock": 320,
        "consumptionPerDay": 30
      },
      {
        "item": "mod_armor_plate_2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_battery_1",
        "markup": 0.828,
        "targetStock": 80,
        "maxStock": 220,
        "consumptionPerDay": 40
      },
      {
        "item": "mod_battery_2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_cargo_expander_1",
        "markup": 0.352,
        "targetStock": 210,
        "maxStock": 420,
        "consumptionPerDay": 40
      },
      {
        "item": "mod_cargo_expander_2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_cargo_pod_rts42",
        "markup": 0.828,
        "targetStock": 40,
        "maxStock": 120,
        "consumptionPerDay": 21
      },
      {
        "item": "mod_collector_large",
        "markup": 0.828,
        "targetStock": 110,
        "maxStock": 290,
        "consumptionPerDay": 51
      },
      {
        "item": "mod_decoy_1",
        "markup": 0.828,
        "targetStock": 130,
        "maxStock": 360,
        "consumptionPerDay": 63
      },
      {
        "item": "mod_deflector",
        "markup": 0.828,
        "targetStock": 20,
        "maxStock": 60,
        "consumptionPerDay": 10
      },
      {
        "item": "mod_deflector_2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 20,
        "consumptionPerDay": 2
      },
      {
        "item": "mod_deflector_booster_1",
        "markup": 0.828,
        "targetStock": 40,
        "maxStock": 120,
        "consumptionPerDay": 21
      },
      {
        "item": "mod_deflector_booster_2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 20,
        "consumptionPerDay": 2
      },
      {
        "item": "mod_deflector_hardener",
        "markup": 0.828,
        "targetStock": 40,
        "maxStock": 100,
        "consumptionPerDay": 17
      },
      {
        "item": "mod_deflector_recharger",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 20,
        "consumptionPerDay": 2
      },
      {
        "item": "mod_deflector_relay",
        "markup": 0.828,
        "targetStock": 60,
        "maxStock": 160,
        "consumptionPerDay": 26
      },
      {
        "item": "mod_drive_1",
        "markup": 0.352,
        "targetStock": 1990,
        "maxStock": 3980,
        "consumptionPerDay": 308
      },
      {
        "item": "mod_drive_2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_dynamo_regulator",
        "markup": 0.828,
        "targetStock": 120,
        "maxStock": 320,
        "consumptionPerDay": 57
      },
      {
        "item": "mod_harness_1",
        "markup": 0.352,
        "targetStock": 2630,
        "maxStock": 5260,
        "consumptionPerDay": 491
      },
      {
        "item": "mod_harness_2",
        "markup": 0.352,
        "targetStock": 30,
        "maxStock": 60,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_harness_l1",
        "markup": 0.352,
        "targetStock": 80,
        "maxStock": 160,
        "consumptionPerDay": 14
      },
      {
        "item": "mod_harness_l2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 30,
        "consumptionPerDay": 4
      },
      {
        "item": "mod_harness_m1",
        "markup": 0.352,
        "targetStock": 150,
        "maxStock": 300,
        "consumptionPerDay": 28
      },
      {
        "item": "mod_harness_m2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_heat_sink_1",
        "markup": 0.352,
        "targetStock": 230,
        "maxStock": 460,
        "consumptionPerDay": 43
      },
      {
        "item": "mod_heat_sink_2",
        "markup": 0.352,
        "targetStock": 20,
        "maxStock": 40,
        "consumptionPerDay": 3
      },
      {
        "item": "mod_hide_1",
        "markup": 0.828,
        "targetStock": 120,
        "maxStock": 330,
        "consumptionPerDay": 60
      },
      {
        "item": "mod_ion_cannon_1",
        "markup": 0.352,
        "targetStock": 100,
        "maxStock": 200,
        "consumptionPerDay": 18
      },
      {
        "item": "mod_ion_cannon_2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_ion_cannon_long",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 30,
        "consumptionPerDay": 3
      },
      {
        "item": "mod_ion_focuser",
        "markup": 0.828,
        "targetStock": 140,
        "maxStock": 390,
        "consumptionPerDay": 69
      },
      {
        "item": "mod_jump_drive_1",
        "markup": 0.352,
        "targetStock": 20,
        "maxStock": 40,
        "consumptionPerDay": 4
      },
      {
        "item": "mod_mining_laser_1",
        "markup": 0.828,
        "targetStock": 80,
        "maxStock": 220,
        "consumptionPerDay": 40
      },
      {
        "item": "mod_mining_laser_2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_mining_upgrade",
        "markup": 0.828,
        "targetStock": 120,
        "maxStock": 330,
        "consumptionPerDay": 58
      },
      {
        "item": "mod_missile_guidance",
        "markup": 0.828,
        "targetStock": 110,
        "maxStock": 290,
        "consumptionPerDay": 51
      },
      {
        "item": "mod_nanite_repair",
        "markup": 0.828,
        "targetStock": 100,
        "maxStock": 270,
        "consumptionPerDay": 46
      },
      {
        "item": "mod_nanofiber",
        "markup": 0.828,
        "targetStock": 70,
        "maxStock": 190,
        "consumptionPerDay": 34
      },
      {
        "item": "mod_overdrive",
        "markup": 0.352,
        "targetStock": 210,
        "maxStock": 420,
        "consumptionPerDay": 38
      },
      {
        "item": "mod_power_amplifier",
        "markup": 0.828,
        "targetStock": 170,
        "maxStock": 460,
        "consumptionPerDay": 82
      },
      {
        "item": "mod_rail_stabilizer",
        "markup": 0.828,
        "targetStock": 90,
        "maxStock": 240,
        "consumptionPerDay": 41
      },
      {
        "item": "mod_railgun_1",
        "markup": 0.352,
        "targetStock": 90,
        "maxStock": 180,
        "consumptionPerDay": 17
      },
      {
        "item": "mod_railgun_2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_range_amplifier",
        "markup": 0.828,
        "targetStock": 130,
        "maxStock": 350,
        "consumptionPerDay": 61
      },
      {
        "item": "mod_resist_antimatter_1",
        "markup": 0.828,
        "targetStock": 90,
        "maxStock": 250,
        "consumptionPerDay": 43
      },
      {
        "item": "mod_resist_antimatter_2",
        "markup": 0.828,
        "targetStock": 20,
        "maxStock": 50,
        "consumptionPerDay": 7
      },
      {
        "item": "mod_resist_ballistic_1",
        "markup": 0.352,
        "targetStock": 210,
        "maxStock": 420,
        "consumptionPerDay": 38
      },
      {
        "item": "mod_resist_ballistic_2",
        "markup": 0.828,
        "targetStock": 20,
        "maxStock": 50,
        "consumptionPerDay": 7
      },
      {
        "item": "mod_resist_ion_1",
        "markup": 0.352,
        "targetStock": 80,
        "maxStock": 160,
        "consumptionPerDay": 15
      },
      {
        "item": "mod_resist_ion_2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 20,
        "consumptionPerDay": 2
      },
      {
        "item": "mod_scrap_cutter",
        "markup": 0.828,
        "targetStock": 60,
        "maxStock": 170,
        "consumptionPerDay": 30
      },
      {
        "item": "mod_smelter_1",
        "markup": 0.828,
        "targetStock": 80,
        "maxStock": 220,
        "consumptionPerDay": 40
      },
      {
        "item": "mod_solar_1",
        "markup": 0.828,
        "targetStock": 70,
        "maxStock": 190,
        "consumptionPerDay": 34
      },
      {
        "item": "mod_stasis_web",
        "markup": 0.828,
        "targetStock": 110,
        "maxStock": 300,
        "consumptionPerDay": 54
      },
      {
        "item": "mod_structure_reinforcement",
        "markup": 0.352,
        "targetStock": 200,
        "maxStock": 400,
        "consumptionPerDay": 37
      },
      {
        "item": "mod_target_painter",
        "markup": 0.828,
        "targetStock": 140,
        "maxStock": 390,
        "consumptionPerDay": 70
      },
      {
        "item": "mod_targeting_computer",
        "markup": 0.828,
        "targetStock": 100,
        "maxStock": 280,
        "consumptionPerDay": 49
      },
      {
        "item": "mod_tracking_computer",
        "markup": 0.828,
        "targetStock": 100,
        "maxStock": 280,
        "consumptionPerDay": 49
      },
      {
        "item": "mod_warp_disruptor_1",
        "markup": 0.828,
        "targetStock": 100,
        "maxStock": 270,
        "consumptionPerDay": 46
      },
      {
        "item": "mod_warp_disruptor_2",
        "markup": 0.352,
        "targetStock": 20,
        "maxStock": 40,
        "consumptionPerDay": 3
      },
      {
        "item": "mod_warp_rescue_1",
        "markup": 0.828,
        "targetStock": 60,
        "maxStock": 160,
        "consumptionPerDay": 27
      },
      {
        "item": "mod_warp_stabilizer",
        "markup": 0.828,
        "targetStock": 90,
        "maxStock": 240,
        "consumptionPerDay": 41
      },
      {
        "item": "mod_weapon_amplifier",
        "markup": 0.828,
        "targetStock": 130,
        "maxStock": 350,
        "consumptionPerDay": 62
      },
      {
        "item": "part_barrels",
        "markup": 0.352,
        "targetStock": 1950,
        "maxStock": 3900,
        "consumptionPerDay": 365
      },
      {
        "item": "part_emitters",
        "markup": 0.352,
        "targetStock": 840,
        "maxStock": 1680,
        "consumptionPerDay": 156
      },
      {
        "item": "part_focus_lens_hard",
        "markup": 0.828,
        "targetStock": 1660,
        "maxStock": 4510,
        "consumptionPerDay": 812
      },
      {
        "item": "part_focus_lens_precision",
        "markup": 0.828,
        "targetStock": 1280,
        "maxStock": 3470,
        "consumptionPerDay": 624
      },
      {
        "item": "part_girders",
        "markup": 0.352,
        "targetStock": 3450,
        "maxStock": 6900,
        "consumptionPerDay": 643
      },
      {
        "item": "part_jump_tank",
        "markup": 0.352,
        "targetStock": 5770,
        "maxStock": 11540,
        "consumptionPerDay": 579
      },
      {
        "item": "part_photocells",
        "markup": 0.828,
        "targetStock": 2080,
        "maxStock": 5650,
        "consumptionPerDay": 1019
      }
    ],
    "system_4c": [
      {
        "item": "ammo_rail_slug_1",
        "markup": 0.352,
        "targetStock": 177860,
        "maxStock": 355720,
        "consumptionPerDay": 36018
      },
      {
        "item": "asm_control_unit",
        "markup": 0.828,
        "targetStock": 600,
        "maxStock": 1630,
        "consumptionPerDay": 292
      },
      {
        "item": "asm_drive_core",
        "markup": 0.352,
        "targetStock": 840,
        "maxStock": 1680,
        "consumptionPerDay": 156
      },
      {
        "item": "asm_hull_segment",
        "markup": 0.352,
        "targetStock": 600,
        "maxStock": 1200,
        "consumptionPerDay": 113
      },
      {
        "item": "asm_power_block",
        "markup": 0.828,
        "targetStock": 500,
        "maxStock": 1360,
        "consumptionPerDay": 245
      },
      {
        "item": "bio_hemp",
        "markup": 0.828,
        "targetStock": 24300,
        "maxStock": 48600,
        "consumptionPerDay": 2858
      },
      {
        "item": "bio_herb",
        "markup": 0.828,
        "targetStock": 3500,
        "maxStock": 9290,
        "consumptionPerDay": 1683
      },
      {
        "item": "bio_protein",
        "markup": 0.828,
        "targetStock": 24260,
        "maxStock": 48520,
        "consumptionPerDay": 7945
      },
      {
        "item": "bio_seed_hemp",
        "markup": 0.352,
        "targetStock": 5060,
        "maxStock": 10120,
        "consumptionPerDay": 951
      },
      {
        "item": "bio_seed_herb",
        "markup": 0.352,
        "targetStock": 2990,
        "maxStock": 5980,
        "consumptionPerDay": 560
      },
      {
        "item": "bio_seed_wheat",
        "markup": 0.352,
        "targetStock": 4440,
        "maxStock": 8880,
        "consumptionPerDay": 833
      },
      {
        "item": "bio_stim_attack",
        "markup": 0.828,
        "targetStock": 190,
        "maxStock": 520,
        "consumptionPerDay": 94
      },
      {
        "item": "bio_stim_defense",
        "markup": 0.828,
        "targetStock": 190,
        "maxStock": 520,
        "consumptionPerDay": 94
      },
      {
        "item": "bio_stim_flight",
        "markup": 0.828,
        "targetStock": 190,
        "maxStock": 520,
        "consumptionPerDay": 94
      },
      {
        "item": "bio_stim_mining",
        "markup": 0.828,
        "targetStock": 190,
        "maxStock": 520,
        "consumptionPerDay": 94
      },
      {
        "item": "bio_wheat",
        "markup": 0.828,
        "targetStock": 6380,
        "maxStock": 14210,
        "consumptionPerDay": 2501
      },
      {
        "item": "bio_wheat_grist",
        "markup": 0.828,
        "targetStock": 4710,
        "maxStock": 11460,
        "consumptionPerDay": 2070
      },
      {
        "item": "bld_admin_center",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 3
      },
      {
        "item": "bld_air_dome",
        "markup": 0.828,
        "targetStock": 40,
        "maxStock": 110,
        "consumptionPerDay": 19
      },
      {
        "item": "bld_clone_center",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 3
      },
      {
        "item": "bld_clone_pod",
        "markup": 0.828,
        "targetStock": 30,
        "maxStock": 80,
        "consumptionPerDay": 13
      },
      {
        "item": "bld_corridor",
        "markup": 0.828,
        "targetStock": 1600,
        "maxStock": 4360,
        "consumptionPerDay": 786
      },
      {
        "item": "bld_corridor_hub",
        "markup": 0.828,
        "targetStock": 160,
        "maxStock": 440,
        "consumptionPerDay": 78
      },
      {
        "item": "bld_excavator",
        "markup": 0.828,
        "targetStock": 40,
        "maxStock": 110,
        "consumptionPerDay": 19
      },
      {
        "item": "bld_greenhouse",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 3
      },
      {
        "item": "bld_insect_farm",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 6
      },
      {
        "item": "bld_mill",
        "markup": 0.828,
        "targetStock": 30,
        "maxStock": 80,
        "consumptionPerDay": 13
      },
      {
        "item": "bld_research_station",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 4
      },
      {
        "item": "bld_soil_mixer",
        "markup": 0.828,
        "targetStock": 20,
        "maxStock": 60,
        "consumptionPerDay": 9
      },
      {
        "item": "bld_solar_field",
        "markup": 0.828,
        "targetStock": 30,
        "maxStock": 80,
        "consumptionPerDay": 13
      },
      {
        "item": "bld_water_pump",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 4
      },
      {
        "item": "blueprint_luxus",
        "markup": 0.352,
        "targetStock": 60,
        "maxStock": 120,
        "consumptionPerDay": 10
      },
      {
        "item": "cont_cargo_large",
        "markup": 0.828,
        "targetStock": 60,
        "maxStock": 120,
        "consumptionPerDay": 13
      },
      {
        "item": "cont_cargo_medium",
        "markup": 0.352,
        "targetStock": 450,
        "maxStock": 900,
        "consumptionPerDay": 36
      },
      {
        "item": "cont_cargo_small",
        "markup": 0.352,
        "targetStock": 1950,
        "maxStock": 3900,
        "consumptionPerDay": 120
      },
      {
        "item": "cont_secure_large",
        "markup": 0.828,
        "targetStock": 30,
        "maxStock": 60,
        "consumptionPerDay": 8
      },
      {
        "item": "cont_secure_medium",
        "markup": 0.828,
        "targetStock": 70,
        "maxStock": 140,
        "consumptionPerDay": 22
      },
      {
        "item": "cont_secure_small",
        "markup": 0.828,
        "targetStock": 260,
        "maxStock": 520,
        "consumptionPerDay": 72
      },
      {
        "item": "mat_deuterium",
        "markup": 0.828,
        "targetStock": 410,
        "maxStock": 2000,
        "consumptionPerDay": 200
      },
      {
        "item": "mat_helium3",
        "markup": 0.352,
        "targetStock": 1160,
        "maxStock": 2320,
        "consumptionPerDay": 216
      },
      {
        "item": "missile_antimatter_1",
        "markup": 0.828,
        "targetStock": 5050,
        "maxStock": 12030,
        "consumptionPerDay": 2161
      },
      {
        "item": "mod_afterburner",
        "markup": 0.352,
        "targetStock": 210,
        "maxStock": 420,
        "consumptionPerDay": 38
      },
      {
        "item": "mod_alignment_aid",
        "markup": 0.828,
        "targetStock": 100,
        "maxStock": 280,
        "consumptionPerDay": 49
      },
      {
        "item": "mod_antimatter_launcher_1",
        "markup": 0.828,
        "targetStock": 40,
        "maxStock": 100,
        "consumptionPerDay": 17
      },
      {
        "item": "mod_antimatter_launcher_2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_armor_plate_1",
        "markup": 0.352,
        "targetStock": 160,
        "maxStock": 320,
        "consumptionPerDay": 30
      },
      {
        "item": "mod_armor_plate_2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_battery_1",
        "markup": 0.828,
        "targetStock": 80,
        "maxStock": 220,
        "consumptionPerDay": 40
      },
      {
        "item": "mod_battery_2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_cargo_expander_1",
        "markup": 0.352,
        "targetStock": 210,
        "maxStock": 420,
        "consumptionPerDay": 40
      },
      {
        "item": "mod_cargo_expander_2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_cargo_pod_rts42",
        "markup": 0.828,
        "targetStock": 40,
        "maxStock": 120,
        "consumptionPerDay": 21
      },
      {
        "item": "mod_collector_large",
        "markup": 0.828,
        "targetStock": 110,
        "maxStock": 290,
        "consumptionPerDay": 51
      },
      {
        "item": "mod_decoy_1",
        "markup": 0.828,
        "targetStock": 130,
        "maxStock": 360,
        "consumptionPerDay": 63
      },
      {
        "item": "mod_deflector",
        "markup": 0.828,
        "targetStock": 20,
        "maxStock": 60,
        "consumptionPerDay": 10
      },
      {
        "item": "mod_deflector_2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 20,
        "consumptionPerDay": 2
      },
      {
        "item": "mod_deflector_booster_1",
        "markup": 0.828,
        "targetStock": 40,
        "maxStock": 120,
        "consumptionPerDay": 21
      },
      {
        "item": "mod_deflector_booster_2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 20,
        "consumptionPerDay": 2
      },
      {
        "item": "mod_deflector_hardener",
        "markup": 0.828,
        "targetStock": 40,
        "maxStock": 100,
        "consumptionPerDay": 17
      },
      {
        "item": "mod_deflector_recharger",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 20,
        "consumptionPerDay": 2
      },
      {
        "item": "mod_deflector_relay",
        "markup": 0.828,
        "targetStock": 60,
        "maxStock": 160,
        "consumptionPerDay": 26
      },
      {
        "item": "mod_drive_1",
        "markup": 0.352,
        "targetStock": 1990,
        "maxStock": 3980,
        "consumptionPerDay": 308
      },
      {
        "item": "mod_drive_2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_dynamo_regulator",
        "markup": 0.828,
        "targetStock": 120,
        "maxStock": 320,
        "consumptionPerDay": 57
      },
      {
        "item": "mod_harness_1",
        "markup": 0.352,
        "targetStock": 2630,
        "maxStock": 5260,
        "consumptionPerDay": 491
      },
      {
        "item": "mod_harness_2",
        "markup": 0.352,
        "targetStock": 30,
        "maxStock": 60,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_harness_l1",
        "markup": 0.352,
        "targetStock": 80,
        "maxStock": 160,
        "consumptionPerDay": 14
      },
      {
        "item": "mod_harness_l2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 30,
        "consumptionPerDay": 4
      },
      {
        "item": "mod_harness_m1",
        "markup": 0.352,
        "targetStock": 150,
        "maxStock": 300,
        "consumptionPerDay": 28
      },
      {
        "item": "mod_harness_m2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_heat_sink_1",
        "markup": 0.352,
        "targetStock": 230,
        "maxStock": 460,
        "consumptionPerDay": 43
      },
      {
        "item": "mod_heat_sink_2",
        "markup": 0.352,
        "targetStock": 20,
        "maxStock": 40,
        "consumptionPerDay": 3
      },
      {
        "item": "mod_hide_1",
        "markup": 0.828,
        "targetStock": 120,
        "maxStock": 330,
        "consumptionPerDay": 60
      },
      {
        "item": "mod_ion_cannon_1",
        "markup": 0.352,
        "targetStock": 100,
        "maxStock": 200,
        "consumptionPerDay": 18
      },
      {
        "item": "mod_ion_cannon_2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_ion_cannon_long",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 30,
        "consumptionPerDay": 3
      },
      {
        "item": "mod_ion_focuser",
        "markup": 0.828,
        "targetStock": 140,
        "maxStock": 390,
        "consumptionPerDay": 69
      },
      {
        "item": "mod_jump_drive_1",
        "markup": 0.352,
        "targetStock": 20,
        "maxStock": 40,
        "consumptionPerDay": 4
      },
      {
        "item": "mod_mining_laser_1",
        "markup": 0.828,
        "targetStock": 80,
        "maxStock": 220,
        "consumptionPerDay": 40
      },
      {
        "item": "mod_mining_laser_2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_mining_upgrade",
        "markup": 0.828,
        "targetStock": 120,
        "maxStock": 330,
        "consumptionPerDay": 58
      },
      {
        "item": "mod_missile_guidance",
        "markup": 0.828,
        "targetStock": 110,
        "maxStock": 290,
        "consumptionPerDay": 51
      },
      {
        "item": "mod_nanite_repair",
        "markup": 0.828,
        "targetStock": 100,
        "maxStock": 270,
        "consumptionPerDay": 46
      },
      {
        "item": "mod_nanofiber",
        "markup": 0.828,
        "targetStock": 70,
        "maxStock": 190,
        "consumptionPerDay": 34
      },
      {
        "item": "mod_overdrive",
        "markup": 0.352,
        "targetStock": 210,
        "maxStock": 420,
        "consumptionPerDay": 38
      },
      {
        "item": "mod_power_amplifier",
        "markup": 0.828,
        "targetStock": 170,
        "maxStock": 460,
        "consumptionPerDay": 82
      },
      {
        "item": "mod_rail_stabilizer",
        "markup": 0.828,
        "targetStock": 90,
        "maxStock": 240,
        "consumptionPerDay": 41
      },
      {
        "item": "mod_railgun_1",
        "markup": 0.352,
        "targetStock": 90,
        "maxStock": 180,
        "consumptionPerDay": 17
      },
      {
        "item": "mod_railgun_2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_range_amplifier",
        "markup": 0.828,
        "targetStock": 130,
        "maxStock": 350,
        "consumptionPerDay": 61
      },
      {
        "item": "mod_resist_antimatter_1",
        "markup": 0.828,
        "targetStock": 90,
        "maxStock": 250,
        "consumptionPerDay": 43
      },
      {
        "item": "mod_resist_antimatter_2",
        "markup": 0.828,
        "targetStock": 20,
        "maxStock": 50,
        "consumptionPerDay": 7
      },
      {
        "item": "mod_resist_ballistic_1",
        "markup": 0.352,
        "targetStock": 210,
        "maxStock": 420,
        "consumptionPerDay": 38
      },
      {
        "item": "mod_resist_ballistic_2",
        "markup": 0.828,
        "targetStock": 20,
        "maxStock": 50,
        "consumptionPerDay": 7
      },
      {
        "item": "mod_resist_ion_1",
        "markup": 0.352,
        "targetStock": 80,
        "maxStock": 160,
        "consumptionPerDay": 15
      },
      {
        "item": "mod_resist_ion_2",
        "markup": 0.828,
        "targetStock": 10,
        "maxStock": 20,
        "consumptionPerDay": 2
      },
      {
        "item": "mod_scrap_cutter",
        "markup": 0.828,
        "targetStock": 60,
        "maxStock": 170,
        "consumptionPerDay": 30
      },
      {
        "item": "mod_smelter_1",
        "markup": 0.828,
        "targetStock": 80,
        "maxStock": 220,
        "consumptionPerDay": 40
      },
      {
        "item": "mod_solar_1",
        "markup": 0.828,
        "targetStock": 70,
        "maxStock": 190,
        "consumptionPerDay": 34
      },
      {
        "item": "mod_stasis_web",
        "markup": 0.828,
        "targetStock": 110,
        "maxStock": 300,
        "consumptionPerDay": 54
      },
      {
        "item": "mod_structure_reinforcement",
        "markup": 0.352,
        "targetStock": 200,
        "maxStock": 400,
        "consumptionPerDay": 37
      },
      {
        "item": "mod_target_painter",
        "markup": 0.828,
        "targetStock": 140,
        "maxStock": 390,
        "consumptionPerDay": 70
      },
      {
        "item": "mod_targeting_computer",
        "markup": 0.828,
        "targetStock": 100,
        "maxStock": 280,
        "consumptionPerDay": 49
      },
      {
        "item": "mod_tracking_computer",
        "markup": 0.828,
        "targetStock": 100,
        "maxStock": 280,
        "consumptionPerDay": 49
      },
      {
        "item": "mod_warp_disruptor_1",
        "markup": 0.828,
        "targetStock": 100,
        "maxStock": 270,
        "consumptionPerDay": 46
      },
      {
        "item": "mod_warp_disruptor_2",
        "markup": 0.352,
        "targetStock": 20,
        "maxStock": 40,
        "consumptionPerDay": 3
      },
      {
        "item": "mod_warp_rescue_1",
        "markup": 0.828,
        "targetStock": 60,
        "maxStock": 160,
        "consumptionPerDay": 27
      },
      {
        "item": "mod_warp_stabilizer",
        "markup": 0.828,
        "targetStock": 90,
        "maxStock": 240,
        "consumptionPerDay": 41
      },
      {
        "item": "mod_weapon_amplifier",
        "markup": 0.828,
        "targetStock": 130,
        "maxStock": 350,
        "consumptionPerDay": 62
      },
      {
        "item": "part_barrels",
        "markup": 0.352,
        "targetStock": 1950,
        "maxStock": 3900,
        "consumptionPerDay": 365
      },
      {
        "item": "part_emitters",
        "markup": 0.352,
        "targetStock": 840,
        "maxStock": 1680,
        "consumptionPerDay": 156
      },
      {
        "item": "part_focus_lens_hard",
        "markup": 0.828,
        "targetStock": 1660,
        "maxStock": 4510,
        "consumptionPerDay": 812
      },
      {
        "item": "part_focus_lens_precision",
        "markup": 0.828,
        "targetStock": 1280,
        "maxStock": 3470,
        "consumptionPerDay": 624
      },
      {
        "item": "part_girders",
        "markup": 0.352,
        "targetStock": 3450,
        "maxStock": 6900,
        "consumptionPerDay": 643
      },
      {
        "item": "part_jump_tank",
        "markup": 0.352,
        "targetStock": 5770,
        "maxStock": 11540,
        "consumptionPerDay": 579
      },
      {
        "item": "part_photocells",
        "markup": 0.828,
        "targetStock": 2080,
        "maxStock": 5650,
        "consumptionPerDay": 1019
      }
    ],
    "system_5": [
      {
        "item": "ammo_rail_slug_1",
        "markup": 1.471,
        "targetStock": 35200,
        "maxStock": 161270,
        "consumptionPerDay": 36018
      },
      {
        "item": "asm_control_unit",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 1040,
        "consumptionPerDay": 292
      },
      {
        "item": "asm_drive_core",
        "markup": 1.471,
        "targetStock": 160,
        "maxStock": 710,
        "consumptionPerDay": 156
      },
      {
        "item": "asm_hull_segment",
        "markup": 1.471,
        "targetStock": 120,
        "maxStock": 520,
        "consumptionPerDay": 113
      },
      {
        "item": "asm_power_block",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 870,
        "consumptionPerDay": 245
      },
      {
        "item": "bio_hemp",
        "markup": 2.341,
        "targetStock": 5910,
        "maxStock": 13830,
        "consumptionPerDay": 2858
      },
      {
        "item": "bio_herb",
        "markup": 2.341,
        "targetStock": 940,
        "maxStock": 6700,
        "consumptionPerDay": 1683
      },
      {
        "item": "bio_protein",
        "markup": 2.341,
        "targetStock": 7260,
        "maxStock": 30990,
        "consumptionPerDay": 7945
      },
      {
        "item": "bio_seed_hemp",
        "markup": 1.471,
        "targetStock": 970,
        "maxStock": 4300,
        "consumptionPerDay": 951
      },
      {
        "item": "bio_seed_herb",
        "markup": 1.471,
        "targetStock": 570,
        "maxStock": 2530,
        "consumptionPerDay": 560
      },
      {
        "item": "bio_seed_wheat",
        "markup": 1.471,
        "targetStock": 850,
        "maxStock": 3770,
        "consumptionPerDay": 833
      },
      {
        "item": "bio_stim_attack",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 340,
        "consumptionPerDay": 94
      },
      {
        "item": "bio_stim_defense",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 340,
        "consumptionPerDay": 94
      },
      {
        "item": "bio_stim_flight",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 340,
        "consumptionPerDay": 94
      },
      {
        "item": "bio_stim_mining",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 340,
        "consumptionPerDay": 94
      },
      {
        "item": "bio_wheat",
        "markup": 2.341,
        "targetStock": 1870,
        "maxStock": 9670,
        "consumptionPerDay": 2501
      },
      {
        "item": "bio_wheat_grist",
        "markup": 2.341,
        "targetStock": 1350,
        "maxStock": 8080,
        "consumptionPerDay": 2070
      },
      {
        "item": "bld_admin_center",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 3
      },
      {
        "item": "bld_air_dome",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 80,
        "consumptionPerDay": 19
      },
      {
        "item": "bld_clone_center",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 3
      },
      {
        "item": "bld_clone_pod",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 60,
        "consumptionPerDay": 13
      },
      {
        "item": "bld_corridor",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 2770,
        "consumptionPerDay": 786
      },
      {
        "item": "bld_corridor_hub",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 290,
        "consumptionPerDay": 78
      },
      {
        "item": "bld_excavator",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 80,
        "consumptionPerDay": 19
      },
      {
        "item": "bld_greenhouse",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 3
      },
      {
        "item": "bld_insect_farm",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 6
      },
      {
        "item": "bld_mill",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 60,
        "consumptionPerDay": 13
      },
      {
        "item": "bld_research_station",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 4
      },
      {
        "item": "bld_soil_mixer",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 9
      },
      {
        "item": "bld_solar_field",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 60,
        "consumptionPerDay": 13
      },
      {
        "item": "bld_water_pump",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 4
      },
      {
        "item": "blueprint_luxus",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 10
      },
      {
        "item": "cont_cargo_large",
        "markup": 2.341,
        "targetStock": 20,
        "maxStock": 60,
        "consumptionPerDay": 13
      },
      {
        "item": "cont_cargo_medium",
        "markup": 1.471,
        "targetStock": 90,
        "maxStock": 200,
        "consumptionPerDay": 36
      },
      {
        "item": "cont_cargo_small",
        "markup": 1.471,
        "targetStock": 330,
        "maxStock": 670,
        "consumptionPerDay": 120
      },
      {
        "item": "cont_secure_large",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 8
      },
      {
        "item": "cont_secure_medium",
        "markup": 2.341,
        "targetStock": 20,
        "maxStock": 90,
        "consumptionPerDay": 22
      },
      {
        "item": "cont_secure_small",
        "markup": 2.341,
        "targetStock": 80,
        "maxStock": 290,
        "consumptionPerDay": 72
      },
      {
        "item": "mat_deuterium",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 2000,
        "consumptionPerDay": 200
      },
      {
        "item": "mat_helium3",
        "markup": 1.471,
        "targetStock": 220,
        "maxStock": 980,
        "consumptionPerDay": 216
      },
      {
        "item": "mat_water",
        "markup": 1.471,
        "targetStock": 347940,
        "maxStock": 695880,
        "consumptionPerDay": 4502
      },
      {
        "item": "missile_antimatter_1",
        "markup": 2.341,
        "targetStock": 1450,
        "maxStock": 10000,
        "consumptionPerDay": 2161
      },
      {
        "item": "mod_afterburner",
        "markup": 1.471,
        "targetStock": 40,
        "maxStock": 180,
        "consumptionPerDay": 38
      },
      {
        "item": "mod_alignment_aid",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 190,
        "consumptionPerDay": 49
      },
      {
        "item": "mod_antimatter_launcher_1",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 70,
        "consumptionPerDay": 17
      },
      {
        "item": "mod_antimatter_launcher_2",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_armor_plate_1",
        "markup": 1.471,
        "targetStock": 30,
        "maxStock": 140,
        "consumptionPerDay": 30
      },
      {
        "item": "mod_armor_plate_2",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_battery_1",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 150,
        "consumptionPerDay": 40
      },
      {
        "item": "mod_battery_2",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_cargo_expander_1",
        "markup": 1.471,
        "targetStock": 40,
        "maxStock": 180,
        "consumptionPerDay": 40
      },
      {
        "item": "mod_cargo_expander_2",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_cargo_pod_rts42",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 90,
        "consumptionPerDay": 21
      },
      {
        "item": "mod_collector_large",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 190,
        "consumptionPerDay": 51
      },
      {
        "item": "mod_decoy_1",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 240,
        "consumptionPerDay": 63
      },
      {
        "item": "mod_deflector",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 50,
        "consumptionPerDay": 10
      },
      {
        "item": "mod_deflector_2",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 20,
        "consumptionPerDay": 2
      },
      {
        "item": "mod_deflector_booster_1",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 90,
        "consumptionPerDay": 21
      },
      {
        "item": "mod_deflector_booster_2",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 20,
        "consumptionPerDay": 2
      },
      {
        "item": "mod_deflector_hardener",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 70,
        "consumptionPerDay": 17
      },
      {
        "item": "mod_deflector_recharger",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 20,
        "consumptionPerDay": 2
      },
      {
        "item": "mod_deflector_relay",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 110,
        "consumptionPerDay": 26
      },
      {
        "item": "mod_drive_1",
        "markup": 1.471,
        "targetStock": 400,
        "maxStock": 1370,
        "consumptionPerDay": 308
      },
      {
        "item": "mod_drive_2",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_dynamo_regulator",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 210,
        "consumptionPerDay": 57
      },
      {
        "item": "mod_harness_1",
        "markup": 1.471,
        "targetStock": 500,
        "maxStock": 2220,
        "consumptionPerDay": 491
      },
      {
        "item": "mod_harness_2",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_harness_l1",
        "markup": 1.471,
        "targetStock": 20,
        "maxStock": 70,
        "consumptionPerDay": 14
      },
      {
        "item": "mod_harness_l2",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 30,
        "consumptionPerDay": 4
      },
      {
        "item": "mod_harness_m1",
        "markup": 1.471,
        "targetStock": 30,
        "maxStock": 130,
        "consumptionPerDay": 28
      },
      {
        "item": "mod_harness_m2",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_heat_sink_1",
        "markup": 1.471,
        "targetStock": 50,
        "maxStock": 210,
        "consumptionPerDay": 43
      },
      {
        "item": "mod_heat_sink_2",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 30,
        "consumptionPerDay": 3
      },
      {
        "item": "mod_hide_1",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 220,
        "consumptionPerDay": 60
      },
      {
        "item": "mod_ion_cannon_1",
        "markup": 1.471,
        "targetStock": 20,
        "maxStock": 90,
        "consumptionPerDay": 18
      },
      {
        "item": "mod_ion_cannon_2",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_ion_cannon_long",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 30,
        "consumptionPerDay": 3
      },
      {
        "item": "mod_ion_focuser",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 260,
        "consumptionPerDay": 69
      },
      {
        "item": "mod_jump_drive_1",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 30,
        "consumptionPerDay": 4
      },
      {
        "item": "mod_mining_laser_1",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 150,
        "consumptionPerDay": 40
      },
      {
        "item": "mod_mining_laser_2",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_mining_upgrade",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 220,
        "consumptionPerDay": 58
      },
      {
        "item": "mod_missile_guidance",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 190,
        "consumptionPerDay": 51
      },
      {
        "item": "mod_nanite_repair",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 180,
        "consumptionPerDay": 46
      },
      {
        "item": "mod_nanofiber",
        "markup": 2.341,
        "targetStock": 20,
        "maxStock": 140,
        "consumptionPerDay": 34
      },
      {
        "item": "mod_overdrive",
        "markup": 1.471,
        "targetStock": 40,
        "maxStock": 180,
        "consumptionPerDay": 38
      },
      {
        "item": "mod_power_amplifier",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 300,
        "consumptionPerDay": 82
      },
      {
        "item": "mod_rail_stabilizer",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 160,
        "consumptionPerDay": 41
      },
      {
        "item": "mod_railgun_1",
        "markup": 1.471,
        "targetStock": 20,
        "maxStock": 80,
        "consumptionPerDay": 17
      },
      {
        "item": "mod_railgun_2",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 6
      },
      {
        "item": "mod_range_amplifier",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 230,
        "consumptionPerDay": 61
      },
      {
        "item": "mod_resist_antimatter_1",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 170,
        "consumptionPerDay": 43
      },
      {
        "item": "mod_resist_antimatter_2",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 7
      },
      {
        "item": "mod_resist_ballistic_1",
        "markup": 1.471,
        "targetStock": 40,
        "maxStock": 180,
        "consumptionPerDay": 38
      },
      {
        "item": "mod_resist_ballistic_2",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 40,
        "consumptionPerDay": 7
      },
      {
        "item": "mod_resist_ion_1",
        "markup": 1.471,
        "targetStock": 20,
        "maxStock": 80,
        "consumptionPerDay": 15
      },
      {
        "item": "mod_resist_ion_2",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 20,
        "consumptionPerDay": 2
      },
      {
        "item": "mod_scrap_cutter",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 120,
        "consumptionPerDay": 30
      },
      {
        "item": "mod_smelter_1",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 150,
        "consumptionPerDay": 40
      },
      {
        "item": "mod_solar_1",
        "markup": 2.341,
        "targetStock": 20,
        "maxStock": 140,
        "consumptionPerDay": 34
      },
      {
        "item": "mod_stasis_web",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 200,
        "consumptionPerDay": 54
      },
      {
        "item": "mod_structure_reinforcement",
        "markup": 1.471,
        "targetStock": 40,
        "maxStock": 170,
        "consumptionPerDay": 37
      },
      {
        "item": "mod_target_painter",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 260,
        "consumptionPerDay": 70
      },
      {
        "item": "mod_targeting_computer",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 190,
        "consumptionPerDay": 49
      },
      {
        "item": "mod_tracking_computer",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 190,
        "consumptionPerDay": 49
      },
      {
        "item": "mod_warp_disruptor_1",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 180,
        "consumptionPerDay": 46
      },
      {
        "item": "mod_warp_disruptor_2",
        "markup": 1.471,
        "targetStock": 10,
        "maxStock": 30,
        "consumptionPerDay": 3
      },
      {
        "item": "mod_warp_rescue_1",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 110,
        "consumptionPerDay": 27
      },
      {
        "item": "mod_warp_stabilizer",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 160,
        "consumptionPerDay": 41
      },
      {
        "item": "mod_weapon_amplifier",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 230,
        "consumptionPerDay": 62
      },
      {
        "item": "ore_helium3_ice",
        "markup": 1.471,
        "targetStock": 28090,
        "maxStock": 56180,
        "consumptionPerDay": 3601
      },
      {
        "item": "part_barrels",
        "markup": 1.471,
        "targetStock": 370,
        "maxStock": 1650,
        "consumptionPerDay": 365
      },
      {
        "item": "part_emitters",
        "markup": 1.471,
        "targetStock": 160,
        "maxStock": 710,
        "consumptionPerDay": 156
      },
      {
        "item": "part_focus_lens_hard",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 2860,
        "consumptionPerDay": 812
      },
      {
        "item": "part_focus_lens_precision",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 2200,
        "consumptionPerDay": 624
      },
      {
        "item": "part_girders",
        "markup": 1.471,
        "targetStock": 660,
        "maxStock": 2920,
        "consumptionPerDay": 643
      },
      {
        "item": "part_jump_tank",
        "markup": 1.471,
        "targetStock": 1150,
        "maxStock": 2840,
        "consumptionPerDay": 579
      },
      {
        "item": "part_photocells",
        "markup": 2.341,
        "targetStock": 10,
        "maxStock": 3580,
        "consumptionPerDay": 1019
      }
    ]
  },
  "colonyConfig": {
    "cloneLifeHours": 3,
    "clonesPerPodHour": 3.9,
    "proteinPerClone": 1,
    "clonesStoredPerPod": 6,
    "centerCloneCapacity": 30,
    "maxBuildings": 35,
    "storageCapacity": 4250,
    "boost": {
      "factor": 1.1,
      "items": [
        {
          "item": "trade_coffee",
          "hours": 1.05
        },
        {
          "item": "trade_medkit",
          "hours": 1.26
        },
        {
          "item": "trade_paper_book",
          "hours": 1.4
        },
        {
          "item": "trade_vinyl",
          "hours": 1.75
        },
        {
          "item": "trade_whisky",
          "hours": 2.1
        }
      ]
    }
  },
  "colonyBuildings": [
    {
      "kind": "admin",
      "item": "bld_admin_center",
      "name": "Verwaltungszentrum",
      "slots": 0,
      "powerKw": -8,
      "airSource": false,
      "clonePod": false,
      "network": false,
      "recipes": []
    },
    {
      "kind": "bluedome",
      "item": "bld_air_dome",
      "name": "Luftkuppel",
      "slots": 0,
      "powerKw": -2,
      "airSource": true,
      "clonePod": false,
      "network": false,
      "recipes": []
    },
    {
      "kind": "clonecenter",
      "item": "bld_clone_center",
      "name": "Klonzentrum",
      "slots": 0,
      "powerKw": -10,
      "airSource": false,
      "clonePod": false,
      "network": false,
      "recipes": []
    },
    {
      "kind": "clonepod",
      "item": "bld_clone_pod",
      "name": "Klonkammer",
      "slots": 0,
      "powerKw": -6,
      "airSource": false,
      "clonePod": true,
      "network": false,
      "recipes": []
    },
    {
      "kind": "greenhouse",
      "item": "bld_greenhouse",
      "name": "Gewächshaus",
      "slots": 12,
      "powerKw": -25,
      "airSource": false,
      "clonePod": false,
      "network": false,
      "recipes": [
        {
          "variant": "hemp",
          "inputs": {
            "bio_humus": 1.2,
            "mat_water": 0.433,
            "bio_seed_hemp": 0.12
          },
          "outputs": {
            "bio_hemp": 1.2,
            "bio_seed_hemp": 0.12135,
            "bio_plant_waste": 1.2
          }
        },
        {
          "variant": "wheat",
          "inputs": {
            "bio_humus": 1,
            "mat_water": 0.361,
            "bio_seed_wheat": 0.1
          },
          "outputs": {
            "bio_wheat": 1,
            "bio_seed_wheat": 0.10113,
            "bio_plant_waste": 1
          }
        },
        {
          "variant": "herb",
          "inputs": {
            "bio_humus": 0.6,
            "mat_water": 0.216,
            "bio_seed_herb": 0.06
          },
          "outputs": {
            "bio_herb": 0.6,
            "bio_seed_herb": 0.06068,
            "bio_plant_waste": 0.6
          }
        }
      ]
    },
    {
      "kind": "insects",
      "item": "bld_insect_farm",
      "name": "Insektenfarm",
      "slots": 6,
      "powerKw": -12,
      "airSource": false,
      "clonePod": false,
      "network": false,
      "recipes": [
        {
          "inputs": {
            "bio_plant_waste": 5.6
          },
          "outputs": {
            "bio_protein": 4.333,
            "bio_fertilizer": 2.8
          }
        }
      ]
    },
    {
      "kind": "pump",
      "item": "bld_water_pump",
      "name": "Wasserpumpe",
      "slots": 8,
      "powerKw": -15,
      "airSource": false,
      "clonePod": false,
      "network": false,
      "recipes": [
        {
          "inputs": {},
          "outputs": {
            "mat_water": 1.515
          }
        }
      ]
    },
    {
      "kind": "mixer",
      "item": "bld_soil_mixer",
      "name": "Mischanlage",
      "slots": 4,
      "powerKw": -18,
      "airSource": false,
      "clonePod": false,
      "network": false,
      "recipes": [
        {
          "inputs": {
            "bio_raw_soil": 16.8,
            "bio_fertilizer": 4.2
          },
          "outputs": {
            "bio_humus": 16.8
          }
        },
        {
          "inputs": {
            "bio_raw_soil": 16.8,
            "mat_slag": 16.8
          },
          "outputs": {
            "bio_humus": 16.8
          }
        }
      ]
    },
    {
      "kind": "mill",
      "item": "bld_mill",
      "name": "Mühle",
      "slots": 3,
      "powerKw": -10,
      "airSource": false,
      "clonePod": false,
      "network": false,
      "recipes": [
        {
          "inputs": {
            "bio_wheat": 4
          },
          "outputs": {
            "bio_wheat_grist": 4
          }
        }
      ]
    },
    {
      "kind": "excavator",
      "item": "bld_excavator",
      "name": "Abbau-Fahrzeug",
      "slots": 2,
      "powerKw": -20,
      "airSource": false,
      "clonePod": false,
      "network": false,
      "recipes": [
        {
          "inputs": {},
          "outputs": {
            "bio_raw_soil": 33.6
          }
        }
      ]
    },
    {
      "kind": "research",
      "item": "bld_research_station",
      "name": "Forschungsstation",
      "slots": 8,
      "powerKw": -20,
      "airSource": false,
      "clonePod": false,
      "network": false,
      "recipes": []
    },
    {
      "kind": "solar",
      "item": "bld_solar_field",
      "name": "Solarfeld",
      "slots": 0,
      "powerKw": 135,
      "airSource": false,
      "clonePod": false,
      "network": false,
      "recipes": []
    },
    {
      "kind": "hub",
      "item": "bld_corridor_hub",
      "name": "Gangknoten",
      "slots": 0,
      "powerKw": 0,
      "airSource": false,
      "clonePod": false,
      "network": true,
      "recipes": []
    },
    {
      "kind": "corridor",
      "item": "bld_corridor",
      "name": "Gangstück",
      "slots": 0,
      "powerKw": 0,
      "airSource": false,
      "clonePod": false,
      "network": true,
      "recipes": []
    }
  ],
  "scrapStats": {
    "partSeams": 3,
    "seamUnits": 1,
    "breakUnits": 3,
    "totalLargePerPart": 6,
    "partBoxExpectedSell": 911.26,
    "nestUnits": 6,
    "nestExtraExpectedSell": 14.02
  },
  "canary": {
    "id": "QA-SG-0612-7F3A91",
    "author": "Quiq Aerospace",
    "ghostItems": [
      {
        "id": "mat_quiqium_alloy",
        "name": "Quiqium-Legierung",
        "group": "Materialien",
        "volume": 0.37,
        "mass": 1840,
        "basePrice": 1337,
        "targetStock": 211,
        "maxStock": 1847
      },
      {
        "id": "part_aerospace_relay_q7",
        "name": "Aerospace-Relais Q7",
        "group": "Bauteile",
        "volume": 0.29,
        "mass": 410,
        "basePrice": 4207,
        "targetStock": 37,
        "maxStock": 389
      },
      {
        "id": "trade_qa_signal_beacon",
        "name": "Signalbake QA-7F",
        "group": "Handelswaren/Alien-Funde",
        "volume": 1.3,
        "mass": 77,
        "basePrice": 21317,
        "targetStock": 3,
        "maxStock": 17
      },
      {
        "id": "mod_flux_stabilizer_proto",
        "name": "Flux-Stabilisator (Prototyp)",
        "group": "Module/Low",
        "volume": 0,
        "mass": 0,
        "basePrice": 17391,
        "targetStock": 11,
        "maxStock": 53
      },
      {
        "id": "mat_isotop_carrier_x9",
        "name": "Isotop-Träger X9",
        "group": "Bauteile",
        "volume": 0.43,
        "mass": 620,
        "basePrice": 2917,
        "targetStock": 41,
        "maxStock": 313
      }
    ],
    "ghostRecipe": {
      "id": "make_quiqium_alloy",
      "name": "Quiqium-Legierung gießen",
      "duration": 73,
      "facilities": [
        "factory"
      ],
      "inputs": {
        "mat_iron": 7,
        "mat_nickel": 3,
        "mat_silicon": 2
      },
      "outputs": {
        "mat_quiqium_alloy": 5
      }
    },
    "marketProbe": {
      "elasticityRef": 0.5,
      "spreadRef": 0.3,
      "offset": 3,
      "tieBreak": 0.0017
    }
  }
};
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = DATA;
  }
  root.SPACE_GAME_DATA = DATA;
})(typeof window !== 'undefined' ? window : globalThis);

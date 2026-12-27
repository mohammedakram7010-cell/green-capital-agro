/**
 * ILLUSTRATIVE_DEFAULTS_REPLACE_WITH_LAB_DATA
 *
 * All yield multipliers, diversion percentages, and indicative INR value bands below
 * are illustrative modeling defaults for the Agro-Waste Value Calculator.
 * Replace these coefficients with Green Capital Agro's audited lab formulation metrics
 * before publishing final commercial commitments.
 */

export type ByProductId =
  | 'tomato-skins'
  | 'guava-skins-seeds'
  | 'mango-peels'
  | 'pineapple-peels'
  | 'banana-skins'
  | 'paddy-straw'
  | 'kappi-tapioca'
  | 'spent-yeast';

export interface ByProductConfig {
  id: ByProductId;
  label: string;
  category: string;
  /** Stabilized MolaSafe™-enriched feed/blend kg produced per 1 kg raw input */
  blendYieldRatio: number;
  /** Percentage of raw waste mass diverted from open dumping / landfill (0-100) */
  landfillDiversionPct: number;
  /** Indicative lower-bound value in INR per kg of recovered blend */
  minInrPerKgBlend: number;
  /** Indicative upper-bound value in INR per kg of recovered blend */
  maxInrPerKgBlend: number;
  /** Typical dry-matter & nutritional advantage note */
  formulationNote: string;
}

export const ILLUSTRATIVE_DEFAULTS_REPLACE_WITH_LAB_DATA: ByProductConfig[] = [
  {
    id: 'tomato-skins',
    label: 'Tomato skins',
    category: 'Horticultural Pomace',
    blendYieldRatio: 0.48,
    landfillDiversionPct: 94,
    minInrPerKgBlend: 16,
    maxInrPerKgBlend: 22,
    formulationNote: 'Lycopene-rich pomace stabilized with MolaSafe™ mineral binder for dairy & poultry rations.',
  },
  {
    id: 'guava-skins-seeds',
    label: 'Guava skins + seeds',
    category: 'Orchard Processing Residue',
    blendYieldRatio: 0.56,
    landfillDiversionPct: 95,
    minInrPerKgBlend: 15,
    maxInrPerKgBlend: 21,
    formulationNote: 'High-fiber seed & peel matrix conditioned for improved ruminant palatability and shelf stability.',
  },
  {
    id: 'mango-peels',
    label: 'Mango peels',
    category: 'Seasonal Fruit Processing',
    blendYieldRatio: 0.52,
    landfillDiversionPct: 93,
    minInrPerKgBlend: 14,
    maxInrPerKgBlend: 20,
    formulationNote: 'Pectin-dense peel residue locked against rapid fermentation using non-fermentable MolaSafe™.',
  },
  {
    id: 'pineapple-peels',
    label: 'Pineapple peels',
    category: 'Cannery & Juice By-Product',
    blendYieldRatio: 0.46,
    landfillDiversionPct: 92,
    minInrPerKgBlend: 14,
    maxInrPerKgBlend: 19,
    formulationNote: 'Bromelain-bearing fibrous peel converted into digestible energy-rich cattle supplement.',
  },
  {
    id: 'banana-skins',
    label: 'Banana skins',
    category: 'Agro-Market & Chip Residue',
    blendYieldRatio: 0.44,
    landfillDiversionPct: 92,
    minInrPerKgBlend: 13,
    maxInrPerKgBlend: 18,
    formulationNote: 'Potassium-rich peel fraction stabilized into uniform pelleted or mash feed stock.',
  },
  {
    id: 'paddy-straw',
    label: 'Paddy straw',
    category: 'Crop Harvest Biomass',
    blendYieldRatio: 0.84,
    landfillDiversionPct: 97,
    minInrPerKgBlend: 11,
    maxInrPerKgBlend: 16,
    formulationNote: 'Prevents stubble burning by upgrading lignocellulosic straw with MolaSafe™ energy coating.',
  },
  {
    id: 'kappi-tapioca',
    label: 'Kappi (tapioca residue)',
    category: 'Starch & Sago Mill By-Product',
    blendYieldRatio: 0.72,
    landfillDiversionPct: 96,
    minInrPerKgBlend: 16,
    maxInrPerKgBlend: 23,
    formulationNote: 'Salem-belt starch residue blended into high-energy, dust-free compounded livestock feed.',
  },
  {
    id: 'spent-yeast',
    label: 'Spent yeast',
    category: 'Fermentation & Bio-Industry',
    blendYieldRatio: 0.64,
    landfillDiversionPct: 95,
    minInrPerKgBlend: 24,
    maxInrPerKgBlend: 34,
    formulationNote: 'Single-cell protein & B-vitamin source stabilized for high-performance aquaculture and cattle feed.',
  },
];

export interface CalculationResult {
  byProduct: ByProductConfig;
  inputKg: number;
  recoveredBlendKg: number;
  divertedWasteKg: number;
  divertedPct: number;
  estimatedValueMinInr: number;
  estimatedValueMaxInr: number;
  recoveryRatioPct: number;
}

export function calculateAgroWasteValue(
  byProductId: ByProductId,
  quantityKg: number
): CalculationResult | null {
  const config = ILLUSTRATIVE_DEFAULTS_REPLACE_WITH_LAB_DATA.find(
    (item) => item.id === byProductId
  );
  if (!config || !Number.isFinite(quantityKg) || quantityKg <= 0) {
    return null;
  }

  const recoveredBlendKg = Math.round(quantityKg * config.blendYieldRatio * 10) / 10;
  const divertedWasteKg =
    Math.round(quantityKg * (config.landfillDiversionPct / 100) * 10) / 10;
  const estimatedValueMinInr = Math.round(recoveredBlendKg * config.minInrPerKgBlend);
  const estimatedValueMaxInr = Math.round(recoveredBlendKg * config.maxInrPerKgBlend);
  const recoveryRatioPct = Math.min(100, Math.round(config.blendYieldRatio * 100));

  return {
    byProduct: config,
    inputKg: quantityKg,
    recoveredBlendKg,
    divertedWasteKg,
    divertedPct: config.landfillDiversionPct,
    estimatedValueMinInr,
    estimatedValueMaxInr,
    recoveryRatioPct,
  };
}

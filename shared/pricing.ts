export const DOOR_TYPES = {
  STEEL_ENTRY: "Steel Entry Door",
  FIBERGLASS_ENTRY: "Fiberglass Entry Door",
  WOOD_ENTRY: "Wood Entry Door",
  PATIO_DOOR: "Patio/Sliding Door",
  FRENCH_SINGLE: "French Door (Single)",
  FRENCH_DOUBLE: "French Door (Double)",
  STORM_DOOR: "Storm Door",
  CUSTOM_DOOR: "Custom Door",
} as const;

export const DOOR_SIZES = {
  STANDARD_SINGLE: "Standard Single (36\" x 80\")",
  STANDARD_DOUBLE: "Standard Double (72\" x 80\")",
  CUSTOM: "Custom Dimensions",
} as const;

export const ENERGY_RATINGS = {
  STANDARD: "Standard (R-value 2-4)",
  ENERGY_STAR: "Energy Star (R-value 5-7)",
  PREMIUM: "Premium (R-value 8+)",
} as const;

export const WINDOW_OPTIONS = {
  NO_WINDOWS: "No windows",
  HALF_GLASS: "Half glass",
  THREE_QUARTER_GLASS: "3/4 glass",
  FULL_GLASS: "Full glass lite",
  DECORATIVE_GLASS: "Decorative glass",
} as const;

export const LOCK_CONFIGS = {
  STANDARD_DEADBOLT: "Standard deadbolt (1 lock)",
  DEADBOLT_HANDLESET: "Deadbolt + handleset (2 locks)",
  SMART_LOCK: "Smart lock upgrade",
  MULTI_POINT: "Multi-point locking system",
} as const;

export const BASE_DOOR_PRICES: Record<string, { min: number; max: number }> = {
  [DOOR_TYPES.STEEL_ENTRY]: { min: 800, max: 1200 },
  [DOOR_TYPES.FIBERGLASS_ENTRY]: { min: 1200, max: 2000 },
  [DOOR_TYPES.WOOD_ENTRY]: { min: 2000, max: 4000 },
  [DOOR_TYPES.PATIO_DOOR]: { min: 1500, max: 3000 },
  [DOOR_TYPES.FRENCH_SINGLE]: { min: 2000, max: 3000 },
  [DOOR_TYPES.FRENCH_DOUBLE]: { min: 2500, max: 3500 },
  [DOOR_TYPES.STORM_DOOR]: { min: 400, max: 800 },
  [DOOR_TYPES.CUSTOM_DOOR]: { min: 3000, max: 6000 },
};

export const INSTALLATION_BASE = { min: 300, max: 600 };

export const ENERGY_MULTIPLIERS: Record<string, number> = {
  [ENERGY_RATINGS.STANDARD]: 1.0,
  [ENERGY_RATINGS.ENERGY_STAR]: 1.175,
  [ENERGY_RATINGS.PREMIUM]: 1.3,
};

export const WINDOW_COSTS: Record<string, { min: number; max: number }> = {
  [WINDOW_OPTIONS.NO_WINDOWS]: { min: 0, max: 0 },
  [WINDOW_OPTIONS.HALF_GLASS]: { min: 200, max: 300 },
  [WINDOW_OPTIONS.THREE_QUARTER_GLASS]: { min: 300, max: 400 },
  [WINDOW_OPTIONS.FULL_GLASS]: { min: 400, max: 500 },
  [WINDOW_OPTIONS.DECORATIVE_GLASS]: { min: 350, max: 500 },
};

export const LOCK_COSTS: Record<string, { min: number; max: number }> = {
  [LOCK_CONFIGS.STANDARD_DEADBOLT]: { min: 0, max: 0 },
  [LOCK_CONFIGS.DEADBOLT_HANDLESET]: { min: 100, max: 150 },
  [LOCK_CONFIGS.SMART_LOCK]: { min: 200, max: 400 },
  [LOCK_CONFIGS.MULTI_POINT]: { min: 150, max: 300 },
};

export const CUSTOM_SIZE_COST = { min: 300, max: 800 };

export const ZIP_LOCATION_MULTIPLIERS: Record<string, number> = {
  // Major urban areas (high demand) - 1.15x
  "100": 1.15, "101": 1.15, "102": 1.15, // NYC
  "900": 1.15, "901": 1.15, "902": 1.15, // LA
  "606": 1.15, "607": 1.15, "608": 1.15, // Chicago
  "770": 1.15, "771": 1.15, // Houston
  "850": 1.15, "851": 1.15, // Phoenix
  "191": 1.15, "192": 1.15, // Philadelphia
  "940": 1.15, "941": 1.15, // San Francisco
  "980": 1.15, "981": 1.15, // Seattle
  "021": 1.15, "022": 1.15, // Boston
  "752": 1.15, "753": 1.15, // Miami
  
  // Rural areas (travel surcharge) - 1.1x
  "590": 1.1, "591": 1.1, "592": 1.1, // Rural MT
  "821": 1.1, "822": 1.1, // Rural WY
  "573": 1.1, "574": 1.1, // Rural SD
  "883": 1.1, "884": 1.1, // Rural ND
  
  // Default suburban - 1.0x
  "default": 1.0,
};

export function getLocationMultiplier(zipCode: string): number {
  const prefix = zipCode.substring(0, 3);
  return ZIP_LOCATION_MULTIPLIERS[prefix] || ZIP_LOCATION_MULTIPLIERS["default"];
}

export interface QuoteBreakdown {
  doorMaterialCost: { min: number; max: number };
  installationCost: { min: number; max: number };
  hardwareCosts: { min: number; max: number };
  energyPremium: { min: number; max: number };
  locationSurcharge: { min: number; max: number };
  total: { min: number; max: number };
}

export function calculateQuote(
  doorType: string,
  doorSize: string,
  energyEfficiency: string,
  windows: string,
  locks: string,
  zipCode: string
): QuoteBreakdown {
  const basePrice = BASE_DOOR_PRICES[doorType] || BASE_DOOR_PRICES[DOOR_TYPES.STEEL_ENTRY];
  const energyMultiplier = ENERGY_MULTIPLIERS[energyEfficiency] || 1.0;
  const windowCost = WINDOW_COSTS[windows] || { min: 0, max: 0 };
  const lockCost = LOCK_COSTS[locks] || { min: 0, max: 0 };
  const customSizeCost = doorSize === DOOR_SIZES.CUSTOM ? CUSTOM_SIZE_COST : { min: 0, max: 0 };
  const locationMultiplier = getLocationMultiplier(zipCode);

  const doorMaterialMin = basePrice.min * energyMultiplier;
  const doorMaterialMax = basePrice.max * energyMultiplier;

  const energyPremiumMin = doorMaterialMin - basePrice.min;
  const energyPremiumMax = doorMaterialMax - basePrice.max;

  const hardwareCostsMin = windowCost.min + lockCost.min + customSizeCost.min;
  const hardwareCostsMax = windowCost.max + lockCost.max + customSizeCost.max;

  const subtotalMin = doorMaterialMin + INSTALLATION_BASE.min + hardwareCostsMin;
  const subtotalMax = doorMaterialMax + INSTALLATION_BASE.max + hardwareCostsMax;

  const locationSurchargeMin = subtotalMin * (locationMultiplier - 1);
  const locationSurchargeMax = subtotalMax * (locationMultiplier - 1);

  const totalMin = Math.round(subtotalMin * locationMultiplier);
  const totalMax = Math.round(subtotalMax * locationMultiplier);

  return {
    doorMaterialCost: {
      min: Math.round(doorMaterialMin),
      max: Math.round(doorMaterialMax),
    },
    installationCost: INSTALLATION_BASE,
    hardwareCosts: {
      min: Math.round(hardwareCostsMin),
      max: Math.round(hardwareCostsMax),
    },
    energyPremium: {
      min: Math.round(energyPremiumMin),
      max: Math.round(energyPremiumMax),
    },
    locationSurcharge: {
      min: Math.round(locationSurchargeMin),
      max: Math.round(locationSurchargeMax),
    },
    total: { min: totalMin, max: totalMax },
  };
}

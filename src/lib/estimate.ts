export type PackageTier = "vapor" | "encapsulation" | "full";

export type EstimateInput = {
  squareFeet: number;
  symptoms: string[];
  tier: PackageTier;
};

export type EstimateResult = {
  low: number;
  high: number;
  notes: string[];
};

const tierBase: Record<PackageTier, { perSqFtLow: number; perSqFtHigh: number; minLow: number; minHigh: number }> = {
  vapor: { perSqFtLow: 1.6, perSqFtHigh: 3.2, minLow: 2000, minHigh: 3200 },
  encapsulation: { perSqFtLow: 3.4, perSqFtHigh: 6.2, minLow: 4500, minHigh: 7200 },
  full: { perSqFtLow: 4.6, perSqFtHigh: 8.4, minLow: 6000, minHigh: 9800 },
};

export function estimateCrawlSpaceCost(input: EstimateInput): EstimateResult {
  const sqft = Math.min(6000, Math.max(400, Math.round(input.squareFeet)));
  const tier = tierBase[input.tier];
  let low = Math.max(tier.minLow, Math.round(sqft * tier.perSqFtLow));
  let high = Math.max(tier.minHigh, Math.round(sqft * tier.perSqFtHigh));
  const notes: string[] = [];

  if (input.symptoms.includes("Standing water")) {
    low += 1800;
    high += 5500;
    notes.push("Standing water usually needs drainage or a sump before a liner is installed.");
  }
  if (input.symptoms.includes("Visible mold") || input.symptoms.includes("Musty odor")) {
    low += 800;
    high += 3500;
    notes.push("Mold or musty odor often adds cleaning, drying, and insulation removal.");
  }
  if (input.symptoms.includes("Sagging floors")) {
    low += 1500;
    high += 8000;
    notes.push("Sagging floors can require joist, girder, or sill repair after moisture is controlled.");
  }
  if (input.symptoms.includes("Wet insulation")) {
    low += 600;
    high += 2200;
    notes.push("Wet or fallen insulation is typically removed rather than dried in place.");
  }
  if (input.symptoms.includes("High humidity") && input.tier === "vapor") {
    notes.push("High humidity after a vapor barrier often means the crawl space still needs sealing and a dehumidifier.");
  }

  low = Math.round(low / 100) * 100;
  high = Math.round(high / 100) * 100;
  if (high <= low) high = low + 1500;

  return { low, high, notes };
}

export function formatUsd(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

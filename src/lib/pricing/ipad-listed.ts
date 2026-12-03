/**
 * Current iPad stock list (Dec 2026). Anything not here stays in admin/data
 * but is hidden on the public iPad shop.
 */
export const LISTED_IPAD_PRICES: Record<string, Record<string, number>> = {
  "ipad-pro-11-m5": {
    "256gb": 164_000,
    "256gb-cell": 185_000,
    "512gb-cell": 227_000,
    "1tb-cell": 258_000,
  },
  "ipad-pro-13-m5": {
    "256gb": 182_000,
    "256gb-cell": 190_000,
    "512gb-cell": 225_000,
    "1tb-cell": 255_000,
  },
  "ipad-air-13-m4": {
    "128gb": 128_000,
    "128gb-cell": 135_000,
    "256gb": 143_000,
    "256gb-cell": 162_000,
  },
  "ipad-air-11-m4": {
    "128gb": 105_000,
    "128gb-cell": 120_000,
    "256gb": 125_000,
    "256gb-cell": 152_000,
  },
  "ipad-a16": {
    "128gb": 64_000,
    "128gb-cell": 80_000,
    "256gb": 83_000,
    "256gb-cell": 115_000,
  },
  "ipad-mini-a17-pro": {
    "128gb": 88_000,
    "128gb-cell": 105_000,
    "256gb": 105_000,
    "256gb-cell": 134_000,
  },
};

export function listedIpadPrice(modelId: string, variantKey: string): number | undefined {
  return LISTED_IPAD_PRICES[modelId]?.[variantKey];
}

export function isListedIpadModel(modelId: string): boolean {
  return Boolean(LISTED_IPAD_PRICES[modelId]);
}

export function listedIpadKeys(modelId: string): string[] {
  return Object.keys(LISTED_IPAD_PRICES[modelId] || {});
}

/** Hide unlisted iPads / configs after the admin overlay so old stock cannot reappear. */
export function enforceListedIpad<T extends {
  id: string;
  group: string;
  priceKes: number;
  inStock: boolean;
  showOnWebsite: boolean;
  variants: Array<{ key: string; priceKes: number; inStock: boolean; showOnWebsite?: boolean }>;
}>(p: T): T {
  const isIpad = p.group === "iPad" || p.id.startsWith("ipad-");
  if (!isIpad) return p;
  if (!isListedIpadModel(p.id)) {
    return { ...p, showOnWebsite: false, inStock: false };
  }
  const variants = p.variants.map((v) => {
    const kes = listedIpadPrice(p.id, v.key);
    if (kes == null) return { ...v, showOnWebsite: false, inStock: false };
    return {
      ...v,
      priceKes: kes,
      showOnWebsite: true,
      inStock: v.inStock !== false,
    };
  });
  const shown = variants.filter((v) => v.showOnWebsite !== false);
  const priceKes = shown.length ? Math.min(...shown.map((v) => v.priceKes)) : p.priceKes;
  return {
    ...p,
    variants,
    priceKes,
    showOnWebsite: shown.length > 0,
    inStock: shown.some((v) => v.inStock),
  };
}

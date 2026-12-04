/**
 * Merge an admin overlay onto a priced product.
 * Admin is the source of truth: an option saved in admin with a `label` that the code does not know
 * (a new memory/storage config, say) is added to the product as its own option.
 * New, Ex-UK and Slightly used stay separate: an Ex-UK-only listing does not keep leftover sheet New prices.
 * Slightly used has no sheet price; it exists only once admin adds it.
 */

type OverlayVariant = {
  /** Set on options created in admin; the code has no row for them. */
  label?: string;
  priceKes?: number;
  exUkKes?: number;
  inStock?: boolean;
  exUkInStock?: boolean;
  showOnWebsite?: boolean;
  exUkShowOnWebsite?: boolean;
  usedKes?: number;
  usedShowOnWebsite?: boolean;
};

type OverlayEntry = {
  priceKes?: number;
  exUkKes?: number;
  inStock?: boolean;
  exUkInStock?: boolean;
  showOnWebsite?: boolean;
  showNewOnWebsite?: boolean;
  exUkShowOnWebsite?: boolean;
  storages?: Record<string, OverlayVariant>;
  coloursInStock?: string[];
  exUkColoursInStock?: string[];
  usedShowOnWebsite?: boolean;
  usedColoursInStock?: string[];
  updatedAt: string;
};

type OverlayProduct = {
  priceKes: number;
  exUkKes?: number;
  inStock: boolean;
  exUkInStock?: boolean;
  showOnWebsite: boolean;
  showNewOnWebsite?: boolean;
  exUkShowOnWebsite?: boolean;
  variants: Array<{
    key: string;
    label?: string;
    /** True when the option was created in admin rather than in code. */
    custom?: boolean;
    priceKes: number;
    exUkKes?: number;
    inStock: boolean;
    exUkInStock?: boolean;
    showOnWebsite?: boolean;
    exUkShowOnWebsite?: boolean;
    usedKes?: number;
    usedShowOnWebsite?: boolean;
  }>;
  coloursInStock?: string[];
  exUkColoursInStock?: string[];
  usedShowOnWebsite?: boolean;
  usedColoursInStock?: string[];
  sample: boolean;
  updatedAt?: string;
};

export function applyOverlay<T extends OverlayProduct>(p: T, entry?: OverlayEntry | null): T {
  if (!entry) return p;
  const managedStorages = Boolean(entry.storages && Object.keys(entry.storages).length);
  const newListed = entry.showNewOnWebsite !== false;
  const exListed = entry.exUkShowOnWebsite !== false;
  const usedListed = entry.usedShowOnWebsite === true;
  const variants = p.variants.map((v) => {
    const o = entry.storages?.[v.key];
    if (!o) {
      if (managedStorages) {
        return { ...v, showOnWebsite: false, exUkShowOnWebsite: false, inStock: false, exUkInStock: false, usedShowOnWebsite: false };
      }
      return {
        ...v,
        showOnWebsite: newListed && (typeof entry.showOnWebsite === "boolean" ? entry.showOnWebsite : v.showOnWebsite !== false),
        exUkShowOnWebsite: exListed && v.exUkShowOnWebsite !== false,
      };
    }
    return {
      ...v,
      priceKes: typeof o.priceKes === "number" ? o.priceKes : v.priceKes,
      exUkKes: typeof o.exUkKes === "number" ? o.exUkKes : v.exUkKes,
      inStock: typeof o.inStock === "boolean" ? o.inStock : v.inStock,
      exUkInStock: typeof o.exUkInStock === "boolean" ? o.exUkInStock : v.exUkInStock,
      showOnWebsite: newListed && (typeof o.showOnWebsite === "boolean" ? o.showOnWebsite : entry.showOnWebsite !== false),
      exUkShowOnWebsite:
        exListed && (typeof o.exUkShowOnWebsite === "boolean" ? o.exUkShowOnWebsite : entry.exUkShowOnWebsite !== false),
      ...(typeof o.usedKes === "number" ? { usedKes: o.usedKes } : {}),
      usedShowOnWebsite: usedListed && o.usedShowOnWebsite === true && typeof o.usedKes === "number" && o.usedKes > 0,
    };
  });
  const known = new Set(p.variants.map((v) => v.key));
  for (const [key, o] of Object.entries(entry.storages ?? {})) {
    if (known.has(key) || !o?.label?.trim()) continue;
    const priceKes = typeof o.priceKes === "number" ? o.priceKes : 0;
    const exUkKes = typeof o.exUkKes === "number" ? o.exUkKes : undefined;
    variants.push({
      key,
      label: o.label.trim(),
      custom: true,
      priceKes,
      exUkKes,
      inStock: o.inStock !== false,
      exUkInStock: typeof o.exUkInStock === "boolean" ? o.exUkInStock : undefined,
      showOnWebsite: newListed && o.showOnWebsite !== false && priceKes > 0,
      exUkShowOnWebsite: exListed && o.exUkShowOnWebsite === true && Boolean(exUkKes && exUkKes > 0),
      ...(typeof o.usedKes === "number" ? { usedKes: o.usedKes } : {}),
      usedShowOnWebsite: usedListed && o.usedShowOnWebsite === true && typeof o.usedKes === "number" && o.usedKes > 0,
    } as T["variants"][number]);
  }
  const listedNew = variants.filter((v) => v.showOnWebsite !== false);
  const inStockNew = listedNew.filter((v) => v.inStock);
  const newPool = inStockNew.length ? inStockNew : listedNew;
  const priceKes = newPool.length
    ? Math.min(...newPool.map((v) => v.priceKes))
    : typeof entry.priceKes === "number"
      ? entry.priceKes
      : 0;
  const listedEx = variants.filter(
    (v) => v.exUkShowOnWebsite !== false && typeof v.exUkKes === "number" && v.exUkKes > 0,
  );
  const exUkPrices = listedEx.map((v) => v.exUkKes).filter((n): n is number => typeof n === "number" && n > 0);
  const listedUsed = variants.filter((v) => v.usedShowOnWebsite === true);
  const showOnWebsite =
    typeof entry.showOnWebsite === "boolean"
      ? entry.showOnWebsite
      : listedNew.length > 0 || listedEx.length > 0 || listedUsed.length > 0;
  return {
    ...p,
    variants,
    priceKes,
    exUkKes: typeof entry.exUkKes === "number" ? entry.exUkKes : exUkPrices.length ? Math.min(...exUkPrices) : p.exUkKes,
    inStock: typeof entry.inStock === "boolean" ? entry.inStock : p.inStock,
    exUkInStock: typeof entry.exUkInStock === "boolean" ? entry.exUkInStock : p.exUkInStock,
    showOnWebsite,
    showNewOnWebsite: typeof entry.showNewOnWebsite === "boolean" ? entry.showNewOnWebsite : p.showNewOnWebsite,
    exUkShowOnWebsite: typeof entry.exUkShowOnWebsite === "boolean" ? entry.exUkShowOnWebsite : p.exUkShowOnWebsite,
    coloursInStock: entry.coloursInStock ?? p.coloursInStock,
    exUkColoursInStock: entry.exUkColoursInStock ?? p.exUkColoursInStock,
    usedShowOnWebsite: listedUsed.length > 0,
    usedColoursInStock: entry.usedColoursInStock ?? p.usedColoursInStock,
    sample: false,
    updatedAt: entry.updatedAt,
  };
}

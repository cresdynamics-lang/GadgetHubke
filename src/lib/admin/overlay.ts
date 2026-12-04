import { kvGetJson, kvSetJson } from "./kv";

const KEY = "gh:catalog-overlay:v1";

export type CatalogOverlayVariant = {
  /** Name of an option created in admin (the code has no row for it), e.g. "24 GB · 2TB". */
  label?: string;
  priceKes?: number;
  exUkKes?: number;
  inStock?: boolean;
  exUkInStock?: boolean;
  showOnWebsite?: boolean;
  exUkShowOnWebsite?: boolean;
  /** Slightly used price for this option. */
  usedKes?: number;
  usedShowOnWebsite?: boolean;
};

export type CatalogOverlayEntry = {
  priceKes?: number;
  exUkKes?: number;
  inStock?: boolean;
  exUkInStock?: boolean;
  showOnWebsite?: boolean;
  showNewOnWebsite?: boolean;
  exUkShowOnWebsite?: boolean;
  /** Per storage / configuration prices, keyed like the price sheets (e.g. "256", "256gb-cell"). */
  storages?: Record<string, CatalogOverlayVariant>;
  coloursInStock?: string[];
  exUkColoursInStock?: string[];
  /** Slightly used: listed on the website, and the colours in stock. */
  usedShowOnWebsite?: boolean;
  usedColoursInStock?: string[];
  confirmed?: boolean;
  confirmedAt?: string;
  updatedAt: string;
};

export type CatalogOverlayMap = Record<string, CatalogOverlayEntry>;

export type OverlayVariantPatch = {
  /** Create or rename an admin option. */
  label?: string | null;
  /** Delete an admin-created option. */
  remove?: boolean;
  priceKes?: number | null;
  exUkKes?: number | null;
  inStock?: boolean | null;
  /** New price listed on the website. */
  showOnWebsite?: boolean | null;
  /** Ex-UK price listed on the website. */
  exUkShowOnWebsite?: boolean | null;
  /** Slightly used price, and whether it is listed on the website. */
  usedKes?: number | null;
  usedShowOnWebsite?: boolean | null;
};

export async function getOverlayMap(): Promise<CatalogOverlayMap> {
  return kvGetJson<CatalogOverlayMap>(KEY, {});
}

export async function saveOverlayMap(map: CatalogOverlayMap) {
  await kvSetJson(KEY, map);
}

function money(n: unknown): number | undefined {
  return typeof n === "number" && Number.isFinite(n) && n >= 0 ? Math.round(n) : undefined;
}

function applyVariantPatch<T extends CatalogOverlayVariant>(prev: T, patch: OverlayVariantPatch): T {
  const next = { ...prev };
  if (patch.label === null) delete next.label;
  else if (typeof patch.label === "string" && patch.label.trim()) next.label = patch.label.trim().slice(0, 60);
  if (patch.priceKes === null) delete next.priceKes;
  else if (money(patch.priceKes) != null) next.priceKes = money(patch.priceKes);
  if (patch.exUkKes === null) delete next.exUkKes;
  else if (money(patch.exUkKes) != null) next.exUkKes = money(patch.exUkKes);
  if (patch.inStock === null) delete next.inStock;
  else if (typeof patch.inStock === "boolean") next.inStock = patch.inStock;
  if (patch.showOnWebsite === null) delete next.showOnWebsite;
  else if (typeof patch.showOnWebsite === "boolean") next.showOnWebsite = patch.showOnWebsite;
  if (patch.exUkShowOnWebsite === null) delete next.exUkShowOnWebsite;
  else if (typeof patch.exUkShowOnWebsite === "boolean") next.exUkShowOnWebsite = patch.exUkShowOnWebsite;
  if (patch.usedKes === null) delete next.usedKes;
  else if (money(patch.usedKes) != null) next.usedKes = money(patch.usedKes);
  if (patch.usedShowOnWebsite === null) delete next.usedShowOnWebsite;
  else if (typeof patch.usedShowOnWebsite === "boolean") next.usedShowOnWebsite = patch.usedShowOnWebsite;
  return next;
}

export async function upsertOverlay(
  id: string,
  patch: {
    priceKes?: number | null;
    exUkKes?: number | null;
    inStock?: boolean | null;
    showOnWebsite?: boolean | null;
    /** Whole product: New listed / Ex-UK listed (single-price products and the product-wide switch). */
    showNewOnWebsite?: boolean | null;
    exUkShowOnWebsite?: boolean | null;
    storages?: Record<string, OverlayVariantPatch>;
    coloursInStock?: string[] | null;
    usedShowOnWebsite?: boolean | null;
    usedColoursInStock?: string[] | null;
  },
) {
  const map = await getOverlayMap();
  const now = new Date().toISOString();
  const prev = map[id] || { updatedAt: now };
  // Per-option fields only: the product row never carries its own Slightly used price.
  const { usedKes: _usedKes, ...productPatch } = patch as OverlayVariantPatch & typeof patch;
  const next = applyVariantPatch<CatalogOverlayEntry>({ ...prev, updatedAt: now }, productPatch);
  if (patch.showNewOnWebsite === null) delete next.showNewOnWebsite;
  else if (typeof patch.showNewOnWebsite === "boolean") next.showNewOnWebsite = patch.showNewOnWebsite;

  if (patch.storages) {
    const storages = { ...(next.storages || {}) };
    for (const [key, vp] of Object.entries(patch.storages)) {
      if (vp?.remove) {
        delete storages[key];
        continue;
      }
      const v = applyVariantPatch(storages[key] || {}, vp || {});
      if (
        v.priceKes == null &&
        v.exUkKes == null &&
        v.inStock == null &&
        v.showOnWebsite == null &&
        v.exUkShowOnWebsite == null &&
        v.usedKes == null &&
        v.usedShowOnWebsite == null &&
        v.label == null
      )
        delete storages[key];
      else storages[key] = v;
    }
    next.storages = storages;
    // Card "from" price follows the cheapest in-stock configuration.
    const priced = Object.values(storages).filter((v) => v.priceKes != null);
    const pool = priced.filter((v) => v.inStock !== false);
    const from = (pool.length ? pool : priced).map((v) => v.priceKes!);
    if (from.length) next.priceKes = Math.min(...from);
  }

  if (patch.coloursInStock === null) delete next.coloursInStock;
  else if (Array.isArray(patch.coloursInStock)) {
    next.coloursInStock = patch.coloursInStock.map((c) => String(c).trim()).filter(Boolean);
  }
  if (patch.usedColoursInStock === null) delete next.usedColoursInStock;
  else if (Array.isArray(patch.usedColoursInStock)) {
    next.usedColoursInStock = patch.usedColoursInStock.map((c) => String(c).trim()).filter(Boolean);
  }

  const empty =
    next.priceKes == null &&
    next.exUkKes == null &&
    next.inStock == null &&
    next.showOnWebsite == null &&
    next.showNewOnWebsite == null &&
    next.exUkShowOnWebsite == null &&
    next.usedShowOnWebsite == null &&
    !Object.keys(next.storages || {}).length &&
    !(next.coloursInStock && next.coloursInStock.length);
  if (empty) delete map[id];
  else map[id] = next;
  await saveOverlayMap(map);
  return map[id] || null;
}

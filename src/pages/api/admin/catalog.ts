import type { APIRoute } from "astro";
import {
  adminPersistenceMode,
  listCatalogMerged,
  requireAdmin,
  upsertOverlay,
} from "../../../lib/admin";
import type { OverlayVariantPatch } from "../../../lib/admin/overlay";
import { clearLiveCache, livePricedProduct } from "../../../lib/pricing/live";

export const prerender = false;

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

export const GET: APIRoute = async ({ cookies }) => {
  const denied = await requireAdmin(cookies);
  if (denied) return denied;
  const items = await listCatalogMerged();
  return json({ items, persistence: adminPersistenceMode() });
};

export const PUT: APIRoute = async ({ request, cookies }) => {
  const denied = await requireAdmin(cookies);
  if (denied) return denied;
  let body: {
    id?: string;
    priceKes?: number | null;
    exUkKes?: number | null;
    inStock?: boolean | null;
    showOnWebsite?: boolean | null;
    showNewOnWebsite?: boolean | null;
    exUkShowOnWebsite?: boolean | null;
    storages?: Record<string, OverlayVariantPatch>;
    coloursInStock?: string[] | null;
    usedShowOnWebsite?: boolean | null;
    usedColoursInStock?: string[] | null;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return json({ error: "Invalid JSON." }, 400);
  }
  const id = String(body.id || "").trim();
  if (!id) return json({ error: "id is required." }, 400);
  const current = await livePricedProduct(id);
  if (!current) return json({ error: `Unknown product: ${id}` }, 404);
  if (body.storages) {
    // Options the code defines can be edited; new ones need a name and a simple key ("24gb-2tb").
    const known = new Map(current.variants.map((v) => [v.key, v]));
    const bad = Object.entries(body.storages)
      .filter(([k, patch]) => {
        if (!/^[a-z0-9][a-z0-9-]{0,39}$/.test(k)) return true;
        const existing = known.get(k);
        if (patch?.remove) return !existing?.custom;
        return !existing && !(typeof patch?.label === "string" && patch.label.trim());
      })
      .map(([k]) => k);
    if (bad.length) return json({ error: `Unknown option(s) for ${id}: ${bad.join(", ")}` }, 400);
  }
  try {
    const entry = await upsertOverlay(id, {
      priceKes: body.priceKes,
      exUkKes: body.exUkKes,
      inStock: body.inStock,
      showOnWebsite: body.showOnWebsite,
      showNewOnWebsite: body.showNewOnWebsite,
      exUkShowOnWebsite: body.exUkShowOnWebsite,
      storages: body.storages,
      coloursInStock: body.coloursInStock,
      usedShowOnWebsite: body.usedShowOnWebsite,
      usedColoursInStock: body.usedColoursInStock,
    });
    clearLiveCache();
    const item = await livePricedProduct(id);
    return json({ ok: true, entry, item, persistence: adminPersistenceMode() });
  } catch (e) {
    return json({ error: e instanceof Error ? e.message : "Save failed." }, 503);
  }
};

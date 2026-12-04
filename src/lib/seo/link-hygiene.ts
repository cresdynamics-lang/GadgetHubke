/**
 * Internal links straight to the page Google indexes, never through a redirect:
 *  - old /shop/… addresses point at their canonical product or category page;
 *  - products switched off in admin (Prices & stock) and unpublished articles point at their
 *    category page, which is where those addresses redirect to anyway.
 * Worked out from the live catalogue, so it follows admin changes without a deploy.
 */
import { livePricedCatalog } from "../pricing/live";
import { isListedForSale } from "../listing-offers.ts";
import { listJournalPosts, listPublishedJournalPosts } from "../journal";

/** Old addresses → the page Google should index. */
export const LEGACY_LINKS: Record<string, string> = {
  "/shop/iphone": "/iphone",
  "/shop/iphone/iphone-duo": "/iphone/iphone-duo",
  "/shop/iphone/iphone-pro": "/iphone/iphone-18-pro",
  "/shop/iphone/iphone-pro-max": "/iphone/iphone-18-pro-max",
  "/shop/iphone/iphone-16": "/iphone/iphone-16",
  "/shop/iphone/iphone-17": "/iphone/iphone-17",
  "/shop/iphone/iphone-air": "/iphone/iphone-air",
  "/shop/iphone/iphone-17e": "/iphone/iphone-17e",
  "/shop/ipad": "/ipad",
  "/shop/ipad/ipad-pro": "/ipad/ipad-pro-11-m5",
  "/shop/ipad/ipad-air": "/ipad/ipad-air-11-m4",
  "/shop/ipad/ipad-mini": "/ipad/ipad-mini-a17-pro",
  "/shop/ipad/ipad": "/ipad/ipad-a16",
  "/shop/mac": "/mac",
  "/shop/mac/macbook-pro": "/mac/macbook-pro-14-m5",
  "/shop/mac/macbook-air": "/mac/macbook-air-13-m5",
  "/shop/accessories": "/accessories",
  "/shop/accessories/cases": "/accessories",
  "/shop/accessories/power": "/accessories",
  "/accessories/cases": "/accessories",
  "/accessories/power": "/accessories",
  "/shop/accessories/magic-keyboard": "/accessories/magic-keyboard",
  "/shop/accessories/apple-pen": "/accessories/apple-pencil",
  "/shop/watch": "/watch/shop",
  "/shop/airpods": "/airpods/shop",
  "/shop/tv-home": "/tv-home/shop",
};

/** Old hub pages that competed with the main category pages: permanent redirects. */
export const LEGACY_REDIRECTS: Record<string, string> = {
  "/shop/iphone": "/iphone",
  "/shop/mac": "/mac",
  "/shop/ipad": "/ipad",
};

const HUB: Record<string, string> = {
  "Shop iPhone": "/iphone",
  "iPhone catalog": "/iphone",
  Mac: "/mac",
  iPad: "/ipad",
  Watch: "/watch",
  AirPods: "/airpods",
  "TV & Home": "/shop",
  Accessories: "/accessories",
};

let cache: { at: number; map: Map<string, string>; prefixes: [string, string][] } | null = null;

/** Exact paths (and path prefixes for storage pages) that would redirect, with where to link instead. */
async function deadLinks() {
  if (cache && Date.now() - cache.at < 60_000) return cache;
  const map = new Map<string, string>(Object.entries(LEGACY_LINKS));
  const prefixes: [string, string][] = [];
  try {
    const catalog = await livePricedCatalog();
    for (const p of catalog) {
      if (isListedForSale(p)) continue;
      const hub = HUB[p.group] ?? "/shop";
      const paths = new Set([p.href, LEGACY_LINKS[p.href] ?? p.href]);
      if (p.group === "Shop iPhone") paths.add(`/iphone/${p.id}`);
      for (const path of paths) {
        if (!path || path === hub) continue;
        map.set(path, hub);
        if (path.startsWith("/iphone/")) prefixes.push([`${path}/`, hub]);
      }
    }
    // TV & Home redirects to /shop while nothing in it is listed.
    if (!catalog.some((p) => p.group === "TV & Home" && isListedForSale(p))) {
      map.set("/tv-home", "/shop");
      map.set("/tv-home/shop", "/shop");
    }
    const published = new Set((await listPublishedJournalPosts()).map((post) => post.slug));
    for (const post of await listJournalPosts()) {
      if (!published.has(post.slug)) map.set(`/journal/${post.slug}`, "/journal");
    }
  } catch {
    /* legacy links still apply */
  }
  // A legacy link whose target is itself switched off goes to the final page.
  for (const [from, to] of map) if (map.has(to) && map.get(to) !== to) map.set(from, map.get(to)!);
  cache = { at: Date.now(), map, prefixes };
  return cache;
}

export function clearLinkHygieneCache() {
  cache = null;
}

/** Filter parameters robots.txt blocks: links that only add these are for shoppers, not crawlers. */
const FILTER_PARAMS = new Set(["family", "need", "sort", "chip", "size", "band", "ids", "group", "device", "tab", "channel", "looking"]);

function filterOnly(query: string): boolean {
  const keys = [...new URLSearchParams(query.replace(/&amp;/g, "&")).keys()];
  return keys.length > 0 && keys.every((k) => FILTER_PARAMS.has(k));
}

/** Rewrite internal href="…" values in a rendered page. Query strings on rewritten links are dropped. */
export async function rewriteInternalLinks(html: string): Promise<string> {
  const { map, prefixes } = await deadLinks();
  // Filter links stay usable but are marked nofollow, so search engines stick to clean pages.
  html = html.replace(/<a\b[^>]*\shref="\/[^"#?]*\?([^"#]*)[^"]*"[^>]*>/g, (tag, query: string) =>
    /\srel=/.test(tag) || !filterOnly(query) ? tag : tag.replace(/^<a\b/, '<a rel="nofollow"'),
  );
  return html.replace(/(<a\b[^>]*?\shref=")(\/[^"#?]*)([?#][^"]*)?"/g, (whole, start: string, path: string) => {
    const clean = path.length > 1 ? path.replace(/\/+$/, "") : path;
    let to = map.get(clean);
    if (!to) to = prefixes.find(([pre]) => clean.startsWith(pre))?.[1];
    if (!to) return whole;
    return `${start}${to}"`;
  });
}

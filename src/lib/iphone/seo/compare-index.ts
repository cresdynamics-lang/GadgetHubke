/**
 * iPhone comparison pages Google should index. The rest stay live for shoppers
 * (noindex, follow) and out of the sitemap, so search strength goes to model pages.
 * Add a pair here when Search Console shows real demand for it.
 */
export const INDEXED_COMPARES = new Set([
  "iphone-18-pro-vs-iphone-18-pro-max",
  "iphone-17-pro-max-vs-iphone-18-pro-max",
]);

/** True when this compare slug (either order) is one to index. */
export function isIndexedCompare(slug: string): boolean {
  const [a, b] = slug.split("-vs-");
  return INDEXED_COMPARES.has(slug) || (Boolean(a && b) && INDEXED_COMPARES.has(`${b}-vs-${a}`));
}

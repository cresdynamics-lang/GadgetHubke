/**
 * Titles and descriptions as Google shows them: about 60 and 155 characters.
 * Longer titles get cut or rewritten by Google, which costs clicks, so journal titles are
 * shortened to their main keyword. Articles that already get search impressions
 * (Search Console, Nov 2026) have hand-written titles with a reason to click.
 */

const TITLE_MAX = 62;
const DESCRIPTION_MAX = 158;

/** Hand-written titles. `{from}` becomes the first "from KES …" price in the long title or description. */
const TITLES: Record<string, string> = {
  "cheapest-iphone-in-kenya": "Cheapest iPhone in Kenya 2026: from {from}",
  "latest-iphone-in-kenya": "Latest iPhone in Kenya 2026: Prices in Nairobi",
  "best-iphone-to-buy-in-kenya": "Best iPhone to Buy in Kenya 2026, by Budget",
  "ipad-price-in-kenya": "iPad Price in Kenya 2026: Every Model, from {from}",
  "apple-watch-price-in-kenya": "Apple Watch Price in Kenya 2026: from {from}",
  "airpods-price-in-kenya": "AirPods Price in Kenya 2026: Original, from {from}",
  "macbook-price-in-kenya": "MacBook Price in Kenya 2026: Air & Pro Prices",
  "iphone-18-pro-price-in-kenya": "iPhone 18 Pro & Pro Max Price in Kenya 2026",
  "iphone-17-pro-and-pro-max-price-in-kenya": "iPhone 17 Pro & Pro Max Price in Kenya 2026",
  "iphone-17-price-in-kenya": "iPhone 17 Price in Kenya 2026: New & Ex-UK",
  "iphone-16-price-in-kenya": "iPhone 16 Price in Kenya 2026: New & Ex-UK",
  "create-apple-id-apple-account-kenya": "How to Create an Apple ID in Kenya (2026)",
  "apple-store-kenya-where-to-buy-apple-products": "Apple Store Kenya: Where to Buy Genuine Apple",
  "best-place-to-buy-iphone-in-nairobi": "Best Place to Buy an iPhone in Nairobi (2026)",
  "best-ipad-for-students-in-kenya": "Best iPad for Students in Kenya 2026",
  "setting-up-your-new-ipad": "How to Set Up a New iPad: Step-by-Step Guide",
  "what-you-need-to-set-up-a-new-macbook": "What You Need to Set Up a New MacBook",
  "what-you-need-to-set-up-a-new-ipad": "What You Need to Set Up a New iPad",
  "iphone-13-and-13-pro-max-price-in-kenya": "iPhone 13 & 13 Pro Max Price in Kenya 2026",
  "iphone-14-and-14-pro-max-price-in-kenya": "iPhone 14 & 14 Pro Max Price in Kenya 2026",
  "iphone-15-pro-max-price-in-kenya": "iPhone 15 Pro Max Price in Kenya 2026",
  "iphone-16-pro-max-price-in-kenya": "iPhone 16 Pro Max Price in Kenya 2026",
  "ex-uk-iphone-prices-in-kenya": "Ex-UK iPhone Prices in Kenya 2026",
  "android-phone-ready-for-trade-in": "Trade In Your Android or Samsung for an iPhone",
  "switch-from-samsung-to-iphone-kenya": "Switching from Samsung to iPhone in Kenya",
};

function fromPrice(...texts: string[]): string {
  for (const t of texts) {
    const m = /from (KES \d[\d,]*\d)/i.exec(t);
    if (m) return m[1];
  }
  return "";
}

/** Main keyword first; add the next "|" part and the shop name only while it still fits. */
export function searchTitle(slug: string, longTitle: string, description = ""): string {
  const own = TITLES[slug];
  if (own) {
    const price = fromPrice(longTitle, description);
    const title = own.includes("{from}") ? (price ? own.replace("{from}", price) : own.replace(/[:,]? from \{from\}/, "")) : own;
    return title.length + " | Gadget Hub".length <= TITLE_MAX ? `${title} | Gadget Hub` : title;
  }
  if (longTitle.length <= TITLE_MAX) return longTitle;
  const parts = longTitle.split(/\s+\|\s+/).filter((p) => !/^gadget ?hub/i.test(p));
  let title = parts[0] ?? longTitle;
  if (parts[1] && `${title} | ${parts[1]}`.length <= TITLE_MAX) title = `${title} | ${parts[1]}`;
  if (`${title} | Gadget Hub`.length <= TITLE_MAX) title = `${title} | Gadget Hub`;
  return title.length <= TITLE_MAX ? title : `${title.slice(0, TITLE_MAX - 1).replace(/\s+\S*$/, "")}…`;
}

/** Whole sentences up to the limit Google shows. */
export function searchDescription(text: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= DESCRIPTION_MAX) return clean;
  const sentences = clean.split(/(?<=[.!?])\s+/);
  let out = "";
  for (const s of sentences) {
    if (`${out} ${s}`.trim().length > DESCRIPTION_MAX) break;
    out = `${out} ${s}`.trim();
  }
  if (out.length >= 80) return out;
  return `${clean.slice(0, DESCRIPTION_MAX - 1).replace(/\s+\S*$/, "")}…`;
}

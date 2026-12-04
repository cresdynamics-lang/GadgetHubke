# SEO fix brief: done and to do (4 December 2026)

Goal: rank for "iPhone 18 Pro Max price in Kenya", 18 Pro, 17 Pro Max, 16 Pro Max, Duo, and the
brand spellings Gadgethub, Gadget Hub, GadgetHubKE, Gadget Hub KE.

## 1. Brand and business entity

- [x] Store schema name is "Gadget Hub Kenya". It lists Gadgethub, Gadget Hub, GadgetHubKE and Gadget Hub KE (plus other spellings) as alternate names.
- [x] Address is Norwich Union House, Suite 15, 4th Floor, Mama Ngina Street. The schema also has the logo, phone, a map pin, a Google Maps link, and sameAs links to Instagram, Facebook, TikTok and Google Maps.
- [x] The WebSite schema uses the brand name.
- [x] The footer names the brand, the company and the other spellings ("Also searched as …").
- [x] Homepage title is "Gadget Hub Kenya | iPhone, MacBook, iPad Prices in Nairobi".
- [x] Apple Authorised Reseller wording is kept (confirmed by the owner, 25 Oct 2026).
- [x] Stock wording is now "New (sealed) and Ex-UK" on product specs and overviews.
- [x] Opening hours are the site hours: Mon–Sat 8am–8pm, Sun 10am–8pm.
- [ ] **Owner:** set the same hours on Google Business Profile and Instagram.
- [ ] **Owner:** check the map pin. It is approximate (Mama Ngina St, -1.2849, 36.824). Send the exact pin from Google Business Profile and we will update `src/lib/site.ts`.
- [ ] **Owner:** make the name, address and phone on Google Business Profile, Facebook, Instagram and TikTok match the site word for word.

## 2. Titles, descriptions and headings

- [x] iPhone model page titles quote the live price, for example "iPhone 18 Pro Max Price in Kenya | From KES 195,000 | Gadget Hub". Brand words are dropped first to stay within 60 characters.
- [x] Storage page titles: "iPhone 18 Pro Max 512GB Price in Kenya (KES 228,000)". The price is the one shown on the page.
- [x] Mac, iPad and accessory titles use the same "Price in Kenya | From KES X" format.
- [x] The H1 is now "iPhone 18 Pro Max Price in Kenya". The old heading ("Apple iPhone 18 Pro Max, New") sits under it as a subtitle.
- [x] Prices are comma-formatted (KES 195,000).
- [x] "Noise Cancellation KES" snippet bug: the header, menus and footer are marked `data-nosnippet`, so Google no longer quotes menu text in results.
- [x] Alt text: every image already has an alt attribute.

## 3. Product schema

- [x] Offers carry delivery time (handling 0–1 day, transit 0–3 days), the return policy (7 days), priceValidUntil and availability.
- [x] The shipping page now says most towns get their order within 3 days. **Owner:** confirm 3 days is right, or tell us the real figure.
- [x] ProductGroup has an AggregateOffer with lowPrice and highPrice from live admin prices.
- [x] Each iPhone page has a WebPage dateModified and a visible "Prices updated: [date]" line, taken from the last admin price save.
- [x] Reviews: only real, approved customer reviews are sent to Google. No fake ratings.

## 4. Internal links

- [x] /iphone has the H1 "iPhone Price in Kenya", intro copy, and an "iPhone prices in Kenya by model" list with exact-anchor links and live from-prices.
- [x] The header iPhone menu and mobile menu link to /iphone and /iphone-prices-kenya. The footer links "iPhone prices in Kenya" and "iPhone price list (all models)".
- [x] The homepage price links include the price list and now the iPhone Duo.
- [x] /iphone-prices-kenya stays as its own page (a storage-by-storage table with Lipa amounts and a self canonical). Its title was shortened.
- [x] Updated date and model links added to the best iPhone, cheapest iPhone, Apple ID and best iPad for students guides. The cheapest iPhone guide also gained a FAQ. The Black Friday page already had model links, a FAQ and a checked-on date.

## 5. Crawl hygiene

- [x] /shop/iphone, /shop/mac and /shop/ipad 301 to /iphone, /mac and /ipad. Links to old /shop/ pages, switched-off products and unpublished articles are rewritten to the live page, so they never pass through a redirect. Old /shop/ addresses are out of the sitemap.
- [x] Menu links with filter parameters were replaced with clean pages. Remaining filter links (search panel, category cards) are marked nofollow, and robots.txt already blocks those parameters.
- [x] Compare pages: only "18 Pro vs 18 Pro Max" and "17 Pro Max vs 18 Pro Max" are indexed and in the sitemap. The rest are noindex, follow. To index another pair, add it to `src/lib/iphone/seo/compare-index.ts`.
- [x] app.gadgethubke.com now sends `X-Robots-Tag: noindex, nofollow` (server nginx, backup kept). Its robots.txt allows crawling so Google can see the noindex and drop it. The main site does not link to it.
- [ ] **Decide later:** fold the iPhone 11 and 12 pages into the price list if Search Console shows they get no clicks.

## 6. Content

- [x] 18 Pro Max page: new "iPhone 18 Pro Max Lipa Mdogo Mdogo" section (deposit and monthly amounts from live prices), "Buy the iPhone 18 Pro Max with M-Pesa in Nairobi" section, and an eSIM vs physical SIM FAQ.
- [x] 16 Pro and 16 Pro Max pages: new "Ex-UK iPhone 16 Pro Max price in Nairobi" section.
- [x] No doorway pages and no standard "iPhone 18" page.

## 7. Performance

- [x] Homepage layout shift (CLS) on mobile went from 0.19 to 0.01. The hero tiles now animate in with transforms only, and the hero text shows at once instead of after one second.
- [x] Caching is already right: hashed files are cached for 1 year, images for 30 days. What PageSpeed flags is third-party script (Google Tag Manager).
- [ ] Next pass: unused JavaScript, image sizes and contrast from the PageSpeed report.

## 8. After deploy (owner)

- [ ] Run the Rich Results Test on /iphone/iphone-18-pro-max, /iphone/iphone-18-pro, /iphone/iphone-duo, /iphone/iphone-17-pro-max and /iphone/iphone-16-pro-max.
- [ ] In Search Console, request indexing for those pages plus /, /iphone and /iphone-prices-kenya.
- [ ] Resubmit the sitemap: https://gadgethubke.com/sitemap.xml
- [ ] Each week, track positions for "iPhone 18 Pro Max price in Kenya", "iPhone 18 Pro price in Kenya", "iPhone 17 Pro Max price in Kenya", "iPhone 16 Pro Max price in Kenya", "iPhone Duo price in Kenya" and the four brand spellings.
- [ ] Ask happy customers for Google reviews, and get links from Kenyan tech blogs and directories.

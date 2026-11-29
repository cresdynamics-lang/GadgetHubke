# Gadget Hub: search, sales and first-screen audit (29 Nov 2026)

Checked on the live site (gadgethubke.com) and against Gadget Hub's own visitor data:
- what visitors typed into site search (200 most recent searches)
- 58 abandoned carts
- Kenyan competitor listings found on the web

Google Search Console data was not available to this audit. Exporting its **Queries** and **Pages** reports for the last 3 months would show which searches already bring impressions, and which pages Google is not indexing.

---

## 1. Most urgent (hurts ranking and trust today)

### 1a. Draft notes are visible on every Mac and iPad page
Google and customers can read notes that were never meant to be published. Examples from the live pages:

- "About 11.3 mm at the thickest point. **confirm before launch.**"
- "Illustration only - **confirm exact published claim before launch.**"
- "**All M5 Pro/Max numbers are provisional.** Overview until product photos land." (MacBook Pro 16″)
- "Only Apple-cited ratios. **If a number is not in config, there is no bar.**" (iPads)
- In the spec table: "Displays: **Confirm on Apple's page before launch**"
- "Speakers and mics - **confirm count per model before launch.**"
- Animated figures that read **"Up to 0 hours"** and **"0 mm"** before they animate. Google reads the 0.
- Wrong model in comparisons:
  - The **iPad Air** page shows an "M5 vs M4 (iPad Pro)" chart.
  - The MacBook Pro 16″ M5 Pro page shows "M4 Pro vs M1 Pro".

Each page shows 10–18 of these notes (MacBook Air 15″ has the most). They come from the "feel" components:
- `src/components/mac/MacFeel.astro`
- `src/components/ipad/IpadFeel.astro`
- `src/lib/mac/config.ts`
- `src/lib/ipad/config.ts`

The Watch, AirPods and Trackpad versions of these components have the same kind of notes.

**Fix:** remove every draft note and put in the real Apple figure for each model. Show the real number in the page HTML instead of starting at 0.

### 1b. Mac and iPad pages are copies of each other (thin / duplicate content)
After swapping the model name, this much of the text is word-for-word the same:

| Pages compared | Same text |
|---|---|
| MacBook Air 13″ vs MacBook Air 15″ | **97%** |
| iPad Air 11″ vs iPad Pro 11″ | **94%** |
| iPad (A16) vs iPad mini | **91%** |
| MacBook Air 13″ vs MacBook Pro 14″ | **88%** |
| MacBook Neo vs MacBook Pro 16″ | **77%** |
| iPhone 17 Pro vs 17 Pro Max | 66% |
| iPhone 17 vs iPhone 18 Pro | 43% |
| iPhone 17 Pro Max 256GB vs 512GB page | 91% |

All Mac pages use the same headings ("Thin enough to forget.", "Fast, and quiet."…), including the 16″ Pro, which is not thin. All iPad pages share one set of headings too. Google tends to rank only one page from a set of near-copies, so most Mac and iPad pages can't compete for their own searches.

**So, are the descriptions shallow?**
- **iPhone 17 / 18 pages:** no. They have 2,500–3,600 words, 14–15 FAQs and full product markup, and they are the strongest pages on the site.
- **Mac and iPad pages:** yes. They are long, but they are a template, not a description of each product.

---

## 2. Product by product

### iPhone 18 Pro Max: KES 203,000 new (256GB to 1TB)
- **Demand:** the most-added-to-cart product on the site (18 of 58 carts).
- **Page:** 2,861 words, 15 FAQs. The title "iPhone 18 Pro Max Price in Kenya: 256GB to 1TB" is good.
- **Competition:** Phoneplace lists KSh 182,000 (shown out of stock). Press reports quote KSh 255,000–290,000 typical. Gadget Hub sits in the middle.
- **Missing:**
  - First screen: say "In stock in Nairobi CBD, pick up today" and "Lipa Mdogo Mdogo from KES X a month" next to the price. These lines exist further down; they need to be at the top.
  - The H1 "Apple iPhone 18 Pro Max, New" is weak. Better: "iPhone 18 Pro Max price in Kenya – new, sealed, in stock".
  - No content for the searches the news covers: **"iPhone 18 Pro Max on credit / installments"** (Kenya Times, Standard) and **"import vs buy locally"** (K24). Gadget Hub has Lipa Mdogo Mdogo and should answer both in a page section or FAQ.
  - No Ex-UK option, so the page can't catch "iPhone 18 Pro Max ex UK" searches. That's fine while there is no Ex-UK stock.

### iPhone 18 Pro: KES 179,000 new
- **Demand:** second most carted (10 carts).
- **Page:** same strengths as the Pro Max.
- **Missing:**
  - The same first-screen and H1 changes as the Pro Max.
  - A clear answer to "**iPhone 18 Pro vs 17 Pro Max**", the question a buyer at this price faces. A compare page exists for 17 Pro vs 18 Pro, but not for 17 Pro Max vs 18 Pro.

### iPhone 17 Pro Max: KES 167,000 new / KES 142,000 Ex-UK
- **Demand:** third most carted (8).
- **Competition:** cheaper than most listings found (Phoneplace from KSh 160,000, Mobilehub from KSh 174,000, Silkroom from KSh 169,000). **This price is a selling point and should be shouted:** "From KES 142,000 Ex-UK".
- **Page:** 2,607 words; the meta description already leads with "from KES 142,000".
- **Missing:**
  - Ex-UK battery health and what's in the box at the top of the page. These are the first questions Ex-UK buyers ask.
  - Site search misses "iphone 15otmo"-style typos. The same applies to "17 pro mx" and similar, so search needs typo tolerance.

### iPhone 17 Pro: KES 136,000 (from)
- 3 carts.
- Same notes as the 17 Pro Max.
- 66% of its text matches the 17 Pro Max page. Add more Pro-vs-Pro-Max differences, such as size, battery and who each suits, so each page has its own reason to rank.

### iPhone 17: from KES 98,000 Ex-UK / KES 123,000 new
- Only 256GB is listed.
- "iPhone 17 price in Kenya" is a high-volume search. The page and title are good.
- **Missing:** a direct "iPhone 17 vs iPhone 16" answer near the top for budget buyers. A compare page exists; link it higher on the page.

### MacBook Air 13″ M5: KES 188,000
- **Price problem:** Starmac lists **KES 146,000** and Cellular Kenya **KES 160,000** for the base 13″ M5. Phoneplace shows KES 147,000–193,000. The Gadget Hub price was set on 29 Oct and hasn't been updated since; the iPhones were updated on 21 Nov.
  - If KES 188,000 is for a higher configuration, the page must say so and show the base configuration price.
  - If not, it is roughly KES 30–40k above the market and won't sell.
- **Content:**
  - Draft notes (see 1a).
  - 97% the same as the 15″.
  - Needs its own section on who the 13″ suits: students, writers, carrying it daily.
- **Searches to target:** "MacBook Air M5 price in Kenya", "MacBook for students Kenya", "MacBook Air 13 vs 15". Journal articles exist; link them from the product page.

### MacBook Air 15″ M5: KES 230,000
- **Price:** Phoneplace lists KES 180,000 for the base 15″, and Starmac / Cellular start at KES 185,000. About **KES 45–50k** above the market.
- **Content:**
  - Same template problem as the 13″.
  - Needs its own story: the bigger screen for spreadsheets and video, the six-speaker sound, and how its weight compares with the 13″.

### MacBook Neo 13″: KES 100,000
- **The cheapest Mac on the site.** "Cheapest MacBook in Kenya" and "MacBook under 100k" are natural searches. Make this the headline of the page and of the Mac hub.
- **Content:**
  - Template problem.
  - It must say clearly what it doesn't have compared with the Air, so buyers trust it.

### MacBook Pro 14″ M5 (KES 275,000) and 16″ M5 Pro (KES 480,000)
- **Content:**
  - Template headings that don't fit a Pro ("Thin enough to forget").
  - "All M5 Pro/Max numbers are provisional."
  - "Overview until product photos land."
  - A comparison against M4 Pro / M1 Pro.
- **Needs:** who it's for (video editors, developers, architects), real battery and screen figures, and the M5 Pro vs M5 difference.

### iPad (A16): KES 64,000
- **Competition:** listings found start at KSh 57,500.
- **Content:** template (91% the same as the iPad mini).
- **Its natural searches:** "cheapest iPad in Kenya", "iPad for kids / school Kenya".

### iPad Air 11″ M4 (KES 105,000) and 13″ (KES 130,000)
- **Competition:**
  - Air 11″: Starmac and Cellular Kenya start at **KSh 87,000**, Phoneplace at KSh 85,000. Gadget Hub is about **KSh 18–20k higher**.
  - Air 13″: PhonePlace starts at KSh 115,000, so Gadget Hub is about KSh 15k higher.
- **Content:**
  - The page shows an iPad **Pro** chart.
  - It is 94% the same as the iPad Pro 11″.

### iPad mini (A17 Pro): KES 88,000
- Template content.
- Natural searches: "small iPad", "iPad mini for reading / pilots / doctors".

### iPad Pro 11″ M5 (KES 165,000) and 13″ (KES 185,000)
- **Competition:** PhonePlace lists the 13″ from KSh 157,000. Gadget Hub is about KSh 28k higher, so worth checking.
- **Content:**
  - Template.
  - "confirm before launch" thickness.
  - Needs real figures: the tandem OLED screen, Pencil Pro, M5 vs M4.

---

## 3. What people actually look for (Gadget Hub's own data)

**Site search, 200 most recent searches.** Most searches are for things the site doesn't sell or can't find:

| Searched for | About | What to do |
|---|---|---|
| **Samsung** (with typos) | 90 searches | If Samsung is sold in the shop, list it. If not, answer the search with "We trade in Samsung towards an iPhone" and link to Trade-in. |
| HomePod | 6 | A HomePod page exists under TV & Home; search should find "homepod". |
| Google Pixel, Tecno, Infinix, Honor | 15 | Not stocked. Show "We sell Apple only – trade yours in". |
| Earbuds, Soundcore | 8 | Suggest AirPods for "earbuds". |
| DJI | 2 | Not stocked. |
| iPhone XR, iPhone SE 3rd, "iphone 15otmo", "iphonr", "iphone10" | ~15 | Older models and typos. Search needs typo tolerance, and older Ex-UK stock is in demand. |

**Carts (58 abandoned):** iPhone 18 Pro Max 18, iPhone 18 Pro 10, iPhone 17 Pro Max 8, iPhone 15 3, iPhone 17 Pro 3, MacBook Air 13″ M5 2, iPad (A16) 2, others 1 each.
- Demand is strongly for new flagship iPhones.
- None of these carts became a paid order: online payment wasn't working. Checkout now sends orders to WhatsApp (since 28 Nov), so carts should start turning into WhatsApp orders.
- The phone numbers in these 58 carts are a ready call list.

---

## 4. First screen: why visitors don't click

**Homepage.** On both phone and desktop, the whole first screen is four product photos, with no words and no button. The headline, "Shop Apple", "Trade-in" and "Lipa Mdogo Mdogo" are only seen after scrolling. The hero copy also reads poorly: "Some People Buy Phones, Some Come At Gadget Hub. Your New iPhone is here, Come, Have the Feeling."

**What the first screen should say, in this order:**
1. **Apple Authorised Reseller · Nairobi CBD, opposite the Hilton**. This is the trust line, and it is the biggest reason to buy here rather than from Biashara Street shops.
2. **iPhone 18 Pro Max from KES 203,000 · iPhone 17 Pro Max Ex-UK from KES 142,000**. These are real prices, which is what searchers came for.
3. **Lipa Mdogo Mdogo: 40% deposit, pay over up to 6 months**.
4. Buttons: **Shop iPhone** · **Order on WhatsApp** · **Trade in your phone**.
5. One proof line: "1-year warranty on new · pick up today or delivery countrywide".

**Other fixes:**
- A heading on the homepage has a grammar error: "You probably wondering how long you save to have this device."
- Product pages already show price, colour, Lipa and WhatsApp on the first phone screen; that was fixed on 23 Nov. Add the stock line ("In stock · collect today") next to the price.

---

## 5. Getting found (technical)

**In order:**
- Correct canonical tags on every page checked.
- Sitemap: 232 pages.
- robots.txt is sensible.
- Product, FAQ and breadcrumb markup are present.
- Bing verification is present.

**Still to do:**
1. **Google Business Profile.** For "iPhone shop Nairobi", "Apple shop near me" and "MacBook Nairobi CBD", the map results matter more than the website. Make sure the profile exists and is verified, with:
   - category "Electronics store" plus "Mobile phone store"
   - photos of the shop and stock
   - opening hours
   - the website link
   - weekly posts
   - and ask every customer for a Google review; the WhatsApp follow-up can do this.
2. **Reviews.** Product pages show a "Customer reviews" section, but the live site has no review data (reviews.json is empty), so no star ratings can appear in Google results. Collect reviews: Google Customer Reviews is installed, and it starts once paid orders resume.
3. **Images.** 6–25 images per page have no alt text. Mostly decorative, but product photos should say the model and colour.
4. **Local pages.** Searches include "delivery Mombasa / Kisumu" and "Westlands / Kilimani". One "Delivery across Kenya" page with towns and fees, linked from product pages, covers this.
5. **Search Console.** Send the Queries and Pages exports. Then each page's title and opening line can be matched to the exact searches it already gets impressions for.

---

## 6. Suggested order of work

| # | Change | Why |
|---|---|---|
| 1 | Remove all draft notes and "0" figures from Mac, iPad (and Watch/AirPods) pages; fix wrong-model charts | Visible to customers and Google now; looks unfinished |
| 2 | New homepage first screen (trust line, real prices, Lipa, 3 buttons) | Visitors see nothing to click on arrival |
| 3 | Check Mac and iPad prices against the market (owner decision) | MacBook Air and iPad Air are KES 18–50k above other listings |
| 4 | Rewrite Mac and iPad pages so each model has its own copy and headings | 77–97% duplicate text holds them back in Google |
| 5 | Site search: typo tolerance; answer Samsung/Pixel/Tecno searches with Trade-in; "earbuds" → AirPods | Biggest search demand currently hits a dead end |
| 6 | iPhone 18 / 17 product pages: stock line and Lipa monthly next to price; "on credit" and "import vs local" FAQ; stronger H1 | Most-carted products; match news-driven searches |
| 7 | Google Business Profile and reviews | Map results drive "near me" and CBD searches |

Sources for competitor prices: phoneplacekenya.com, mobilehub.co.ke, silkroom.odoo.com, starmac.co.ke, cellularkenya.co.ke, k24.digital, thekenyatimes.com, streamlinefeed.co.ke (searched 29 Nov 2026; their prices change often).

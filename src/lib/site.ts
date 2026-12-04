/** Central site constants - Phase 1 */

export const site = {
  name: "GadgetHub",
  legalName: "Gadget Hub Investments",
  tagline: "Apple devices. Nairobi.",
  url: "https://gadgethubke.com",
  domain: "gadgethubke.com",
  phoneDisplay: "0729 585 471",
  phoneE164: "+254729585471",
  phoneRaw: "0729585471",
  whatsapp: "254729585471",
  email: "info@gadgethubke.com",
  /** Data Protection / privacy requests */
  privacyEmail: "info@gadgethubke.com",
  location: "Nairobi, Kenya",
  /** Short line for footer / compact UI */
  address: "Norwich Union House, Suite 15, 4th Floor, Mama Ngina Street",
  /** Brand name used in titles and schema; people also search the spellings below. */
  brandName: "Gadget Hub Kenya",
  brandAlternates: ["Gadgethub", "Gadget Hub", "GadgetHubKE", "Gadget Hub KE"],
  /** Approximate shop location (Mama Ngina Street, opposite the Hilton). Replace with the Google Business Profile pin if it differs. */
  geo: { latitude: -1.2849, longitude: 36.824 },
  /** Google Business Profile (Maps listing). */
  googleMapsListing: "https://g.page/r/CSpHMnWulIJpEBM",
  /** How customers find the building */
  landmark: "opposite the Hilton Hotel, Nairobi CBD",
  /** Full store address for the locations page */
  addressLines: [
    "Norwich Union House, Mama Ngina Street, opposite the Hilton Hotel",
    "Suite 15, 4th Floor",
    "Nairobi CBD, Kenya",
  ],
  hours: {
    weekday: "Monday - Saturday: 8:00 AM - 8:00 PM",
    sunday: "Sunday: 10:00 AM - 8:00 PM",
    short: "Mon-Sat 8am-8pm · Sun 10am-8pm",
  },
  /** Lipa Mdogo Mdogo is operated by Gadget Hub Investments - no external finance partner */
  lipa: {
    inHouse: true,
    label: "Lipa Mdogo Mdogo",
    note: "Installment plans are offered directly by Gadget Hub Investments. Corporate and bulk orders are settled by agreement.",
  },
  /** Device set-up before collect / delivery — fee confirmed when you engage */
  setup: {
    note: "Set-up is available before you collect or take delivery. The fee varies and is confirmed when you engage with us.",
  },
  warranty: {
    type: "one-year" as const,
    years: 1,
    note: "New devices include a 1-year warranty. Keep your GadgetHub invoice for support.",
  },
  /** Google Maps: directions to the shop and the embedded map (no API key needed). */
  maps: {
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent("Gadget Hub, Norwich Union House, Nairobi"),
    embedUrl: "https://www.google.com/maps?q=" + encodeURIComponent("Norwich Union House, Nairobi") + "&z=17&output=embed",
  },
  /** Google Business Profile: leave a review. */
  googleReviewUrl: "https://g.page/r/CSpHMnWulIJpEBM/review",
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61580617706515",
    instagram: "https://www.instagram.com/gadgethub.ke/",
    tiktok: "https://www.tiktok.com/@gadgethub.kenya",
    x: "https://x.com/",
  },
} as const;

/**
 * Locked commercial / policy numbers for legal copy.
 * Adjust here once; Terms / Returns / Privacy pull from this.
 */
export const policy = {
  lastUpdated: "30 September 2026",
  /** Displayed prices include VAT where VAT applies */
  pricesIncludeVat: true,
  /** Days from delivery to request a return (faulty / damaged / not as described) */
  returnWindowDays: 7,
  /** Business days to issue an approved refund after inspection */
  refundBusinessDays: 7,
  /** Hours after delivery to report transit damage */
  transitDamageHours: 48,
  /**
   * Change-of-mind returns are not offered on sealed new devices.
   * Returns are for faulty, damaged-on-arrival, or materially not-as-described items only.
   */
  changeOfMindReturns: false,
  /** Delivery is priced by location; this is the lowest fee. */
  deliveryFromKes: 1500,
  /** Longest delivery time in days anywhere in Kenya (used in product schema). */
  deliveryMaxDays: 3,
  /** Who pays return shipping when the item is faulty / not as described */
  faultyReturnShipping: "GadgetHub" as const,
  /** Card rail - processor name TBD; do not invent a provider */
  cardPaymentsLabel: "card payments via our payment provider",
  paymentMethods: ["M-Pesa (STK Push)", "Lipa Mdogo Mdogo", "M-Pesa in store"] as const,
} as const;

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${site.whatsapp}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function telUrl(): string {
  return `tel:${site.phoneE164}`;
}

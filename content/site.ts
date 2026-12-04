/**
 * Every fact on the site lives here.
 *
 * Where each fact came from:
 * - No flag: read from the hotel's own Google Maps listing in December 2026
 *   (name, address, phone, hours, review count, the line on the signboard),
 *   or visible in the photographs.
 * - `confirm: true`: taken from a third-party listing (Zomato, magicpin, menu
 *   aggregators) that the hotel has not confirmed. Prices above all. Check each
 *   one with the owner before the site goes public, then delete the flag.
 */

export const site = {
  name: "Hotel Shauryawada",
  nameMr: "शौर्यवाडा",
  nameMrFull: "हॉटेल शौर्यवाडा",
  /** The line under the name on the hotel's signboard. */
  taglineMr: "बेत गावाकडचा",
  city: "Pune",
  tagline: "Raan and village thalis, inside a stone wada in Pune",
  description:
    "Hotel Shauryawada is a Marathi restaurant in a stone wada on the Katraj Bypass at Handewadi, Pune. Guests come for chicken raan, mutton raan and village-style thalis.",
  phone: "+91 95527 57171",
  phoneHref: "tel:+919552757171",
  /** Opens Google Maps directions to the hotel. */
  mapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Hotel+Shauryawada%2C+Katraj+Bypass+Rd%2C+Handewadi%2C+Pune+412308",
  /** The hotel's Google Maps listing (photos and reviews). */
  listingUrl: "https://www.google.com/maps?cid=345290364238748879",
} as const;

/** Google Maps listing, read in December 2026. Update the numbers or delete the line when they go stale. */
export const reviews = {
  rating: "3.9",
  count: "12,456",
  asOf: "December 2026",
  /** How many reviews name each dish, from the listing's own topic counts. */
  mentions: { chickenRaan: 354, muttonThali: 204 },
} as const;

export const visit = {
  district: "Handewadi",
  districtMr: "हांडेवाडी",
  address: ["Katraj Bypass Road (NH65)", "Opposite Hande Lawns, Handewadi", "Pune 412308"],
  days: "Open every day",
  hours: [
    { label: "Lunch", time: "12:30 pm to 5:30 pm" },
    { label: "Dinner", time: "7:30 pm to 11:00 pm" },
  ],
  costForTwo: { text: "About ₹1,000 for two", confirm: true },
  outlets: [
    { name: "Wagholi", city: "Pune", confirm: true },
    { name: "Bhosari", city: "Pune", confirm: true },
    { name: "Satpur", city: "Nashik", confirm: true },
  ],
} as const;

/** One entry per chapter of the scroll tour, in order. Chapter i uses clip i of the tour manifest. */
export const chapters = [
  {
    id: "wada",
    mr: "वाडा",
    en: "Wada",
    title: "In through the stone gate",
    body: "A wada is the courtyard house of old Maharashtra. This one opens through a stone arch, with a white bull on either side of the steps.",
  },
  {
    id: "dalan",
    mr: "दालन",
    en: "Hall",
    title: "A long hall under a wooden roof",
    body: "Rows of bench tables, glass lamps on long chains, and open sides that let the air through.",
  },
  {
    id: "chicken-raan",
    mr: "चिकन रान",
    en: "Chicken raan",
    title: "The chicken raan, on steel",
    body: "A whole leg under dry masala and fresh coriander. It is the dish guests name most often in their Google reviews.",
  },
  {
    id: "mutton-raan",
    mr: "मटण रान",
    en: "Mutton raan",
    title: "The mutton raan, on a black slab",
    body: "One leg of mutton, bone in, dark with masala and carried out in one piece. Order it for the table.",
  },
  {
    id: "thali",
    mr: "थाळी",
    en: "Thali",
    title: "Or one plate with everything",
    body: "Flatbread, a deep bowl of red rassa, meat, an egg curry and pink sol kadhi, all on one steel plate.",
  },
] as const;

export const dishes = [
  {
    id: "chicken-raan",
    mr: "चिकन रान",
    en: "Chicken Raan",
    price: "₹760",
    body: "A whole chicken leg roast under dry masala. Guests name it in more Google reviews than any other dish.",
    img: "chicken",
    alt: "A roast chicken leg under dry masala and coriander on a steel tray, with two small bowls beside it",
    confirm: true,
  },
  {
    id: "thali",
    mr: "गावाकडची थाळी",
    en: "Village Thali",
    price: "Mutton thali from ₹410",
    body: "Bhakri, red rassa and a meat curry on one steel plate. The mutton thali is the second most-named dish in reviews.",
    img: "thali",
    alt: "A steel thali with a bowl of red rassa, a yellow gravy, pieces of meat in masala and a bhakri",
    confirm: true,
  },
  {
    id: "mutton-raan",
    mr: "मटण रान",
    en: "Mutton Raan",
    price: "₹1,830",
    body: "A whole leg of mutton, bone in, served on a slab to share.",
    img: "mutton",
    alt: "A whole roast leg of mutton on a black slab with fried shreds and two small bowls",
    confirm: true,
  },
] as const;

export const menu = [
  {
    group: "Raan",
    groupMr: "रान",
    items: [
      { en: "Chicken Raan", mr: "चिकन रान", price: "₹760", confirm: true },
      { en: "Chicken Raan, half", mr: "चिकन रान (हाफ)", price: "₹399", confirm: true },
      { en: "Mutton Raan", mr: "मटण रान", price: "₹1,830", confirm: true },
    ],
  },
  {
    group: "Thali",
    groupMr: "थाळी",
    items: [
      { en: "Mutton Gavakadchi Thali", mr: "मटण गावाकडची थाळी", price: "₹590", confirm: true },
      { en: "Mutton Special Thali", mr: "मटण स्पेशल थाळी", price: "₹550", confirm: true },
      { en: "Mutton Thali", mr: "मटण थाळी", price: "₹410", confirm: true },
    ],
  },
  {
    group: "Mutton and chicken",
    groupMr: "मटण आणि चिकन",
    items: [
      { en: "Mutton Masala", mr: "मटण मसाला", price: "₹550", confirm: true },
      { en: "Mutton Chop Kala", mr: "मटण चॉप काळा", price: "Ask", confirm: true },
      { en: "Chicken Kharda, 5 pieces", mr: "चिकन खर्डा", price: "₹210", confirm: true },
    ],
  },
  {
    group: "Soup",
    groupMr: "सूप",
    items: [{ en: "Mutton Alani Soup", mr: "मटण अळणी सूप", price: "₹145", confirm: true }],
  },
] as const;

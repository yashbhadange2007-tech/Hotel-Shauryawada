/**
 * Every fact on the site lives here.
 *
 * `confirm: true` marks a fact taken from a third-party listing (Zomato,
 * magicpin, menu aggregators) that the hotel has not confirmed. Check each one
 * with the owner before the site goes public, then delete the flag.
 */

export const site = {
  name: "Hotel Shauryawada",
  nameMr: "शौर्यवाडा",
  nameMrFull: "हॉटेल शौर्यवाडा",
  city: "Pune",
  tagline: "Mutton raan and village thalis, cooked on a wood fire in Pune",
  description:
    "Hotel Shauryawada serves Maharashtrian mutton and chicken on the Katraj Bypass at Handewadi, Pune: whole mutton raan, Gavakadchi thalis and bhakri.",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Hotel+Shauryawada+Handewadi+Pune",
} as const;

export const visit = {
  district: "Handewadi",
  districtMr: "हांडेवाडी",
  // Street and district only. No house number, postcode or phone until the owner supplies them.
  address: ["Katraj Bypass Road (NH65)", "Opposite Hande Lawns, Handewadi", "Pune, Maharashtra"],
  hours: [
    { label: "Lunch", time: "12:30 pm to 5:30 pm", confirm: true },
    { label: "Dinner", time: "7:30 pm to 11:00 pm", confirm: true },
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
    id: "chul",
    mr: "चूल",
    en: "Chul",
    title: "It starts on the chul",
    body: "A chul is a stove of brick and clay, fed with wood. The kitchen cooks its mutton over one.",
    confirm: true,
  },
  {
    id: "masala",
    mr: "मसाला",
    en: "Masala",
    title: "Dry red chilli, dark masala",
    body: "Gavakadchi means from the village. The food is dark with masala and red with chilli, the way it is cooked in homes across rural Maharashtra.",
  },
  {
    id: "bhakri",
    mr: "भाकरी",
    en: "Bhakri",
    title: "Bhakri, not roti",
    body: "Flatbread of jowar or bajra, patted out by hand and cooked dry on an iron tawa. It comes with the thalis.",
  },
  {
    id: "raan",
    mr: "रान",
    en: "Raan",
    title: "The raan comes out whole",
    body: "One leg of mutton, slow-cooked and carried to the table in one piece. Order it to share.",
  },
  {
    id: "thali",
    mr: "थाळी",
    en: "Thali",
    title: "Or one plate with everything",
    body: "The Gavakadchi thali: mutton kalvan, bhakri, rice, papad and pickle.",
  },
] as const;

export const dishes = [
  {
    id: "raan",
    mr: "मटण रान",
    en: "Mutton Raan",
    price: "₹1,830",
    body: "A whole leg of mutton, slow-cooked with spices and served to share.",
    img: "raan",
    alt: "A roasted whole leg of mutton, dark and crusted, on a plate",
    confirm: true,
  },
  {
    id: "thali",
    mr: "गावाकडची थाळी",
    en: "Mutton Gavakadchi Thali",
    price: "from ₹590",
    body: "The village-style thali: mutton kalvan, bhakri, rice, papad and pickle.",
    img: "thali",
    alt: "A steel thali with bowls of red and yellow gravy, mutton, rice and flatbread",
    confirm: true,
  },
  {
    id: "masala",
    mr: "मटण मसाला",
    en: "Mutton Masala",
    price: "₹550",
    body: "Mutton on the bone in a thick masala gravy. Eat it with bhakri.",
    img: "masala",
    alt: "Mutton pieces in a brown gravy in a white bowl on a black table",
    confirm: true,
  },
] as const;

export const menu = [
  {
    group: "Raan",
    groupMr: "रान",
    items: [
      { en: "Mutton Raan", mr: "मटण रान", price: "₹1,830", confirm: true },
      { en: "Chicken Raan", mr: "चिकन रान", price: "₹760", confirm: true },
      { en: "Chicken Raan, half", mr: "चिकन रान (हाफ)", price: "₹399", confirm: true },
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

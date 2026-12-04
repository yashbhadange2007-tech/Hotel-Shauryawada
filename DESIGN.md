# Design System: Hotel Shauryawada

## 1. Visual Theme & Atmosphere

Arriving after dark. The page opens on the lit terrace of a stone wada and walks the visitor in as they scroll:
through the gate, under the wooden roof of the hall, to the raan and the thali. After that it steps into the
light for the menu and the address. Warm, heavy and plain-spoken, like the hotel's own signboard, not a
five-star brochure.

- Density 3 of 10 (airy: one idea per screen)
- Variance 6 of 10 (left-aligned, asymmetric 7/5 and 8/4 splits)
- Motion 8 of 10, spent in one place: the scroll tour. Everything else is still until touched.

## 2. Color Palette & Roles

Every colour is named after something in the kitchen. The red and the yellow are close to the hotel's own sign.

- **Kala** (#120D0A): black masala. Page ground for the tour, dishes, visit and footer.
- **Kala raised** (#1D1612): image wells and placeholders on the dark ground.
- **Tambda** (#8F2113): red rassa. Ground of the statement band, headings on the menu card, the large district name.
- **Halad** (#E5A823): turmeric. The only accent: buttons, Marathi dish names, the active tour chapter, focus rings.
- **Pandhra** (#F3EBDD): bhakri and rice. Text on dark grounds, and the ground of the menu card.
- **Raakh** (#B0A394): wood ash. Secondary text on dark grounds.
- **Ink soft** (#5B4D42): secondary text on the menu card.

One accent only. No gradients as decoration (gradients appear only as scrims that keep text readable over
footage). No gold, no purple, no pure black.

## 3. Typography Rules

- **Display: Rozha One.** A heavy, high-contrast face with matching Latin and Devanagari. Used for the Marathi
  wordmark, Marathi dish and chapter names, and all h1/h2. Marathi is set large and comes first; it is the
  identity. Line-height 1.22 to 1.35 for Devanagari so the matras never clip.
- **Text: Anek** (the Latin of Anek Devanagari, variable weight). Body 17px, line-height 1.55, max 46 characters
  on tour text and 38 on dish text. Weights 550 to 650 for names and prices.
- Marathi inside running text falls through to Rozha One on purpose.
- Prices use tabular figures. Sentence case everywhere. No all-caps labels, no eyebrow labels.
- Both families are self-hosted (SIL Open Font License), designed by Indian foundries.

## 4. Component Stylings

- **Buttons:** flat turmeric, 50px tall, 3px corners, dark text. Hover lifts 2px and lightens; press sinks 1px.
  One primary action per screen: "Get directions".
- **Text links:** underlined; the underline tightens and turns turmeric on hover.
- **Photographs:** real photographs of this hotel only. Square corners (2px), no captions, no borders, no
  shadows. Each is darkened and warmed a little so phone pictures sit together. A photo zooms 3% inside its
  frame on hover.
- **Menu rows:** name, Marathi name underneath, dotted leader, price. A 2px rule under each group heading, like
  a printed card.
- **Tour chapter rail:** five named ticks on the right (five bars along the bottom on phones). The active tick
  is longer and turmeric. Each is a button that jumps to its chapter.
- **Header:** transparent over the tour; solid after it, where the directions button appears. On phones a
  bottom action bar carries "Get directions" and "Call" after the tour.

## 5. Layout Principles

- One content width (1240px) with equal side padding; every block starts on the same left edge.
- One idea per screen. The tour is one pinned screen that plays across about six screens of scroll.
- Splits are asymmetric (8/4 lead dish, 7/5 band, 5/7 menu). Never three equal cards in a row.
- Below 860px everything is one column, buttons go full width, and nothing scrolls sideways.
- Full-height screens use `100svh`.

## 6. Motion & Interaction

- **The tour** is the one big move: a canvas plays 120 frames as the page scrolls, eased so it never jumps.
  Chapter text changes by cross-fade, not tied frame-by-frame to the scroll. Scrolling is never hijacked.
- With reduced motion, or without JavaScript, the tour becomes five plain stacked screens with stills.
- Outside the tour nothing moves because the page scrolled. No fade-in-on-scroll, no parallax, no loops.
- Only `transform` and `opacity` are animated.

## 7. Anti-Patterns (Banned)

- No stock "luxury restaurant" look: black and gold, script fonts, centred hero with a thin serif.
- No invented reviews, ratings, awards, "best in Pune" claims or customer counts.
- No stock photographs, no stand-ins and no AI-generated rooms or food. Only pictures of the real hotel.
- No guest's photograph on the public site without that guest's permission.
- No captions under photographs, no emoji, no all-caps eyebrow labels, no "scroll to explore".
- No autoplaying sound, no pop-ups, no carousels.
- No English-only dish names: Marathi first, then the transliteration, then a plain description.

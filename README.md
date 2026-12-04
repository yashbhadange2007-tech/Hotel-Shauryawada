# Hotel Shauryawada

A one-page website for Hotel Shauryawada, a Maharashtrian mutton and chicken restaurant on the Katraj Bypass at
Handewadi, Pune. The first screen is a scroll-driven tour of the kitchen, from the wood fire to the plate; after
it come three dishes to order first, a short menu, and how to find the place.

> **Preview build.** The photographs are licensed stand-ins from Wikimedia Commons, not the hotel's own, and
> every fact (prices, hours, outlets) came from public listings. Replace both before the site goes public. See
> "Before going public" below.

## Run it

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Local preview with live reload |
| `npm run build` | Builds the finished static site into `out/` |
| `npm run lint` | Checks the code |
| `npm run tour` | Rebuilds the scroll-tour frames from `media/` |
| `npm run photos` | Rebuilds the section photographs from `media/stills/` |

The site is a static export (Next.js 16, no server). The `out/` folder can be hosted anywhere: Vercel, Netlify,
Cloudflare Pages or plain file hosting. Set the `SITE_URL` environment variable to the live address at build
time so link previews (WhatsApp, Instagram) show the right image.

## Where things live

```
content/site.ts        every word and fact on the page (name, address, hours, chapters, dishes, menu)
content/credits.json   authors and licences of the stand-in photographs
content/tour.json      written by `npm run tour`; do not edit by hand
app/page.tsx           the page: tour, dishes, statement band, menu, visit, footer
app/globals.css        the whole design: colours, type, layout
components/Tour.tsx    the scroll tour (canvas frame sequence, chapter text, chapter rail)
components/Header.tsx  header and the phone "Get directions" bar
scripts/               build-tour.mjs and build-photos.mjs
media/                 raw clips and photographs, plus how to replace them (media/README.md)
public/tour/           the tour frames (120 wide + 120 phone, about 15 MB together)
public/img/            the section photographs
PRODUCT.md, DESIGN.md  what the site is for, and its design rules
```

To change a price, an hour or a sentence, edit `content/site.ts`. Nothing else needs touching.

## How the scroll tour works

The tour is not a video file. It is 120 still frames drawn onto a canvas, and the scroll position picks the
frame, so the visitor drives the camera. Frames load coarse-to-fine, so it starts fast and sharpens. Phones get
their own tall frames. With "reduce motion" switched on, or with JavaScript off, the tour becomes five plain
stacked screens.

Right now the frames are slow push-ins on photographs. To use real footage, put one video clip per chapter in
`media/tour/` and run `npm run tour`. The shot list and the Google Flow prompts are in `media/README.md`.

## Before going public

1. **Replace every photograph and the tour footage** with the hotel's own (`media/README.md`). The stand-ins
   show the right kind of food, not this kitchen's food.
2. **Confirm every fact with the owner.** Each unverified item is flagged `confirm: true` in `content/site.ts`:
   prices, opening hours, the outlet list, and the line that the kitchen cooks on a wood-fired chul.
3. **Add a phone number.** There is none on the site because none could be verified.
4. **Check the address.** Listings disagree (Handewadi, Undri). The map button searches by name for now; swap
   `mapsUrl` in `content/site.ts` for the hotel's own Google Maps link.
5. Delete the "Preview build" line in the footer and the credits page once no stand-in is left.

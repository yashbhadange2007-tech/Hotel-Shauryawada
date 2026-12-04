# Hotel Shauryawada

A one-page website for Hotel Shauryawada, a Maharashtrian mutton and chicken restaurant on the Katraj Bypass at
Handewadi, Pune. The first screen is a scroll-driven walk through the hotel, from the stone gate to the plate;
after it come the dishes guests order most, a short menu, and how to find the place.

> **Preview build.** Every photograph shows the real hotel and comes from its Google Maps listing, but only one
> was uploaded by the hotel. The other eleven were posted by guests and belong to them. Prices came from
> third-party listings. Sort out both before the site goes public. See "Before going public" below.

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
content/credits.json   who took each photograph (the hotel or a guest)
content/tour.json      written by `npm run tour`; do not edit by hand
app/page.tsx           the page: tour, dishes, statement band, menu, visit, footer
app/globals.css        the whole design: colours, type, layout
components/Tour.tsx    the scroll tour (canvas frame sequence, chapter text, chapter rail)
components/Header.tsx  header and the phone "Get directions" bar
scripts/               build-tour.mjs and build-photos.mjs
media/                 raw clips and photographs, plus how to replace them (media/README.md)
public/tour/           the tour frames (120 wide + 120 phone, about 17 MB together)
public/img/            the section photographs
PRODUCT.md, DESIGN.md  what the site is for, and its design rules
```

To change a price, an hour or a sentence, edit `content/site.ts`. Nothing else needs touching.

## How the scroll tour works

The tour is not a video file. It is 120 still frames drawn onto a canvas, and the scroll position picks the
frame, so the visitor drives the camera. Frames load coarse-to-fine, so it starts fast and sharpens. Phones get
their own tall frames. With "reduce motion" switched on, or with JavaScript off, the tour becomes five plain
stacked screens.

Right now the frames are slow push-ins on real photographs of the hotel. To use video, put one clip per chapter in
`media/tour/` and run `npm run tour`. The shot list and the Google Flow prompts are in `media/README.md`.

## Before going public

1. **Clear the guest photographs.** Eleven of the twelve pictures were taken by guests (`content/credits.json`
   names each one). Ask each guest, or better, replace them with the hotel's own photographs
   (`media/README.md` has the shot list). A photograph of your restaurant still belongs to whoever took it.
2. **Confirm the prices with the owner.** Every price, the cost for two and the outlet list are flagged
   `confirm: true` in `content/site.ts`; they came from third-party listings, not from the hotel.
3. **Check each dish photograph matches its name.** Chicken and mutton were told apart by the guests' own
   captions and by the plate (steel tray or black slab). The owner will know at a glance.
4. **Refresh the review numbers.** The rating and review counts were read from Google Maps in December 2026.
5. Delete the "Preview build" line in the footer once every photograph is the hotel's own.

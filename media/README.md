# Media: the hotel's photographs and video

Nothing in this folder is published. The scripts read from here and write the web-ready files into `public/`.

```
media/
  tour/            one video clip per tour chapter (you add these)
  tour-portrait/   optional 9:16 versions of the same clips, same file names
  stills/          source photographs + tour.json and photos.json (the crop and grade settings)
```

Raw clips and photographs are git-ignored. Only the processed output in `public/` is committed.

## 1. The scroll tour, from Google Flow clips

The tour plays one clip per chapter. Chapter text lives in `content/site.ts` (`chapters`); clip 1 plays under
chapter 1, clip 2 under chapter 2, and so on.

1. Make the clips (prompts below). 16:9, 6 to 8 seconds each, no sound needed.
2. Save them here, named so they sort in order:

   ```
   media/tour/01-gate.mp4
   media/tour/02-hall.mp4
   media/tour/03-chicken-raan.mp4
   media/tour/04-mutton-raan.mp4
   media/tour/05-thali.mp4
   ```

3. Run:

   ```bash
   npm run tour
   ```

   That writes `public/tour/l/*.webp` (desktop), `public/tour/p/*.webp` (phones) and `content/tour.json`.
4. Edit the five `chapters` in `content/site.ts` so the words match the clips, then `npm run build`.

Phones: without `media/tour-portrait/` the phone frames are cut from the centre of the wide clips. For a better
phone tour, generate each clip again at 9:16 and save it under the same name in `media/tour-portrait/`.

More frames make a smoother, heavier tour: `npm run tour -- --frames 180` (default 150).

### Rules for the clips (these decide whether the tour looks real or fake)

- **Start every clip from a real photograph of the hotel** (Flow: "frames to video", the photo as first frame).
  Text-only prompts invent a building and food that do not exist. Guests will notice at the door.
- One continuous camera move per clip. No cuts, no speed ramps, no text, no logos.
- Slow. The visitor controls the speed by scrolling, so a slow push-in reads best.
- End each clip close to where the next one starts (gate ends at the doorway, hall starts inside it).
- No recognisable faces of guests or staff unless they agreed.

### Shot list: photographs to take first (phone is fine, 1x lens, no flash)

1. The entrance straight on at dusk, signboard lit, from across the road.
2. The dining hall from the doorway, tables laid, before service.
3. The chicken raan on its steel tray, on a dark table. From 45 degrees.
4. The mutton raan, whole, on its black slab. From 45 degrees.
5. A full Gavakadchi thali from directly above.
6. Extra: the terrace lit at night from the road; the name on the stone wall; a bowl of alani soup from above.

### Flow prompts (use with the matching photograph as the first frame)

**01-gate** (photo 1)
> Slow cinematic dolly forward toward the entrance of this restaurant at dusk. Warm lamps glow at the gate, the
> signboard stays sharp and unchanged. The camera glides at eye level through the open gate and stops at the
> doorway. Shallow depth of field, warm tungsten light against a deep blue evening sky. One continuous shot, no
> cuts, no people, no added text.

**02-hall** (photo 2)
> Continuous slow steadicam move forward through this dining hall, passing between the tables toward the far
> end. Warm low light, brass and dark wood, faint haze in the air. Keep the room exactly as in the photograph.
> One continuous shot, no cuts, no people, no added text.

**03-chicken-raan** (photo 3)
> Slow push-in toward this roast chicken leg on its steel tray. Steam rises, the dry masala and coriander catch
> a single warm key light, the background stays dark. Keep the dish exactly as in the photograph. One continuous
> shot, no cuts, no hands, no added text.

**04-mutton-raan** (photo 4)
> Slow orbit a quarter of the way around this whole roasted leg of mutton on its plate, moving closer. Steam
> rises, the glaze catches a single warm key light, the background stays dark. Keep the dish exactly as in the
> photograph. One continuous shot, no cuts, no hands, no added text.

**05-thali** (photo 5)
> Top-down shot of this thali on a dark table. The camera descends slowly and rotates a few degrees. Steam rises
> from the gravy. Keep every bowl and bread exactly as in the photograph. One continuous shot, no cuts, no
> hands, no added text.

Flow's free plan gives 50 credits a day; an 8-second 720p clip costs 24. So five clips take three days on the
free plan, or one sitting on a paid plan. Flow MCP (github.com/GTAI-1/flow-mcp) has to run on your own Mac or
Windows PC; it cannot run in a cloud session.

## 2. The section photographs

`media/stills/photos.json` lists the photographs used below the tour (chicken raan, thali, mutton raan, the name
on the wall, alani soup) and the link-preview image. To replace one: put your photograph in `media/stills/`,
point that entry's `"file"` at it, set `"focal"` to where the subject sits in the frame (0 to 1 from the top
left), then:

```bash
npm run photos
```

When the hotel's own photograph replaces a guest's, change that entry in `content/credits.json` to
`"kind": "hotel"`. When no guest photograph is left, remove the "Preview build" line from the footer in
`app/page.tsx`.

## 3. The photo tour (what is live now)

Until the clips exist, `npm run tour -- --stills` renders the tour from the photographs listed in
`media/stills/tour.json` (a slow move across each, with dissolves). They are real photographs of the hotel from
its Google Maps listing. Eleven of the twelve were taken by guests: `content/credits.json` says who took which.
The full-size source files are not in the repository; only the processed frames are.

Google shows only ten gallery photographs and a few review photographs without signing in, so this set is small.
The hotel's own phone gallery will be bigger and better: send those and the whole site improves.

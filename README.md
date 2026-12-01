# Moxali & Meet — cinematic invitation preview

A Gujarati portfolio invitation with a richer photographic film direction, glass controls and a scroll-scrubbed video player. **Actual moving wedding clips are still pending.** The current scenes are photorealistic still keyframes with camera/transition animation, not finished footage of the couple and family performing the events. See [FILM-PRODUCTION.md](FILM-PRODUCTION.md) for the remaining media requirement, shot list and clip integration.

## Run locally

Requires Node.js 18 or newer. No package installation is needed.

```sh
npm start
```

Open http://127.0.0.1:4173. Set `PORT` to use a different port.

```sh
npm run check
npm test
npm run build
```

The build creates a static `dist/` directory, ready to upload to any static host. Set `SERVE_DIST=1` when starting the preview to serve that directory. The repository does not configure a production deployment.

## Fixed event schedule

| Function | Date | Period | Venue | Dress guidance |
| --- | --- | --- | --- | --- |
| Mandvo / Ganesh Sthapna | 25 January | Morning | SRK Resort | Bandhni, silk or Patola saree; kurta with koti |
| Sangeet — Glitz & Glam | 25 January | Evening | SRK Resort | Blingy lehenga, gown or saree; tuxedo |
| Haldi / Carnival | 26 January | Morning | Fern | Easy breezy pastel prints or ombre for both |
| Wedding | 26 January | Evening | SRK Resort | Traditional lehenga; bandhgala or Indo-western |

No year, exact times, venue addresses or map destinations have been guessed. Jaipur remains the approved illustrated story setting. `content.mjs` is the single source for event text, attire guidance, gallery captions and sample blessings.

## Working demo interactions

- Interactive seal, drag/tap/keyboard opening and locked introductory reveal.
- Continuous full-screen photographic scene direction with deep emerald, ruby and gold contrasts.
- Damped native scroll position, reversible camera moves and a real paused-video seeking engine. Production video sources are deliberately empty until approved clips are available.
- Mandvo diya zoom into Sangeet and a realistic turmeric lens-cover transition from Haldi into the wedding.
- Gujarati event cards with polished glass surfaces; fixed dates, venues and outfit details.
- Working gallery viewer, optional instrumental music, dummy blessings form, and demo map/calendar notices.
- Reduced-motion reading mode with all content accessible.

## Intentionally outside this demo

No RSVP, attendance collection, event navigation menu, guest counts, dietary collection, guest dashboard, spreadsheets, response updates, live countdown, today's-events logic, family audio, analytics, account system or server-backed storage. One shared invitation is used for everyone.

The blessings form never submits a request, writes browser storage or changes the sample blessing list. Visitors are told that the form is a demonstration. All guest names in the blessings book are fictional.

## Files and verification

- `film-manifest.mjs` — scene posters, future local clip paths and transitions.
- `film-player.mjs` / `film-math.mjs` — two-layer paused-video scrubbing, camera/transition calculations and scroll damping.
- `reel.css` — rich photographic visual direction and responsive glass layouts.
- `cinema.mjs` — the existing 16-chapter director and opening gate.
- `assets/film/` — new fictional photorealistic keyframes and lens texture.
- `FILM-PRODUCTION.md` — production status, footage action list and final clip instructions.

`npm run check`, `npm test` and `npm run build` validate the runtime, content, camera, scroll damping, splash handoff and HTTP byte ranges. Browser checks also cover actual paused-video seeking using an ignored local test fixture. No moving family footage has been generated on the connected video services.

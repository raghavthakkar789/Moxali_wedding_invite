# Moxali & Hardik — Gujarati storybook invitation

A self-contained, hand-painted wedding invitation **portfolio demo**. English names and date/venue details are paired with Gujarati storytelling and interface text. Designed for phones and desktop, with 16 story sections and the approved fictional couple.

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
| Mandva / Grah Shanti | 25 January | Morning | SRK Resort | Bandhni, silk or Patola saree; kurta with koti |
| Sangeet — Glitz & Glam | 25 January | Evening | SRK Resort | Blingy lehenga, gown or saree; tuxedo |
| Haldi / Carnival | 26 January | Morning | Fern | Easy breezy pastel prints or ombre for both |
| Wedding | 26 January | Evening | SRK Resort | Traditional lehenga; bandhgala or Indo-western |

No year, exact times, venue addresses or map destinations have been guessed. Jaipur remains the approved illustrated story setting. `content.mjs` is the single source for event text, attire guidance, gallery captions and sample blessings.

## Working demo interactions

- Ribbon and invitation-card opening animation, then a transition into the couple's story.
- Scroll-driven 2.5D chapters: separate transparent character layers, clean background scenery, foreground foliage, lighting and petals move at different depths as the visitor scrolls.
- Spacious desktop screens pin the illustrated chapters briefly while the camera and characters move. Phones and shorter screens retain natural scrolling with a smaller movement range.
- Scroll positions are reversible: scrolling upwards retraces the scene. No wheel/touch interception or animation library is used.
- Background and character images load near their chapter; original artwork remains visible until both layers decode and is retained if loading fails.
- Reduced-motion preferences restore the original static artwork and natural section heights, including changes made while the page is open.
- Locally hosted instrumental audio with explicit play/pause, no autoplay.
- Expandable dress guidance for each of the four functions.
- Pre-wedding illustration gallery with a modal viewer, next/previous controls, keyboard arrow navigation and Escape to close.
- Dummy Gujarati blessings guestbook and form with a demonstration confirmation.
- Map/calendar buttons display Gujarati demo notices, with no navigation or calendar downloads.

## Intentionally outside this demo

No RSVP, attendance collection, event navigation menu, guest counts, dietary collection, guest dashboard, spreadsheets, response updates, live countdown, today's-events logic, family audio, analytics, account system or server-backed storage. One shared invitation is used for everyone.

The blessings form never submits a request, writes browser storage or changes the sample blessing list. Visitors are told that the form is a demonstration. All guest names in the blessings book are fictional.

## Files

- `index.html` — Gujarati story, accessible dialogs and fixed content.
- `content.mjs` — four functions, dress guidance, gallery and sample blessings.
- `app.mjs` — static rendering and local interactions.
- `styles.css` — original visual system and responsive layouts.
- `scroll-story.css` — pinned stages, independent depth layers and reduced-motion layout.
- `scroll-story.mjs` — lazy scene composition and event-driven scroll choreography.
- `motion-math.mjs` — pure progress and bounded layer-motion calculations.
- `assets/` — WebP illustrations, local Noto fonts, original music and monogram.
- `scripts/` — dependency-free preview and static build scripts.
- `tests/` — content/scope regression checks.
- `ARTWORK.md` — illustration provenance, new event prompts, audio and font details.

See `assets/fonts/OFL.txt` for the font license. Images use the approved fictional character references. The first-meeting, travel and commitment illustrations form the pre-wedding demo gallery.

## Motion verification

`npm test` includes forward/reverse sticky progress, natural mobile progress, independent depth movement, bounded values, smaller mobile motion and reduced-motion neutral frames. Browser verification should also cover image-load fallback, live reduced-motion changes, keyboard gallery navigation, blessings simulation and horizontal overflow.

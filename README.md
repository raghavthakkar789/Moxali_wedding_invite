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

- A sealed double-door invitation with a raised monogram, pointer tilt and a draggable ribbon seal. Tap, drag or use the keyboard to open it. Scrolling stays locked through the 4.6-second reveal; reduced motion opens immediately.
- After opening, a brief 1.8-second character welcome hands over to scrolling. Wheel, touch, pointer or keyboard input immediately cancels that automatic arrival so the guest takes control.
- One persistent cast travels along a continuous path across all 16 chapters. Only the first welcome enters from outside the stage. Scenery and outfit dissolves share the same global cursor, so chapter changes never restart character positions or the walking phase. Characters move to smaller edge positions around reading cards, then continue back into the illustrated scenery.
- Scroll-driven character choreography: separate walking/greeting poses for the royal welcome and first meeting, a platform walk with luggage, independent Sangeet dance poses, a wedding procession and a retreat into the garden. Other scenes use their approved seated/couple artwork with individual arrival, depth and farewell paths.
- Background scenery, foreground foliage, lighting and petals move independently. Four transparent pose atlases supplement the approved still illustrations; a failed atlas keeps the original artwork visible.
- Presentation inspired by The Garba Experience: a centered invitation card, ceremonial chapter headings, full-bleed scenery, floating narrative panels and outlined keepsake frames. The invitation keeps its approved soft palette, original artwork, chapter order and opening behavior.
- A full-screen film viewport on phones and desktop, with all 16 chapters spread across a long native scroll timeline (about 57 viewport heights). Slow camera pushes, independent character/background movement and chapter crossfades follow scroll position.
- On phones, memory, gallery, venue and blessing cards appear sequentially as the visitor scrolls. A Gujarati progress indicator and next control provide another way forward.
- Scroll positions are reversible: scrolling upwards retraces the scene. After the opening, the story uses native scrolling without wheel/touch interception or an animation library.
- Background and character images load near their chapter; original artwork remains visible until both layers decode and is retained if loading fails.
- Reduced-motion preferences restore the original static artwork and natural section heights, including changes made while the page is open.
- Locally hosted instrumental audio with explicit play/pause, no autoplay.
- Dress guidance for all four functions opens in a readable modal during the film experience, or as inline details in the reduced-motion layout.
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
- `scroll-story.mjs` — lazy scene composition and independent layer choreography.
- `cinema.mjs` — opening gate, full-screen chapter director, mobile card sequences and dress dialogs.
- `cinema.css` — film viewport, camera composition and responsive chapter layouts.
- `presentation.css` — Garba-inspired visual composition using the existing color variables.
- `continuous-journey.mjs` — shared world path, continuous walking phase and wardrobe cues.
- `continuous-cast.mjs` — persistent two-slot cast renderer above chapter scenery.
- `choreography.mjs` / `character-motion.css` — fallback scene routes, walking/dance poses and shared cast layouts.
- `opening-design.mjs` / `opening-design.css` — interactive seal, double doors, ribbon release and opening camera sequence.
- `assets/motion/` — four transparent 4×2 atlases, with fixed 512×640 cells and aligned feet.
- `cinema-math.mjs` — pure chapter, crossfade and card-sequence calculations.
- `motion-math.mjs` — pure progress and bounded layer-motion calculations.
- `assets/` — WebP illustrations, local Noto fonts, original music and monogram.
- `scripts/` — dependency-free preview and static build scripts.
- `tests/` — content/scope regression checks.
- `ARTWORK.md` — illustration provenance, new event prompts, audio and font details.

See `assets/fonts/OFL.txt` for the font license. Images use the approved fictional character references. The first-meeting, travel and commitment illustrations form the pre-wedding demo gallery.

## Motion verification

`npm test` covers chapter entrances/holds/crossfades, reverse camera positions, the final readable frame, mobile card order, chapter lengths, independent depth movement and reduced-motion neutral frames. Browser verification covers persistent cast nodes, every chapter boundary, exact reverse paths, pose changes, tap/drag/keyboard opening, automatic arrival/manual takeover, atlas-load fallback, the opening lock, four dress dialogs, gallery keyboard navigation, modal scroll locking, blessings simulation, live reduced-motion changes and layouts from 320px phones to desktop.

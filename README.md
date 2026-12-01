# Moxali & Meet — photographic wedding invitation

A complete visual remake with realistic fictional imagery, oversized editorial typography, ivory and deep emerald surfaces, a ruby wedding chapter and a natural scrolling layout. The approved Gujarati story, English couple names and fixed event details remain.

The cartoon character stage and earlier slide presentation are no longer loaded or built. The new opening uses a single sticky camera scene and separate realistic artwork layers; the later site retains native editorial scrolling. Character proportions and faces remain intact in the original photographs. Scroll-bound photographic camera motion is now accompanied by a WebGL CGI effects layer: curved 3D petals, perspective projection, surface lighting, atmospheric light shafts and lens glow. Pointer movement adds restrained perspective response. No independent human limb animation, generated video, subscription or API is used.

## Run and build

Requires Node.js 18 or newer; no installation is needed.

```sh
npm start
npm run check
npm test
npm run build
```

Open http://127.0.0.1:4173. Use `PORT` for another port. The static build is in `dist/`; `SERVE_DIST=1 npm start` previews it. No production hosting is configured.

## Design and behavior

- A new scroll-controlled opening: textured 3D haveli doors → live invitation reveal → camera enters a framed, layered realistic meetup. Scrolling controls the entire opening; the button advances to its reading hold. A keyboard skip link reaches event details. See `OPENING-SEQUENCE.md`.
- Normal document scrolling, generous spacing, large photographic story sections and alternating light/dark compositions.
- The same 16 chapters: invitation, couple, family welcome, meetup, journeys, memories, forever, celebrations, Mandvo, Sangeet, Haldi, wedding, venues, gallery, blessings and closing.
- GPU-rendered effects are clipped to photographic panels, kept clear of copy and controls, and hidden over dialogs. Reduced motion disables effects. Browsers without WebGL retain the complete photographic invitation.
- Persistent music control, thin reading progress indicator, responsive portrait crops and accessible reduced-motion behavior.
- Four event layouts with native wardrobe disclosures, fixed dates and venue labels, plus demo map and calendar notices.
- Working photo viewer and dummy blessings form. Guest input is never submitted, saved or added to the sample guestbook.

| Function | Date | Period | Venue |
| --- | --- | --- | --- |
| Mandvo / Ganesh Sthapna | 25 January | Morning | SRK Resort |
| Sangeet — Glitz & Glam | 25 January | Evening | SRK Resort |
| Haldi / Carnival | 26 January | Morning | Fern |
| Wedding | 26 January | Evening | SRK Resort |

No year, exact times, map address or real venue photographs are invented. All couple and family imagery is fictional demo artwork. No RSVP, guest tracking, backend, real-time features or family audio is included.

## Active runtime

- `index.html`: authored content and source chapters.
- `opening-sequence.mjs` / `opening-math.mjs` / `opening-sequence.css`: the connected doors, invitation, frame entry and meetup stage.
- `assets/opening/`: six new layered photographic assets, including transparent couple/arch layers and portrait foreground art.
- `invitation.css`: the complete responsive design, independent of older style sheets.
- `editorial-story.mjs`: native scroll, bounded photographic movement, opening lock, reading progress and reduced motion.
- `cinematic-effects.mjs`: procedural curved petal geometry, surface-lighting shaders, perspective and optical atmosphere; no downloaded 3D library or media service.
- `app.mjs` / `content.mjs`: event rendering, gallery, blessings and optional music.
- `film-manifest.mjs`: local still artwork paths.

Earlier scene engines remain in source history for reference and existing tests, but are not imported by the live site or copied into the production build. See `ARTWORK.md` and `assets/film/prompts.json` for the still image provenance.

## Bilingual and cinematic frame workflow

The invitation now offers Both, English and Gujarati controls. Both mode combines English headings with Gujarati story copy and Gujarati heading subtitles in the editorial sections. `translations.mjs` supplies English copy, including events, attire, gallery, guestbook and dynamic notices.

`scroll-frames.mjs` provides scroll-to-image-frame playback with a bounded image cache. It is prepared but no new cinematic footage has been generated or installed. `frame-sequences.mjs` stays empty until approved frames are available; the current layered opening remains the active presentation. See `CINEMATIC-FRAMES.md` for the production status and shot order.

## Garba Experience motion reference

The main story now continues after the haveli opening in a connected full-screen scroll stage. Separate realistic couple/scenery layers, shared subject movement, overlapping transitions, the Mandvo camera push and Haldi splash follow the motion language of the live Garba Experience reference. Source order and bilingual content remain. See `MOTION-REFERENCE.md` for scope, original assets and verification; no reference artwork or code is copied.

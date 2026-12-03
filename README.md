# Moxali & Meet — cinematic wedding invitation

A mobile-first Gujarati / bilingual invitation in emerald green, warm ivory and muted gold. It uses previously created photographic footage as scroll-controlled WebP frames; no generation service is called by the website at runtime.

## Current experience

- Fully framed haveli doors and a seal-style opening button. A deliberate opening motion leads to the invitation already standing in the footage. Transparent printed text is registered to measured paper coordinates and follows the actual displayed image frame, including portrait reframing. There is no separate welcome-card panel.
- Meetup, journeys, memories, commitment, celebration introduction and four wedding-event scenes. The event scenes show only one brief story caption, leaving the performance visible.
- The celebration introduction uses direct typography over clear footage, without a tinted card, border or backdrop blur. The original Haldi powder transition is retained. The additional pasted splash overlay is disabled.
- After the wedding: selfie point → wishes board and form → horizontal pre-wedding gallery → event details → venues → closing.
- A full-screen wedding photo studio with Capture / Design / Save steps, five swipeable occasion frames, camera switching, photo upload, custom frame names and colours, intensity/date controls, PNG download and supported-device sharing. Optional local face-following jewelry, glasses, foliage and Haldi effects use MediaPipe; the model loads only on request. Camera frames and photographs remain on the device. Camera tracks stop after capture, on close and when the page is hidden; late permission responses are cleaned up too.
- A botanical stationery wishes board with large paper notes and a letter-writing desk; right-moving notes and a left-moving album of six supplied real couple photographs. SVG viewports keep the surrounding social interface out of the displayed photographs. Lightbox navigation, pause/interaction controls and reduced-motion support are retained.
- Larger editorial typography, illustrated venue cards and redesigned event details. The final closing section is unchanged.
- Existing animated couple scenes have been personalized from two supplied photo references. The original opening frames 1–216 and their mobile counterparts are unchanged; every scene retains its original frame count. Animated likeness is an AI interpretation, not documentary footage.
- Wishes require name and message; relationship to the bride is optional. Demo messages are added only to the current page, without a database, network submission or persistent storage.
- Event details contain wardrobe guidance, working venue links and downloadable all-day calendar events.
- The navbar counts down to the wedding date: **26 January 2027, 00:00 India time**. This is the start of the date, not a claimed ceremony time.
- Gujarati-only, Gujarati-first bilingual and complete English reading modes, including dynamic labels and local selfie export copy.

| Event | Date | Period | Venue |
| --- | --- | --- | --- |
| Mandvo / Ganesh Sthapna | 25 January 2027 | Morning | SRK Resort |
| Sangeet | 25 January 2027 | Evening | SRK Resort |
| Haldi / Carnival | 26 January 2027 | Morning | Fern |
| Wedding | 26 January 2027 | Evening | SRK Resort |

Confirmed Maps links and date configuration live in `event-config.mjs`. The garden-haveli story is fictional artwork; the real venue links supplied by the client point to Anjar, Gujarat.

## Run and build

Node.js 18+; no package installation is required.

```sh
npm start
npm run check
npm test
npm run build
```

The default preview is http://127.0.0.1:4173. Set `PORT=4175` for the usual local preview. Static files are built into `dist/`. No production hosting is configured by this repository.

## Main files

- `refinement.mjs`: curated story copy, native guest sections and event detail layout.
- `emerald-ivory.css`: current theme, typography, responsive spacing and horizontal tracks.
- `guest-design.mjs` / `guest-atelier.css`: the wedding studio, designer notes, actual-photo album, itinerary and venue presentation.
- `photo-booth.mjs` / `face-effects.mjs`: camera lifecycle, frame design/export and optional local face tracking. Vendored runtime/model provenance and license are in `assets/vendor/face/`.
- `couple-photos.mjs`: six supplied photographs and their presentation viewports.
- `guest-features.mjs`: page-only wishes, gallery controls, calendar downloads and countdown.
- `event-config.mjs`: confirmed date, venue links and calendar/date helpers.
- `opening-sequence.mjs`: centred door title/button, opening motion, registered paper text and meetup.
- `card-projection.mjs` / `card-tracking.mjs`: paper measurements, portrait/landscape registration and plane projection. `scripts/track-opening-card.py` rebuilds measurements from the existing opening frames (local Python/Pillow/NumPy/SciPy tooling only; not a production dependency).
- `directed-story.mjs` / `story-direction.mjs`: cinematic story stage ending at the wedding scene.
- `scroll-frames.mjs` / `frame-sequences.mjs`: bounded frame decoding and responsive playback.
- `app.mjs` / `bilingual.mjs` / `translations.mjs`: content boot, gallery, music and Gujarati-first language display.

The invitation has no RSVP or attendance collection. WhatsApp broadcasting is a separate idea currently on hold. See `CINEMATIC-INVITATION.md` for existing-footage provenance and portrait composition details. Earlier animation engines remain for reference; the production build copies only the active modules.

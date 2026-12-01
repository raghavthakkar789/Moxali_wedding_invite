# Moxali & Meet — coded cinematic scene guide

## Current approach

The user selected an entirely coded scroll-responsive experience. No generated or recorded video footage is required. The former paused-video player has been replaced by an SVG scene graph with articulated characters and original environment drawings. No subscription, Google account, external generation request or API key is needed to view, build or host it.

This is a shaded vector theatre with movable joints and depth layers, not filmed humans. The existing photorealistic still images are retained for demo gallery/memory cards, social previews and reduced-motion reading mode. Their provenance is documented in `assets/film/prompts.json`.

## Story and choreography

| Chapter | Coded action |
| --- | --- |
| Invitation | Interactive seal and cabinet doors; scrolling is locked until opened |
| Couple | Moxali and Meet share one continuous world path |
| Families | Family welcome text; couple move aside for reading |
| First meeting | Head turns, shared smiles, Moxali's held sketchbook and Meet's camera |
| Journeys | Alternating legs and arm swings, moving train behind the couple |
| Memories | Chai props and steam with the existing memory cards |
| Forever | Garden bench, softer gestures and warm palette |
| Celebrations | Fixed four-event schedule |
| Mandvo / Ganesh Sthapna | Ganesh altar, family blessing gestures, diya flame; camera zooms into the foreground diya |
| Sangeet Sandhya | Camera continues out of the previous zoom, couple dance, relatives clap, stage beams move |
| Haldi / Carnival | Family lean in with turmeric on their palms, playful couple gestures; a coded paste splash covers the view |
| Lagna Samaroh | Splash clears into ruby-and-gold mandap; arm gestures and garlands, ritual fire and petals |
| Venues / Gallery / Blessings | Couple move aside; all existing demo interactions remain |
| Closing | Couple return to the central invitation composition |

Every animation value is derived from a single global scroll cursor. The couple and six relatives stay in the DOM across scene transitions. No entrance animation is restarted on a slide, and no animation timer advances the scene while scroll is stationary. The existing finite invitation opening and optional music remain user-triggered.

## Editing and verification

- Change choreography and costume colors in `coded-motion.mjs`.
- Change character geometry, architecture and decor in `coded-art.mjs`.
- `coded-stage.mjs` changes SVG transforms without rebuilding the cast on scroll. Only background environment changes rebuild a scenery slot.
- Keep scene order aligned with `film-manifest.mjs` / `codedOrder` and existing content sections.
- Test both portrait and landscape. The mobile composition puts the couple between the heading and event card, with relatives behind them.
- `prefers-reduced-motion` restores the established reading view. All event information and dialogs remain available.

Run `npm run check`, `npm test`, `npm run build`, then verify the actual opening, forward/reverse movement, event handoffs, wardrobe dialog, gallery, blessings and reduced-motion toggle in a browser.

# Moxali & Meet — coded cinematic invitation

A Gujarati wedding invitation with an interactive sealed opening and a 16-chapter scroll-controlled stage. **The cinematic animation is entirely coded SVG and JavaScript. It needs no video clips, video generation service, subscription, API key, or backend.**

## Run locally

Requires Node.js 18 or newer. No package installation is needed.

```sh
npm start
npm run check
npm test
npm run build
```

Open http://127.0.0.1:4173. Use `PORT` for another port. The build creates static `dist/`; `SERVE_DIST=1 npm start` serves it. Production deployment is not configured.

## Coded scenes and interactions

- Tap, drag or use the keyboard to open the sealed doors. Scrolling stays locked until the opening completes.
- The same Moxali and Meet SVG nodes move continuously through the story. Head, shoulder, elbow, leg, skirt and dupatta parts articulate independently. Outfit materials blend on one global scroll timeline.
- Six fictional adult relatives join the ceremonies, clapping, dancing, leaning in for blessings and applying Haldi. Forward scrolling advances their poses and reverse scrolling restores the same poses precisely. No background motion timer runs while the visitor stops scrolling.
- Garden haveli architecture, foliage, crystal lanterns, chandeliers, train, chai, stage lighting and petals form separate layers with depth. Rich emerald, ruby, sapphire and gold retain the approved story order.
- Mandvo zooms into a brass diya and continues into Sangeet; a coded turmeric splash fills the screen and clears into the wedding, with garland exchange gestures and ritual fire.
- Native scrolling with damped visual motion, responsive portrait composition and accessible reduced-motion reading mode.
- Gujarati event cards with glass surfaces, fixed dates and venues, wardrobe dialogs, gallery viewer, optional music and dummy blessings book. Map/calendar controls remain demo notices.

The scene style is an original shaded vector theatre. It is not filmed action or a photorealistic human simulation. Existing fictional still photographs remain for gallery, memory cards, social previews and reduced-motion reading mode; they do not drive the character animation.

## Fixed event schedule

| Function | Date | Period | Venue | Dress guidance |
| --- | --- | --- | --- | --- |
| Mandvo / Ganesh Sthapna | 25 January | Morning | SRK Resort | Bandhni, silk or Patola saree; kurta with koti |
| Sangeet — Glitz & Glam | 25 January | Evening | SRK Resort | Blingy lehenga, gown or saree; tuxedo |
| Haldi / Carnival | 26 January | Morning | Fern | Easy breezy pastel prints or ombre for both |
| Wedding | 26 January | Evening | SRK Resort | Traditional lehenga; bandhgala or Indo-western |

No year, exact times, venue addresses or map destinations have been guessed. Jaipur remains the fictional story setting. `content.mjs` holds event text, attire, gallery captions and sample blessings.

## Runtime

- `coded-art.mjs`: original SVG environments and articulated adult characters.
- `coded-motion.mjs`: deterministic global cast path, joint angles, wardrobe and transition calculations.
- `coded-stage.mjs`: persistent scene graph, two scenery layers, couple, relatives and effects.
- `film-player.mjs`: compatibility entry point for the coded stage; no video player.
- `cinema.mjs`: 16-chapter director, smooth visual scroll, opening lock and content controls.
- `coded-scenes.css` / `reel.css`: responsive stage presentation and glass UI.
- `FILM-PRODUCTION.md`: current coded scene guide.

Checks cover timeline continuity, forward/reverse poses, family gestures, transitions, screen sizes, reduced motion, fixed content and existing interactions.

## Demo scope

One invitation for everyone, Gujarati text and English couple names. No RSVP, guest dashboard, attendance/dietary tracking, spreadsheet export, real-time updates, family audio, analytics, accounts or server storage. The blessings form does not submit or persist data; its guest names are fictional.

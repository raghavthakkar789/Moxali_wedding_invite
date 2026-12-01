# Garba Experience motion direction

Reference inspected: https://thegarbaexperience.in/ (live invitation and its public animation behavior). It uses a shared full-screen story stage, scroll-linked progression, overlapping scene dissolves, separate subject layers, pose/prop choreography, dialogue timing and depth-aware movement. This implementation follows those general motion ideas with original code and our own artwork; no reference artwork, source code, branding or music is bundled.

## Active presentation

The haveli opening still covers the first four authored chapters. A connected stage now carries the following twelve chapters in their original order: journeys, memories, forever, celebrations, Mandvo, Sangeet, Haldi, wedding, venues, gallery, blessings and closing.

- Each chapter has a readable hold and an overlapping departure.
- One global subject-motion phase persists across scenery cuts. Two foreground slots retain decoded photographic subject layers as wardrobes dissolve.
- Twelve new image assets under `assets/directed/` separate the main couple from scenic/family plates for the journey, forever and four wedding functions.
- Sangeet adds restrained scroll-linked sway to the couple group. Mandvo follows the diya with a camera push; Haldi covers the cut with the turmeric lens layer.
- These are realistic photographic cutouts moved in code. They are not newly recorded humans, rigged body performances or generated cinematic footage. Families retain the photographed celebration poses in the scenic layer.
- On phones, memory/gallery/venue/blessing cards are sequenced one at a time. The Next chapter control advances through those cards before moving to the next scene. Wardrobe disclosures, lightbox and guestbook remain live controls.
- English, Gujarati and Both modes are retained. Inactive/invisible content is inert. Live reduced-motion changes restore the original reading layout and preserve the current chapter; no video or paid generation service is required for this stage.

`story-direction.mjs` contains the original deterministic camera and cast math. `directed-story.mjs` owns the shared viewport and card interaction. `directed-story.css` composes the full-screen stage. `assets/directed/prompts.json` records all new built-in image edits, reference files and generated PNG names. Only WebP format conversion was done after generation.

The previously requested Higgsfield film/frame production remains separate and pending approved source footage; see `CINEMATIC-FRAMES.md`. Existing complete scene photographs remain fallbacks if layered media cannot decode.

## Verification

Run `npm run check`, `npm test`, `npm run build`. Tests cover chapter order, anchors, cross-scene subject continuity, reverse motion, card order and the Haldi handoff. Browser checks cover all twelve scene states, the six layered functions, language modes, phone/landscape layouts, idle/reverse motion, reduced-motion restoration, gallery, wardrobe and guestbook controls.

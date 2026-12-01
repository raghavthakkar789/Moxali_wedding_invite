# Current presentation direction

The site has been remade as a photographic, editorial invitation. The cartoon stage and aggressive scene effects were rejected. They are no longer imported or included in the static build.

The site now uses the approved realistic fictional still artwork, natural scrolling, careful portrait crops, generous ivory panels, deep emerald family and schedule sections, sapphire Sangeet, and a ruby wedding chapter. Small camera shifts follow scrolling; faces and bodies are not warped or articulated. There are no video clips or subscription requirements.

The story order, Gujarati copy, Moxali and Meet names, dates, venues, wardrobe guidance, demo gallery, blessings form and optional music remain. Detailed character animation is a future design discussion rather than a claim about this visual remake.

Active design files are `invitation.css`, `editorial-story.mjs`, `index.html` and `app.mjs`. Build using `npm run build`; only the current runtime is copied to `dist/`.

## CGI effects pass

`cinematic-effects.mjs` renders actual curved petal meshes with perspective and normal-based lighting, plus a screen-space atmospheric-light and lens-glow pass. The effects follow one reversible scroll phase and stay inside visible photographic panels. Gentle pointer response moves the photographic camera without changing the subjects' anatomy. Dialogs and reduced motion hide the overlay; unavailable or lost WebGL leaves the normal site usable. This is scene-level CGI around still portraits, not rigged 3D humans or facial animation.

## Connected opening sequence

The invitation's first four chapters now share a scroll-controlled haveli opening. Photographic carved doors rotate on CSS 3D hinges, a live invitation comes forward, and its framed image expands into a separate background/couple meetup scene. The new assets and original prompts are local under `assets/opening/`. See `OPENING-SEQUENCE.md` for the timeline, selected 3D objects, source provenance, fallbacks and validation. No video is used. Later story/event chapters keep the editorial presentation.

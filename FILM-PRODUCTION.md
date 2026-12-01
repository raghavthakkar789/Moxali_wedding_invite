# Moxali & Meet — cinematic film handoff

## Current status

The cinematic visual preview and video player are implemented. The moving ceremony film is **not complete**: all production `video` values in `film-manifest.mjs` are intentionally null. The current website uses newly generated photorealistic **still** keyframes with scroll-driven camera motion, object zoom and a turmeric lens overlay. Those previews must not be described as recorded wedding footage or completed character/family animation.

The connected Runway workspace cannot generate video on its current plan. The other connected video accounts have no usable generation credits. No subscription, trial or credit purchase was started. The user selected fictional generated footage once video access is enabled. To finish the moving scenes, enable a video-capable connected account; real footage is not the selected route. The fictional couple and family previews are not photographs of the user's real relatives or the named resorts.

## Approved flow and shot plan

The 16 existing chapters, English couple names, Gujarati copy, dates and venue labels remain. The first function now reads Mandvo and Ganesh Sthapna as requested. No year or exact times are invented.

| Shot | Action to film or generate | Camera / handoff |
| --- | --- | --- |
| Welcome | Moxali and Meet exchange a natural smile at the haveli | Gentle push through practical crystal candle reflections |
| Meetup | Sketchbook reveal, shared laugh at a friend's wedding | Foreground foliage passes the lens, camera moves with their eyelines |
| Journey | The couple walk together on the train platform | Smooth lateral tracking; real luggage and fabric motion |
| Memories | Laughing over chai while rain falls outside | Intimate two-shot, focus pull through rain-speckled glass |
| Forever | Quiet handhold and smile on the garden bench | Slow arc, warm sunset and natural cloth/hair movement |
| Mandvo / Ganesh Sthapna | Couple and distinct adult relatives share garlands, smiles and blessings | End on the right-foreground brass diya; website zooms into its flame |
| Sangeet Sandhya | Couple dance, family clap and join in | Begin with gold bokeh matching the flame, then reveal the dancing family |
| Haldi / Carnival | Family gently apply turmeric; couple laugh and play | A small playful turmeric splash approaches the lens; website fills the lens with paste |
| Lagna Samaroh | Couple exchange garlands; family clap and shower petals | Clear from the yellow lens cover into the ruby/gold mandap |
| Closing | Couple and family share a relaxed closing moment | Slow pull back through the decorated haveli |

Footage direction: natural adult anatomy, consistent faces/outfits, restrained real skin texture, candid expressions, believable hands, no face morphing, duplicated relatives, floating jewellery or synthetic beauty filters. Use deep emerald, ruby, midnight blue and warm gold with natural skin tones. Decor should feature clear cut glass, practical candlelight and realistic reflections. Keep scene space for the Gujarati overlays; do not bake any lettering into footage.

## Adding finished clips

1. Place approved local MP4/WebM files under `assets/film/` (or use durable same-origin hosting).
2. Set each matching `filmShots.<id>.video` path in `film-manifest.mjs`. Reading chapters may reuse an adjacent clip.
3. The player preloads only the current and next shots, keeps video paused, and seeks from normalized scroll position. It coalesces in-flight seeks to the latest requested frame, so rapid forward/reverse input is supported.
4. Use web-friendly 1080p H.264, fast-start metadata and frequent keyframes for responsive seeking. Deliver separate portrait compositions if both faces/family must remain together in phone framing; the current landscape preview pans its crop as the user scrolls.
5. Verify every cut, outfit handoff, phone composition, silent default and optional music. The site preserves the static photo fallback and natural reading layout for reduced motion.

The preview server supports correct video MIME types and HTTP byte ranges. A local four-second test clip verified paused seeking from 1s to 3s and back to 1s, and HTTP 206 responses with exact byte counts. The test clip is ignored under `test-results/` and is not production footage.

## Newly created visual assets

`assets/film/` contains the photorealistic couple reference and scene keyframes, plus the transparent `haldi-splash.webp` lens texture. All were created with the built-in image-generation tool. Full prompts and source references are recorded in `assets/film/prompts.json`; each entry describes a fictional visual, not a captured event. Existing hand-painted assets remain in the repository for history, but the film edition loads the new scene imagery.

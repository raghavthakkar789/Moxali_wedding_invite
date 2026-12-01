# Artwork and audio

The hand-painted scene assets were created with the built-in image generation tool for the Moxali and Meet portfolio invitation. They use the approved fictional adult characters and wardrobe references.

The existing English draft captions are kept outside the visible composition with CSS clipping; visible copy is live Gujarati HTML. The newer Mandva, Sangeet and Carnival artwork is text-free. WebP encoding preserves the full source compositions.

The gallery uses approved first-meeting, journey and commitment illustrations as fictional pre-wedding images.

The 64-second music loop is an original synthesized instrumental phrase, not a recording of an existing song. It plays only after the visitor explicitly starts it.

Noto fonts are distributed under the SIL Open Font License; see assets/fonts/OFL.txt.

## Updated event artwork prompts

### mandva

Use case: illustration-story. Create a NEW full-bleed landscape 3:2 artwork for a Gujarati Indian wedding invitation website. Reference1 is the exact SAME fair-skinned Indian ADULT couple Moxali age25 and Meet26, preserve their facial identity, natural adult proportions, Moxali's dark wavy hair and Meet's tousled short dark hair and light stubble. Reference2 style/costume craftsmanship only. Reference3 architectural mood, soft light Jaipur haveli backgrounds and painterly style. Soft Ghibli-inspired hand-painted 2D animation illustration with delicate lines, lush watercolor/gouache texture and elegant adult faces. Indian Mandva / Grah Shanti morning celebration. Moxali in premium ruby-red and emerald Patola silk sari with intricate traditional geometric woven designs, antique gold border, restrained gold and emerald jewellery, jasmine low bun. Meet ivory silk kurta with emerald embroidered koti sleeveless jacket, cream trousers, gold buttons. Couple smiling naturally seated together on veranda, refined flowers and traditional preparation details, no invented priest or ritual. Bright soft morning. Composition couple primarily right 60 percent, left has loosely painted pale garden space, full or three-quarter bodies, beautiful textile details. IMPORTANT NO TEXT, NO LETTERING, no labels, no website UI, no dates, no watermarks or logos. This is an original text-free scene used behind real HTML typography. Premium refined Indian wedding aesthetic, soft pastel background and richer outfit colours.

### sangeet

Use case: illustration-story. Create a NEW full-bleed landscape 3:2 artwork for a Gujarati Indian wedding invitation website. Reference1 is the exact SAME fair-skinned Indian ADULT couple Moxali age25 and Meet26, preserve their facial identity, natural adult proportions, Moxali's dark wavy hair and Meet's tousled short dark hair and light stubble. Reference2 style/costume craftsmanship only. Reference3 architectural mood, soft light Jaipur haveli backgrounds and painterly style. Soft Ghibli-inspired hand-painted 2D animation illustration with delicate lines, lush watercolor/gouache texture and elegant adult faces. Glitz and glam Sangeet evening at the garden haveli. Moxali in rich sapphire-blue silver embroidered blingy lehenga and sheer blue dupatta, long wavy hair and statement earrings. Meet in impeccably fitted BLACK TUXEDO, white dress shirt, black bowtie, black trousers and shoes, no camera, no traditional jacket. Couple in graceful dance pose holding hands, anatomically correct, warm fairy lights against airy powder-blue and lavender dusk, keep scene luminous not dark. Composition couple primarily right 60 percent, left has loosely painted pale garden space, full or three-quarter bodies, beautiful textile details. IMPORTANT NO TEXT, NO LETTERING, no labels, no website UI, no dates, no watermarks or logos. This is an original text-free scene used behind real HTML typography. Premium refined Indian wedding aesthetic, soft pastel background and richer outfit colours.

### carnival

Use case: illustration-story. Create a NEW full-bleed landscape 3:2 artwork for a Gujarati Indian wedding invitation website. Reference1 is the exact SAME fair-skinned Indian ADULT couple Moxali age25 and Meet26, preserve their facial identity, natural adult proportions, Moxali's dark wavy hair and Meet's tousled short dark hair and light stubble. Reference2 style/costume craftsmanship only. Reference3 architectural mood, soft light Jaipur haveli backgrounds and painterly style. Soft Ghibli-inspired hand-painted 2D animation illustration with delicate lines, lush watercolor/gouache texture and elegant adult faces. Pastel Haldi / Carnival morning celebration in a lush Indian resort garden with pale flowers, muted pastel bunting and soft light pavilion. Moxali in easy breezy pastel peach and powder-blue ombre lehenga with subtle botanical prints, light flowing dupatta, jasmine floral jewellery, hair half tied. Meet in light sage and cream pastel botanical printed kurta with ivory trousers, relaxed elegant stance. Couple laughing naturally together beside small floral setup, no dramatic splatters. Background bright warm ivory, soft green, powder blue. Composition couple primarily right 60 percent, left has loosely painted pale garden space, full or three-quarter bodies, beautiful textile details. IMPORTANT NO TEXT, NO LETTERING, no labels, no website UI, no dates, no watermarks or logos. This is an original text-free scene used behind real HTML typography. Premium refined Indian wedding aesthetic, soft pastel background and richer outfit colours.

## Scroll-animation layers

Eight transparent character layers and four clean background plates were generated from the approved scene images with the built-in image tool. They preserve the fictional couple, outfits and hand-painted art style. Transparent WebP encoding preserves the alpha channel. The runtime composes foreground, characters, scenery and light independently; full original scene images remain as loading/error and reduced-motion fallbacks.

### characters-wedding

Output: `assets/layers/characters-wedding.webp`

Source: `assets/images/couple.webp`

Use case: background-extraction. Edit target: the attached approved illustrated wedding scene. Create a production-ready TRANSPARENT PNG character foreground layer for independent parallax animation. Keep the exact wedding couple and all their crimson/gold and ivory/gold outfits, veil, turban, jewellery and hands. Full length, include their shoes and all skirt edges. Preserve the EXACT adult identities, fair Indian skin tones, expressions, fine hand-painted Ghibli-inspired style, outfit embroidery, proportions and relative poses from the image. Remove EVERY background element, sky, architecture, tree, garden, lettering and interface. Keep only the couple and the essential support prop explicitly requested. Genuinely transparent alpha outside the subjects, including between arms and bodies; no checkerboard painted into image, no opaque white rectangle, no halo, no text. Crop composition to the complete isolated couple with modest even transparent padding, minimal blank space, full hems and feet; portrait 4:5 or square canvas appropriate to their natural silhouette. No added scenery, no new people, no redesign of faces or clothing.

### characters-forever

Output: `assets/layers/characters-forever.webp`

Source: `assets/images/forever.webp`

Use case: background-extraction. Edit target: the attached approved illustrated wedding scene. Create a production-ready TRANSPARENT PNG character foreground layer for independent parallax animation. Keep the exact ruby/gold sari woman and ivory/emerald man holding hands, including the simple stone seat supporting their seated pose. Complete the lower garments and feet naturally, preserving their faces and intimate gesture. Preserve the EXACT adult identities, fair Indian skin tones, expressions, fine hand-painted Ghibli-inspired style, outfit embroidery, proportions and relative poses from the image. Remove EVERY background element, sky, architecture, tree, garden, lettering and interface. Keep only the couple and the essential support prop explicitly requested. Genuinely transparent alpha outside the subjects, including between arms and bodies; no checkerboard painted into image, no opaque white rectangle, no halo, no text. Crop composition to the complete isolated couple with modest even transparent padding, minimal blank space, full hems and feet; portrait 4:5 or square canvas appropriate to their natural silhouette. No added scenery, no new people, no redesign of faces or clothing.

### characters-journey

Output: `assets/layers/characters-journey.webp`

Source: `assets/images/journey.webp`

Use case: background-extraction. Edit target: the attached approved illustrated wedding scene. Create a production-ready TRANSPARENT PNG character foreground layer for independent parallax animation. Keep the exact coral/indigo woman and indigo/beige man, their sketchbook, camera and brown luggage. Full length, same identities, gestures and outfits. Preserve the EXACT adult identities, fair Indian skin tones, expressions, fine hand-painted Ghibli-inspired style, outfit embroidery, proportions and relative poses from the image. Remove EVERY background element, sky, architecture, tree, garden, lettering and interface. Keep only the couple and the essential support prop explicitly requested. Genuinely transparent alpha outside the subjects, including between arms and bodies; no checkerboard painted into image, no opaque white rectangle, no halo, no text. Crop composition to the complete isolated couple with modest even transparent padding, minimal blank space, full hems and feet; portrait 4:5 or square canvas appropriate to their natural silhouette. No added scenery, no new people, no redesign of faces or clothing.

### characters-meeting

Output: `assets/layers/characters-meeting.webp`

Source: `assets/images/first-meeting.webp`

Use case: background-extraction. Edit target: the attached approved illustrated wedding scene. Create a production-ready TRANSPARENT PNG character foreground layer for independent parallax animation. Keep the exact teal/magenta woman with sketchbook, aubergine/cream man with camera, and the small stone bench supporting her. Preserve their relative positions and gestures. Complete the lower hem and shoes naturally if needed. Preserve the EXACT adult identities, fair Indian skin tones, expressions, fine hand-painted Ghibli-inspired style, outfit embroidery, proportions and relative poses from the image. Remove EVERY background element, sky, architecture, tree, garden, lettering and interface. Keep only the couple and the essential support prop explicitly requested. Genuinely transparent alpha outside the subjects, including between arms and bodies; no checkerboard painted into image, no opaque white rectangle, no halo, no text. Crop composition to the complete isolated couple with modest even transparent padding, minimal blank space, full hems and feet; portrait 4:5 or square canvas appropriate to their natural silhouette. No added scenery, no new people, no redesign of faces or clothing.

### characters-mandva

Output: `assets/layers/characters-mandva.webp`

Source: `assets/images/mandva.webp`

Use case: background-extraction. Edit target: the attached approved illustrated wedding scene. Create a production-ready TRANSPARENT PNG character foreground layer for independent parallax animation. Keep the exact Patola ruby/emerald sari woman and ivory kurta/green koti man seated on the rug with cushions. Include their seat cushions and the small rug immediately beneath them, not the other ritual bowls or surrounding garden. Preserve their full garments and expressions. Preserve the EXACT adult identities, fair Indian skin tones, expressions, fine hand-painted Ghibli-inspired style, outfit embroidery, proportions and relative poses from the image. Remove EVERY background element, sky, architecture, tree, garden, lettering and interface. Keep only the couple and the essential support prop explicitly requested. Genuinely transparent alpha outside the subjects, including between arms and bodies; no checkerboard painted into image, no opaque white rectangle, no halo, no text. Crop composition to the complete isolated couple with modest even transparent padding, minimal blank space, full hems and feet; portrait 4:5 or square canvas appropriate to their natural silhouette. No added scenery, no new people, no redesign of faces or clothing.

### characters-closing

Output: `assets/layers/characters-closing.webp`

Source: `assets/images/closing.webp`

Use case: background-extraction. Edit target: the attached approved illustrated wedding scene. Create a production-ready TRANSPARENT PNG character foreground layer for independent parallax animation. Keep the exact amethyst/plum lehenga woman and midnight-teal achkan man walking together holding hands. Full length, complete garments and shoes. Preserve their adult identities and natural smile. Preserve the EXACT adult identities, fair Indian skin tones, expressions, fine hand-painted Ghibli-inspired style, outfit embroidery, proportions and relative poses from the image. Remove EVERY background element, sky, architecture, tree, garden, lettering and interface. Keep only the couple and the essential support prop explicitly requested. Genuinely transparent alpha outside the subjects, including between arms and bodies; no checkerboard painted into image, no opaque white rectangle, no halo, no text. Crop composition to the complete isolated couple with modest even transparent padding, minimal blank space, full hems and feet; portrait 4:5 or square canvas appropriate to their natural silhouette. No added scenery, no new people, no redesign of faces or clothing.

### background-day

Output: `assets/layers/background-day.webp`

Source: `assets/images/mandva.webp`

Use case: precise-object-edit. Edit target: the attached approved illustrated wedding scene. Create a production background plate for independent scroll parallax. Remove ALL people, ALL foreground ritual bowls, carpet and seat cushions, producing a clean empty garden-veranda background plate. Preserve the light Jaipur sandstone arches, flowering tree, distant pavilion, pale garden and high-key morning light. Fill the former subject area with natural pale sandstone courtyard floor and garden. No shadows shaped like people. Preserve original Ghibli-inspired soft hand-painted watercolor/gouache style, warm ivory and pastel palette, architectural detail and delicate light. Landscape 3:2, image fills entire canvas edge to edge, no transparency. NO humans, NO lettering, NO UI, NO watermarks. This should look like the same illustrated location after the couple stepped out of frame.

### characters-sangeet

Output: `assets/layers/characters-sangeet.webp`

Source: `assets/images/sangeet.webp`

Use case: background-extraction. Edit target: the attached approved illustrated wedding scene. Create a production-ready TRANSPARENT PNG character foreground layer for independent parallax animation. Keep the exact sapphire/silver lehenga woman and BLACK TUXEDO man dancing with joined hands raised. Full length, include full skirt, both shoes, natural hands. Preserve all faces, jewellery, anatomy and pose. Preserve the EXACT adult identities, fair Indian skin tones, expressions, fine hand-painted Ghibli-inspired style, outfit embroidery, proportions and relative poses from the image. Remove EVERY background element, sky, architecture, tree, garden, lettering and interface. Keep only the couple and the essential support prop explicitly requested. Genuinely transparent alpha outside the subjects, including between arms and bodies; no checkerboard painted into image, no opaque white rectangle, no halo, no text. Crop composition to the complete isolated couple with modest even transparent padding, minimal blank space, full hems and feet; portrait 4:5 or square canvas appropriate to their natural silhouette. No added scenery, no new people, no redesign of faces or clothing.

### background-sunset

Output: `assets/layers/background-sunset.webp`

Source: `assets/images/forever.webp`

Use case: precise-object-edit. Edit target: the attached approved illustrated wedding scene. Create a production background plate for independent scroll parallax. Remove ALL people and ALL lettering/UI, yielding a clean empty Jaipur garden background plate with the flowering tree on the right, distant haveli pavilion, pale warm apricot sunset and simple stone seating. Preserve the hand-painted style. Natural empty courtyard and garden across full width. No text or person-shaped shadows. Preserve original Ghibli-inspired soft hand-painted watercolor/gouache style, warm ivory and pastel palette, architectural detail and delicate light. Landscape 3:2, image fills entire canvas edge to edge, no transparency. NO humans, NO lettering, NO UI, NO watermarks. This should look like the same illustrated location after the couple stepped out of frame.

### characters-carnival

Output: `assets/layers/characters-carnival.webp`

Source: `assets/images/carnival.webp`

Use case: background-extraction. Edit target: the attached approved illustrated wedding scene. Create a production-ready TRANSPARENT PNG character foreground layer for independent parallax animation. Keep the exact pastel peach/blue ombre woman and sage printed kurta man smiling together. Full length, include complete hems and shoes. Preserve outfits, faces, jewellery and pose. Preserve the EXACT adult identities, fair Indian skin tones, expressions, fine hand-painted Ghibli-inspired style, outfit embroidery, proportions and relative poses from the image. Remove EVERY background element, sky, architecture, tree, garden, lettering and interface. Keep only the couple and the essential support prop explicitly requested. Genuinely transparent alpha outside the subjects, including between arms and bodies; no checkerboard painted into image, no opaque white rectangle, no halo, no text. Crop composition to the complete isolated couple with modest even transparent padding, minimal blank space, full hems and feet; portrait 4:5 or square canvas appropriate to their natural silhouette. No added scenery, no new people, no redesign of faces or clothing.

### background-evening

Output: `assets/layers/background-evening.webp`

Source: `assets/images/sangeet.webp`

Use case: precise-object-edit. Edit target: the attached approved illustrated wedding scene. Create a production background plate for independent scroll parallax. Remove ALL people, producing a clean empty garden courtyard background plate. Keep the pale haveli arches, warm lantern strings, flowers and luminous soft powder-blue/lavender dusk. Replace subject area with matching garden and pale paving. Keep this light and airy, not near-black. No shadows shaped like people. Preserve original Ghibli-inspired soft hand-painted watercolor/gouache style, warm ivory and pastel palette, architectural detail and delicate light. Landscape 3:2, image fills entire canvas edge to edge, no transparency. NO humans, NO lettering, NO UI, NO watermarks. This should look like the same illustrated location after the couple stepped out of frame.

### background-journey

Output: `assets/layers/background-journey.webp`

Source: `assets/images/journey.webp`

Use case: precise-object-edit. Edit target: the attached approved illustrated wedding scene. Create a production background plate for independent scroll parallax. Remove ALL people, ALL lettering/UI, postcard/ticket overlays and luggage. Keep the pale blue/cream Indian train, empty platform, pale sandstone arches, green landscape and soft morning light. Replace subject area seamlessly with platform floor and train. Full-bleed text-free scene; no person-shaped shadows. Preserve original Ghibli-inspired soft hand-painted watercolor/gouache style, warm ivory and pastel palette, architectural detail and delicate light. Landscape 3:2, image fills entire canvas edge to edge, no transparency. NO humans, NO lettering, NO UI, NO watermarks. This should look like the same illustrated location after the couple stepped out of frame.


## Character motion revision

Four new pose sheets were generated with the built-in image-generation tool using the approved local transparent character artwork as identity and wardrobe references. Only cell extraction, foot-baseline alignment, padding and WebP encoding were used for runtime asset preparation. Each output is 2048×1280 RGBA, with four 512×640 cells per row; Moxali is on the top row and Meet on the bottom. The first three cells form a stride/gesture sequence; the fourth is a standing or greeting pose. Generated source PNGs remain in the local generated-images folder. No Garba Experience artwork, characters or music was copied.

- `assets/motion/meeting.webp`: teal/gold lehenga with magenta dupatta and sketchbook; burgundy/ivory kurta-koti with camera.
- `assets/motion/wedding.webp`: original ruby/gold royal lehenga and ivory/gold sherwani, red turban; final poses greet with namaste.
- `assets/motion/dance.webp`: sapphire/silver Sangeet lehenga and black tuxedo; three independent dance gestures plus a relaxed pose.
- `assets/motion/travel.webp`: orange/blue travel outfit with sketchbook and navy kurta with camera and travel bag.

The gate ornament is a small native SVG using the existing paper, sage, peach and gold palette, drawn as arch lines and botanical motifs. It has no third-party imagery or type. All displayed invitation lettering remains live HTML.

### Pose-sheet prompt set

Shared production specification: use the exact referenced adult fictional couple, Moxali25 and Meet26, preserving fair Indian skin, faces, hair, natural adult proportions, detailed soft hand-painted anime rendering and approved costumes. Four equal columns by two equal rows on genuine transparent alpha; top row only Moxali, bottom only Meet. Full body, complete hems and feet, consistent head scale and foot baseline, generous gaps between cells, no overlapping figures. No background, floor, shadows, gridlines, labels, lettering or extra people. Landscape3:2.

**Meeting reference:** `assets/layers/characters-meeting.webp`. Moxali in the exact deep teal/gold embroidered lehenga, magenta dupatta, jasmine in long wavy hair, holding a sketchbook. Three walking poses facing three-quarter right (left foot, passing, right foot), then standing greeting. Meet in burgundy/gold embroidered koti over ivory kurta, cream trousers, brown shoes and chest camera. Three walking poses facing three-quarter left, then standing greeting.

**Wedding reference:** `assets/layers/characters-wedding.webp`. Moxali in ruby/antique-gold embroidered lehenga, gold dupatta, red veil, emerald/gold jewellery and jasmine. Meet in ivory/gold sherwani, red/gold stole, red turban with emerald brooch, cream trousers and gold shoes. Each has three gentle regal walking strides facing three-quarter right and one standing namaste. No comical running or exaggerated anatomy.

**Dance reference:** `assets/layers/characters-sangeet.webp`. Moxali in sapphire/silver embroidered lehenga and sheer blue dupatta, wavy hair, jasmine and silver jewellery. Three poses: left dance step and skirt swish; upright half-turn with one arm raised; right step and opposite skirt swish; final relaxed standing smile. Meet in fitted black tuxedo, white shirt, black bowtie, black trousers and shoes. Three corresponding dance steps/leading gestures, then relaxed smile. Do not connect the people.

**Travel reference:** `assets/layers/characters-journey.webp`. Moxali in coral-orange embroidered kurta, blue/gold dupatta, cream skirt with blue floral hem, gold flats and green sketchbook. Meet in navy kurta, cream trousers, brown shoes, camera strap and brown leather bag. Each has three walking strides facing three-quarter right (left foot, passing, right foot), then standing smile. All bag/dupatta/hem silhouettes remain inside their own cells.

## Groom name correction

The groom is **Meet**, and the live invitation, opening seal, favicon, metadata and character labels use **Moxali & Meet / M&M**. The original full-scene illustrations `assets/images/opening.webp`, `couple.webp`, `closing.webp` and `memories.webp` were corrected with the built-in image tool, preserving their original composition and dimensions.

Prompt specification: precise text correction on the attached existing illustration; set the groom's name to “Meet” (uppercase “MEET” where the caption is uppercase), the couple signature to “Moxali & Meet”, and the printed invitation monogram to “M·M”. Match existing typography, ink color and size; preserve all other wording, faces, clothes, scenery, colors, image bounds and painterly texture. No redesign, new border or watermark. Export the four corrected images back to their original WebP paths.


## Photographic reference and coded scene edition

The fictional photorealistic still images under `assets/film/` remain gallery, memory-card, social-preview and reduced-motion artwork. They are not moving footage. All eleven outputs and prompts are listed in `assets/film/prompts.json`.

The retired cartoon stage used original SVG geometry in `coded-art.mjs`. It is no longer loaded by the live site or included in its build. It includes shaded adult character designs with independent head, shoulder, elbow, leg, skirt and dupatta transforms; six fictional relatives; Jaipur-inspired arches and jaali patterns; a Ganesh altar, marigolds, crystal lanterns, ritual fire, train and garden elements. Gradients, embroidery patterns, glass highlights and scroll-driven lighting give the stage depth. The couple and family are stylized vector designs rather than photorealistic replicas of the old still references.

The current photographic redesign uses the realistic still artwork directly, with intact human proportions and small camera transforms in `editorial-story.mjs`. `invitation.css` defines the new editorial presentation. No video, character warping or subscription is used. See `FILM-PRODUCTION.md` for the current direction.

## Layered haveli opening

Six new built-in image-generation assets live under `assets/opening/`: empty haveli court, carved double-door texture, transparent architectural foreground in landscape and portrait formats, clean meetup background, and a transparent realistic Moxali/Meet group with supporting seat. All editing references were the previously approved fictional local meetup artwork. Full prompts and generated source filenames are recorded in `assets/opening/prompts.json` and `sources.json`. Images were only converted to WebP after generation; no programmatic repainting or background removal was used.

The architecture, doors, live paper and framed-image camera path are assembled in code. The realistic people retain their photographic pose while the subject layer moves independently of the background. No reference-reel artwork, watermark or video was embedded.

## Reference-directed story layers

Twelve new realistic layers were generated as edits of our approved fictional images, saved under `assets/directed/`. For journey, forever, Mandvo, Sangeet, Haldi and wedding, one plate removes the central couple while retaining scenery and any family, and one transparent cutout preserves the couple's natural faces, pose, clothing and held/supporting objects. Prompts and original generated source PNG names are recorded in `assets/directed/prompts.json`. They are photographic pose layers, not frame-by-frame human performance. No Garba Experience artwork, music, logos or runtime code is reused.

# Moxali & Meet cinematic invitation

Seven Seedance 2.5 performances replace the moving photographic cutouts: a 12-second haveli/invitation/meetup opening and six 8-second scenes for the railway journey, garden commitment, Mandvo, Sangeet, Haldi and wedding. The original bilingual story and fixed event information are preserved. Memories, schedule, venues, gallery, blessings and closing remain readable interactive chapters.

## Playback

The public site loads WebP images, not video files. Native scroll selects individual frames on canvas at 24 authored frames per second, forwards and backwards. A bounded decode window loads only the current area of a scene; inactive scenes release their decoded images. Dedicated 720 × 1280 portrait compositions serve phones; desktop frames are 1280px wide. Each portrait combines a wider sharp action area with a softly extended background from the same frame so both people remain visible. Source selection updates when the device rotates or changes viewport size. The generated 1080p source masters remain outside the public website.

The opening unlocks after the invitation button is pressed. A skip link goes directly to event details. Reduced-motion visitors get the original reading layout. Gallery, wardrobe disclosures, language switch and optional music remain functional. Map/calendar controls and blessings submission remain demo interactions.

## Direction and transitions

The opening uses hinged haveli doors, a blank invitation surface with separately rendered crisp names/dates, and a push into the meetup photograph. Mandvo approaches the brass diya before the next scene dissolves in. Sangeet includes a real turn and family clapping. Haldi ends with a golden splash, concealing the cut to the wedding garland exchange. Scene text is separate from the imagery and uses native English and Gujarati type.

Motion is generated footage converted into still frames, rather than skeletal 3D rigs. This improves body performance but retains generation limitations, particularly hands and face consistency. The individual shots have been inspected as frame contact sheets; client review of the whole scroll experience is still appropriate.

## Rebuilding frame catalog

Run `node scripts/catalog-frames.mjs` after extracting/replacing any scene frames. Both desktop and mobile directories must have the same sequence count. `npm test` checks that every referenced asset is included; `npm run build` copies the frame assets to the static bundle.

Generation allocation for this pass: 192 credits for the opening + 6 × 128 credits = 960 credits. Verified remaining balance after generation: 840 credits. Production job IDs and prompts are recorded outside the website in `output/motion-test/production-seedance.json` in the parent project.

## Existing-footage mobile pass

Reused the user-created Higgsfield montage `395cfb3d-949b-4e41-b38f-d9c0f059090e` without any generation, paid editing, upscaling or reframe API calls. The retrieved film is 5.05 seconds at 1920 × 1080, not the 100 seconds requested in its prompt. It supplies the celebration overview, the tea memory and the wide closing view. The longer existing opening and event shots preserve the main performances. No new Higgsfield credits were spent on this pass.

`scripts/prepare-mobile-media.py` locally creates portrait artwork from the existing frame assets using authored focal paths. It preserves character proportions, follows the opening camera and diya close-up, and feathers the sharp composition into a background derived from that frame. It does not synthesize missing scene content.

The following scene preloads before a dissolve. Its first motion begins during the dissolve and continues from the same position when it becomes the current chapter. Phone stages follow the dynamic viewport and respect the bottom safe area.

## Printed-card registration

The welcome text is transparent ink on the photographed invitation, rather than a separate HTML card. Existing opening frames 49–191 were measured for paper boundaries. A per-frame plane transform follows the paper using the actual canvas frame callback, including the authored portrait crop. It does not run ahead of unloaded frames. The measured projection is covered by corner mapping, reversibility and mobile registration tests. The celebration introduction has no separate green panel or backdrop blur.

# Moxali & Meet cinematic invitation

Seven Seedance 2.5 performances replace the moving photographic cutouts: a 12-second haveli/invitation/meetup opening and six 8-second scenes for the railway journey, garden commitment, Mandvo, Sangeet, Haldi and wedding. The original bilingual story and fixed event information are preserved. Memories, schedule, venues, gallery, blessings and closing remain readable interactive chapters.

## Playback

The public site loads WebP images, not video files. Native scroll selects individual frames on canvas at 24 authored frames per second, forwards and backwards. A bounded decode window loads only the current area of a scene; inactive scenes release their decoded images. Smaller 720px frames serve mobile devices and data-saving connections; desktop frames are 1280px wide. The generated 1080p source masters remain outside the public website.

The opening unlocks after the invitation button is pressed. A skip link goes directly to event details. Reduced-motion visitors get the original reading layout. Gallery, wardrobe disclosures, language switch and optional music remain functional. Map/calendar controls and blessings submission remain demo interactions.

## Direction and transitions

The opening uses hinged haveli doors, a blank invitation surface with separately rendered crisp names/dates, and a push into the meetup photograph. Mandvo approaches the brass diya before the next scene dissolves in. Sangeet includes a real turn and family clapping. Haldi ends with a golden splash, concealing the cut to the wedding garland exchange. Scene text is separate from the imagery and uses native English and Gujarati type.

Motion is generated footage converted into still frames, rather than skeletal 3D rigs. This improves body performance but retains generation limitations, particularly hands and face consistency. The individual shots have been inspected as frame contact sheets; client review of the whole scroll experience is still appropriate.

## Rebuilding frame catalog

Run `node scripts/catalog-frames.mjs` after extracting/replacing any scene frames. Both desktop and mobile directories must have the same sequence count. `npm test` checks that every referenced asset is included; `npm run build` copies the frame assets to the static bundle.

Generation allocation for this pass: 192 credits for the opening + 6 × 128 credits = 960 credits. Verified remaining balance after generation: 840 credits. Production job IDs and prompts are recorded outside the website in `output/motion-test/production-seedance.json` in the parent project.

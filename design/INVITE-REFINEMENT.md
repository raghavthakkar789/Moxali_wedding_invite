# Connected invitation refinement

The street is now the start of the sticky camera stage, rather than a separate cover page. Opening lettering fades during the approach to the doors. The existing camera timeline and generated ceremony loops remain unchanged.

Each ceremony retains full-screen cover framing matching the corridor. Headings, dates, descriptions and original dress guidance sit over a soft lower gradient. The heading position uses the measured detail height so wrapped copy stays separated without resizing the video. All four events were checked again at 320×640, 390×844 and 1440×900: full-screen media, 18–22px text separation, no horizontal overflow, and advancing native playback during the hold.

The seven existing guest sections are preserved as actual interactive nodes within the garden after the walkthrough: story, family invitation, celebrations/outfits/calendar, gallery, photo studio, blessings, and venues. The menu and feature-room dialogs have been removed; the original wardrobe and photo dialogs remain available.

No additional Higgsfield generations or credits were used for this refinement.

Validation: all four events checked at 320×640, 390×844 and 1440×900; the narrowest layout rechecked after correcting wrapped-heading spacing. No horizontal overflow. Native event playback advanced during a camera hold. Outfit dialog opened; garden retains upload control and original blessing form. npm test (19 files), npm run check, npm run build and git diff --check passed.

Latest refinement: event headings and the large gradient were replaced with a compact bottom label. The event date/venue/period fades in over the first 12% of its scroll hold; the description follows at 15–33%, and both outfit details at 40–60%. All fade away over the final 12% before resuming the passage. Full-screen video geometry and playback remain intact. Browser checks across all four events and the three viewport sizes show 93–109px mobile label heights, no overflow, and full viewport video dimensions. No generation credits used.

Framing refinement: all main footage, live ceremony loops and fallback posters now fit their complete native frame, removing cover enlargement and the wall-specific crop. A low-resolution canvas extends the currently playing/seeking frame as a blurred atmospheric backdrop to fill differing screen proportions. Native video frame callbacks keep this backdrop synchronized without a second video decoder. A subtle warmer, lower-contrast pastel finish is applied to footage and event thumbnails; this is a presentation treatment, not regenerated character animation. Mobile 320/390 and desktop 1440 browser checks confirmed fitted footage, moving loops, synchronized backdrop and no label overflow. No generation credits spent.

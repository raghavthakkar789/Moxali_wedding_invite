# Approved pastel wedding invite — 298 credits

The active invite keeps the restored cover, native-scroll storyline, menu, pause control and seven original guest-tool dialogs. It now uses inspected pastel illustrated footage generated through Higgsfield, with more grandparents, parents, siblings and children participating. Mandvo and Haldi are indoors; Sangeet and the wedding are in outdoor courtyards/gardens.

The prompt was written before generation: `design/PASTEL-300-PROMPT.txt`. The exact submitted reference-aware prompt is in `design/PASTEL-300-SUBMITTED.txt`. The user approved the reference transfers. The complete ledger records a 210-credit master, four 15-credit native ceremony loops and one 28-credit wall loop: 298 credits against the 300-credit cap. The account balance changed from 502 to 204. There were no extra paid attempts.

## Matching motion and mobile framing

`living-event-math.mjs` uses inspected master frames at 6.2, 14, 21 and 27.7 seconds for the four viewing holds. During each hold a new six-second generated loop keeps ceremony participants moving while the base camera remains fixed. The loops use the master frame as both their start and end reference. No reversed playback or frame-by-frame software stabilization is used. Sampled upper-background phase-correlation measurements found zero translation in all four loops; this is a sampled check, not a guarantee that every generated pixel is rigid.

Domestic passages continue slowly through the same illustrated master rather than showing the previous unrelated flower and lamp stills. The family-wall reading span uses a four-second fixed-camera loop. The master contains soft generated illustrated transitions and ends with the wedding family in the garden; it is not a mathematically exact one-take 3D camera path.

The phone layout uses portrait artwork, shorter-screen typography, touch-size controls and stable small-viewport dimensions. Desktop wall framing shifts upward so the photo and logo remain visible, with a smaller single-line caption below them. Reduced-motion visitors receive matching static posters without loading motion files.

## Authentic picture wall

The generated master initially invented separate portraits. The actual supplied couple photograph is now in the left carved frame and the exact official wedding logo in the right. A local crop removes the surrounding social-media interface. The authentic pixels are composited into the original physical openings throughout the camera approach. A single constant registration aligns the generated wall loop to the master; its frame contents are restored from the authentic assets. No floating HTML picture cards are mounted. Supporting family portraits elsewhere are fictional illustration details, not photographs supplied by the user.

## Preserved tools

Menu dialogs retain the existing story, family invitation, event details, outfit guides, calendars, directions, gallery, photo studio and blessing form. Original controls keep their nodes and listeners. Actual couple photographs and wedding data are unchanged. Event-card thumbnails and the cover use the new matching illustration. The pastel sheet is `pastel-300.css`.

A rollback copy of the pre-render source files is saved under `design/backups/pre-pastel-300/`. Older generated media are retained but are no longer mounted in the active journey. `assets/pastel-300/provenance.json` records the active files and job IDs.

Rebuild delivery encodes with `scripts/encode-pastel-300.mjs` and an inspected source manifest. Local picture-frame reconstruction uses the supporting Pillow/numpy scripts; serving the invite needs neither library. Run `npm test`, `npm run check` and `npm run build` for application verification.

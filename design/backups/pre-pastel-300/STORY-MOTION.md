# Integrated wedding-home film

The active camera source is one 24.08-second Higgsfield MAGI-2 render, job `306b67ee-fced-48fd-8d9b-4c29866b30c0`. It cost 60 credits within the authorized 62-credit cap. An earlier failed attempt was refunded. Full provenance and the source URL are in `assets/story-film/integrated-provenance.json`.

The film starts at the haveli doors, enters the chai/radio room, passes the Mandvo ceremony, family-photo corridor, Sangeet, flower console, Haldi, lamp corner and wedding mandap, then ends in the night garden. The household objects are part of the generated footage itself. There are no separate home image/video layers, floating alcoves, projected props or shaded threshold overlay in the player.

The source still contains brief AI-generated dissolves between some spaces. It is not a perfectly geometric single-take camera path. No extra black transitions are added by the application. The generated Haldi room shows male family members; the real invitation details and couple photographs remain unchanged in the garden.

## Scroll and living ceremonies

`living-event-math.mjs` maps native scrolling to inspected source timestamps and reserves broad reading spans for each ceremony. During those spans, a full-frame native excerpt from the same master plays. These short excerpts are stabilized against their first frame and played forward/backward in a loop, preserving local people motion without repeatedly advancing the camera. This is a budget-constrained loop treatment, not a newly generated longer ceremony recording.

The base camera holds at the matching source frame during each viewing span. Backward scrolling retraces the same camera timeline. Only the active loop plays, and it pauses when the stage is offscreen, a tool dialog is open, or the tab is hidden. Reduced-motion mode loads neither film player.

## Garden and guest features

After the film, the garden retains the original story, families, celebrations, gallery, photo studio, blessings and venue sections. Existing controls and their listeners remain bound to their original nodes. The menu and motion-pause button remain removed. Wardrobe, photo-viewer and camera dialogs remain available for their specific functions.

## Rebuilding delivery media

Download the completed source from its recorded URL. Save a JSON array of the inspected `{id,start,end}` ceremony windows; the current values are recorded under `viewing_segments` in the provenance file. Run `node scripts/encode-integrated-walk.mjs /path/to/source.mp4 /path/to/segments.json` to rebuild the mobile/desktop master encodes, poster and stabilized ceremony loops. Use `--loops-only` to preserve the master encodes. FFmpeg with libvidstab is needed for rebuilding, not for serving the invitation.

# Meet & Moxali — illustrated wedding invitation

A mobile-first static invitation: street and haveli entrance → continuous scroll-controlled wedding walkthrough → six compact guest sections in the garden. The supplied photograph and official logo are inside the moving picture wall. Sangeet uses a disco setting and Glitz & Glam outfits. No generation service is called by the website.

The garden contains our story, family invitation, real photographs, an on-device photo studio, a demo blessing board and venue links. The separate Celebrations section is intentionally absent. The walkthrough keeps the event dates and dress-code labels, without narrative captions between events.

## Run and verify

Node.js 18 or newer; no package installation is required.

```sh
npm start
npm test
npm run check
npm run build
npm run preview
```

- Source preview: `http://127.0.0.1:4173/`.
- Built preview: `http://127.0.0.1:4174/` after `npm run build`.
- If a port is busy: `PORT=4175 npm start`.
- Deploy only **`dist/`**. Do not upload the repository, `.git/`, docs or tests.

The build copies only the 69 public files in `site-files.json`, and fails before replacing an existing build if a file is missing, a path is unsafe or a file exceeds 25 MiB. No old animation engines, historical media or development backups enter the build.

## Main files

- `app.mjs`: startup, gallery lightbox and music controls.
- `guest-controls.mjs`: photo-studio dialog and the live guest controls, created once.
- `palace-invitation.mjs`: the current invitation and garden content.
- `house-journey.mjs`: scroll playback, decoded-frame scene handoff and date/dress labels.
- `living-event-math.mjs` / `scroll-video.mjs`: the approved timeline and video seek queue.
- `site.css`: the single stylesheet for the current illustration, mobile layout and guest tools.
- `content.mjs`, `wardrobe-plan.mjs`, `event-config.mjs`: original wedding copy, outfit text, confirmed year and map links.
- `guest-features.mjs`: visit-only blessing board and gallery scrolling.
- `photo-booth.mjs`, `face-effects.mjs`, `wedding-art.mjs`: local camera/upload, occasion artwork, optional face effects and PNG export.
- `couple-photos.mjs`: supplied photographs with the original presentation crops.
- `assets/illustrated-invite/`: final portrait/landscape masters, event loops, fallback posters and current lotus ornament.
- `assets/vendor/face/`: optional local inference runtime/model and its license.
- `docs/media-provenance.json`: generation and editing provenance; never included in the public build.

English is the active presentation. Original Gujarati copy and translation data are retained where the guest tools use them. The existing supplied MP3 remains behind the music toggle; no music-service requests are made.

## Hosting and client presentation

See [DEPLOYMENT.md](DEPLOYMENT.md) for free Cloudflare Pages and Netlify Drop options. `netlify.toml` is ready for Git-based Netlify builds; manual drag-and-drop uploads use the already-built `dist/` folder.

Camera access needs HTTPS on a public site. These hosts supply HTTPS. Guest photographs remain on the device. The blessing board is a **demo**: notes are visible only during that visit and are not sent to a server or saved after reload. No backend or RSVP service is present.

## Cleanup and recovery

The working tree contains only the current application, active tests, deployment tooling and retained media. The removed historical versions and development backups have a recovery archive at `/tmp/moxali-pre-cleanup-20261224.tar` on the development machine. Copy it elsewhere if long-term retention is needed; `/tmp` is temporary.

Git history is unchanged and still contains earlier large binaries. Only the working tree and deployment payload were cleaned; no history rewrite or force push was performed. See [docs/CLEANUP.md](docs/CLEANUP.md) for measurements and verification.

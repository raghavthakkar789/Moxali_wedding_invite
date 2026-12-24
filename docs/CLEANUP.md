# Repository cleanup

The current application and public upload folder were audited and cleaned without changing the approved invitation design, footage, timings, photographs, music or guest features.

## Results

- Assets: **805,638,790 → 97,764,102 bytes** (about **88% less**).
- Deployment: approximately **806 MB → 98 MB**, now **69 public files**.
- The largest public file is the portrait camera master: **23.29 MiB**, within Cloudflare Pages' 25 MiB per-file cap.
- Styles: 14 layered stylesheets became one readable `site.css`. Removed 1,424 unreachable selectors and 413 fully overridden declarations. The original declarations totalled 202,858 bytes; the simplified stylesheet was 85,436 bytes before readable formatting.
- Removed earlier coded/SVG cinematic engines, frame-sequence renderers, unused videos/images/sprites, the hidden unreachable wardrobe dialog and illustrations, one-off generation scripts, obsolete engine tests, historical design backups and old production documentation.
- Startup now creates the real guest controls once instead of constructing and discarding previous invitation editions. The used video decoder is isolated in `scroll-video.mjs`.
- The build copies only `site-files.json`. Unlisted assets, docs, development tools and private folders cannot leak into the upload folder through a recursive asset copy.
- Preserved both camera variants, every live ceremony loop/fallback poster, real photographs, the original logo, supplied MP3, fonts and licenses, and the optional local face model and WASM variants.

## Verification

`npm test`, `npm run check` and `npm run build` passed. Tests cover current content, date/outfit data, decoder seek coalescing, timeline holds, byte-range handling, English/export styling and deployment-manifest completeness/size limits.

The actual build was served at a nested `/dist/` path and tested in the browser, demonstrating relative asset paths work without a domain-root assumption. All 69 public files returned HTTP 200 with valid JS and WASM content types. Verified camera-scene playback, gallery lightbox/navigation, occasion selection, photo upload, PNG export, optional face-model initialization, music-file retention, demo blessing submission and reduced-motion posters.

Mobile and desktop section dimensions match the baseline exactly. Garden screenshot comparison differed only in the tiny animated music-bar icon. Hash comparison against the recovery archive confirmed **every retained asset is byte-for-byte unchanged**.

## Recovery and history

Recovery archive: `/tmp/moxali-pre-cleanup-20261224.tar`, approximately 941 MB. This archive lives outside the repository and is not included in deployment. `/tmp` is temporary; move the archive elsewhere if longer retention is desired.

Git history was **not** rewritten. `.git/` still occupies about 1.2 GB because previous commits include historical media. The working tree and `dist/` are clean; a future history rewrite would be a separate operation, not part of this cleanup.

No site was published and no new media-generation credits were used. Free-hosting instructions are in the root `DEPLOYMENT.md`.

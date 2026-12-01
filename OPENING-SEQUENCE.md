# Haveli doors → invitation → meetup

The first four authored story chapters now share one native sticky scroll region. The later journey, memories, event, gallery and guestbook sections retain their editorial layout and fixed details.

## Scene construction

- `assets/opening/haveli-court.webp`: empty architectural background plate.
- `carved-doors.webp`: photographic double-door texture on two independently hinged CSS 3D objects. Front/back surfaces, 28px edge thickness and raised brass handles provide depth.
- `foreground-arch.webp` / `foreground-arch-mobile.webp`: transparent carved-stone and bougainvillea foregrounds, including dedicated portrait art.
- The live Gujarati invitation is a CSS 3D paper object with front surface, physical-looking edges, gold moulding, readable text and a framed photographic window. Names and dates are live HTML.
- `meetup-background.webp`: reconstructed courtyard without people.
- `meetup-couple.webp`: transparent realistic couple/supporting seat layer derived from the approved fictional meetup image. People retain their photographic pose and proportions; they are not rigged humans and no independent limbs are animated.

The image-window rectangle grows from the invitation into the full viewport. The background and couple then travel at different rates. Doors, paper, arch, text states and camera position share one reversible scroll timeline. There are no playback clocks, video elements, video files or subscription dependencies in this opening. The cover button scrolls to the invitation hold; it does not run a separate door animation.

## Timeline

| Normalized scroll | Visual |
| --- | --- |
| 0–0.055 | Carved doors and couple names |
| 0.055–0.28 | Both leaves open around their outer hinges |
| 0.16–0.30 | Invitation comes forward through the portal |
| 0.30–0.425 | Couple invitation reading hold |
| 0.425–0.60 | Family blessing reading hold |
| 0.60–0.84 | Camera enters the invitation's framed meetup image |
| 0.84–1.00 | Layered realistic meetup, story copy and readable hold |

## Runtime and fallbacks

`opening-math.mjs` holds pure deterministic camera calculations. `opening-sequence.mjs` moves the original four sections into the stage, preserving their IDs, heading relationships and order. `opening-sequence.css` handles surfaces and composition. `editorial-story.mjs` samples the stage during native scroll. No animation library is required.

Reduced motion restores the four original sections to the normal document, including live preference changes. Inactive chapters are inert and hidden from assistive technology. Anchors into the opening map to appropriate timeline positions. The meetup falls back to the complete original photograph until both new layers decode, or if either layer fails. CSS 3D does not depend on the optional WebGL effects elsewhere on the site.

All new artwork was generated with the built-in image tool and saved locally. Prompt specifications are in `assets/opening/prompts.json`; original generated PNG names are in `assets/opening/sources.json`. Subject edits referenced `assets/film/meetup.webp`. No artwork or video was copied from the supplied reference reels.

## Validation

Run `npm run check`, `npm test`, and `npm run build`. Opening tests cover order, readable holds, continuous transitions, reversible values and exact framed-window expansion on phone/desktop sizes. Browser verification covers actual hinges, native scrolling, reverse/idle state, portrait/landscape text bounds, live reduced-motion switching, anchor restart, image failure fallback and existing site interactions.

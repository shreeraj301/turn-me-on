# Turn Me On | States review

16 December 2026 · Local branch `feat/states` · [Base on GitHub](https://github.com/shreeraj301/turn-me-on/commit/3206ab542124f6db99c0dd1bb3b6cd3343ba82a7)

## Proposed pull request

**Give the missing page, first paint, recovery and offline return their own states**

Drag the red bead on the missing page. The strip is bonded at one end. The loose corner creases, lifts and casts a wider shadow. On release the bead travels just past rest and settles. An uncaught app failure shows a separate rendering of the same switch with its bead tipped against a cracked rail. The recovery button takes focus.

The new full-page objects use a ceramic shell, champagne lip, recessed bed, glazed bead and soft upper-left key. The base and moving bead were rendered separately in Blender Cycles. The tape is drawn locally with deterministic grain and torn edges. A rendered tape fallback remains visible with scripting off. The jam uses a different bead angle, contact shadow and a fine fracture. These objects stay outside the collection.

**Decision requested before release.** Keep the single speaker in Feedback beside speed, or move it into the top-right group as originally specified? Sound and haptics shipped upstream after the planning snapshot. The implementation keeps the existing location, supported switches and panel. Moving or duplicating it would change the approved layout.

No production route, query string or shortcut forces a state. The separate review page simulates slow loading, a jam and offline return inside its frame. Its return actions open the working home view. Use the files in the site folder to test real navigation, recovery and caching.

## Visual review

The screenshots linked below are kept locally with the review package and are not committed to the repo.

[Home](states/home-1440.png) · [Taped](states/404-1440.png) · [Held](states/404-strain-1440.png) · [Jammed](states/crash-1440.png) · [Loading](states/loading-1440.png) · [No script](states/no-js-390.png) · [Offline](states/offline-dark-390.png) · [Feedback](states/feedback-844.png)

The supplied header artwork stays fixed. The compact On comes from the supplied vector with metadata removed and IDs scoped. Only its slider moves. The surrounding paper uses the live surface and title geometry. The static views follow Mobile C. Measurements compare the header bounds, right edge and vertical centre of the action, plus the left edge and vertical centre of the title. The static no-script page shares only the header. The loader has no navigation.

| Viewport | Homepage left inset | Header centre | Title centre | Largest shared difference |
| --- | ---: | ---: | ---: | ---: |
| 1440 × 900 | 47.52 | 63.00 | 837.00 | 0.016 px |
| 1920 × 1080 | 63.36 | 75.59 | 1004.40 | 0.000 px |
| 1024 × 768 | 33.78 | 53.74 | 714.23 | 0.000 px |
| 390 × 844 | 21.44 | 51.47 | 790.80 | 0.008 px |
| 844 × 390 | 26.00 | 34.99 | 356.00 | 0.000 px |
| 320 × 568 | 17.59 | 35.99 | 530.00 | 0.000 px |

All geometry is in CSS pixels. The captures use Chromium at device scale 1. Portrait and landscape phone sizes use touch emulation. The additional 320 px case covers a narrow phone. A separate pass applied synthetic safe areas, including 59 px above and 34 px below on portrait and 47 px on either side in landscape. The checked 404 anchors agreed within 0.016 px. Additional widths were 375, 667 and 1366 px. Physical notch behavior remains to be checked.

The screenshot set includes home, both missing and jammed pages, loading, no script, gallery focus, keyboard focus, the offline notice, the speaker in both positions and Feedback. Both lighting states appear where applicable. A separate held frame captures the tape under tension. The package includes a comparison viewer for adjacent views and a movable overlap.

## Interaction and access

| Subject | Pass | Check | Result and evidence |
| --- | --- | --- | --- |
| Taped switch | A | Material edges, reflected light, contact shadow and lift | Inspected at rest and under load. Smoothed seams by bending one continuous sheet before drawing it at an angle. |
| Taped switch | B | Slow drag, flick, rapid taps, partial release, reversal, re-grab, lost capture and rotation | Chromium pointer and emulated touch passed. Quarter, half and three-quarter pulls tracked within 0.1 percentage point of the intended strain. Maximum displacement was about 5.2% of track travel. Enter and Space also worked in WebKit and Firefox. |
| Jammed switch | A and B | Off-axis bead, cracked rail, fatal error and rejected promise | Focus moved to Try again. Background shortcuts were blocked. Enter caused a real reload. A failed first image retried in place. Optional audio and storage failures left the app usable. |
| Loader | A and B | Fast visit, delayed decoding, throttled transfer and reduced motion | Visits ready at 364 and 395 ms skipped the loader. In a slower run it appeared at 401 ms and began handing over at 1002 ms. The CSS crossing lasts 220 ms and the exit lasts 300 ms. A reduced-motion run had no slider animation. |
| No script | A | Scripts disabled before visiting the gallery link | Only the still frame was visible. The paired mark rests at Off. |
| Offline | A and B | Real local server stopped, restored with a marked document, then stopped again | Chromium, Firefox and WebKit returned cached content. Each accepted the changed document on the first online reload and retained it for a later offline Pull Cord visit. The banner cleared after four seconds. |
| Feedback | A and B | Keyboard, pointer, emulated touch, silence, persistence and arcs | The initial state was muted. A remembered choice made no source starts before interaction. Chromium and WebKit scheduled playback after interaction. Firefox stayed suspended on the headless host. No listening test or physical vibration test was possible. |
| Existing collection | A and B | Saved pose, drag reversals, cancellation, speed, gallery, rotation and immersive view | Chromium stress-tested Paper Valley at 1×, 0.5× and 0.25×. Desktop and emulated-phone engine checks covered gallery navigation, Escape, speed, immersive entry and exit. Every switch was exercised both ways with reduced motion in Chromium. No renderer or physics changes. |

The missing page has one physical stop and no speed or fullscreen selector. The jam has one retry action. Neither creates an additional selectable switch. Hardware-only checks and an exhaustive physical gesture and listening pass across the existing collection remain open.

The desktop Tab sequence was All toggles, fullscreen, previous, the switch, next and speed on Paper Valley. Reverse traversal was checked in Chromium. Gallery focus uses a 2 px outline with 3 px offset on an inset rectangle so it stays visible inside the clipped tile. The other rings follow their controls. Signal red is used on light, coral on dark. The checked Feedback controls and action targets were at least 44 × 44 CSS px. The existing grip areas inside the larger switch buttons are unchanged.

The loader caption measured about 4.85 to 1 on flat paper. Calculating the same blend against sampled nearby grain gave at least 4.62 to 1 in the sampled regions. The main new text uses #201F1D on #F4F1E9. Lighthouse accessibility was 100 on the homepage. These checks cover the tested paths. Manual screen reader checks and full accessibility certification are outstanding.

## Performance and scope

The self-contained document is 5,032,803 bytes. The base was 4,651,093 bytes. On local Chromium with a 150 ms network delay and 1.6 Mbps download, the early loader appeared at 400 ms, first content painted at 420 ms and the app signalled ready at 15.15 s. Transfer was about 2.94 MB compressed. The loader makes the wait visible. Cold transfer remains the main performance cost.

The clean export's mobile Lighthouse run with DevTools throttling measured 0 cumulative layout shift, 0 ms total blocking time, 0.86 s first contentful paint, 17.78 s largest contentful paint and performance 71. An earlier run with Lighthouse's default simulated throttling scored 42 and also measured zero shift. The methods differ. These results are lab observations on a headless host. No frame rate or physical-device guarantee is implied.

Normal tested routes made no unexpected external requests or page exceptions. Deliberately missing paths and injected faults produce expected diagnostics. Logging stays in the console. No analytics, CDN or runtime dependency was added. Existing embedded images, sample bank, posters, font declarations, model settings and catalogue were compared against the base and preserved.

## Change map for index.html

Each changed region is listed by its location in the resulting document. The large data lines in the diff are mostly moved fonts. The application keeps its original face names, source bytes and ordering within the deferred group.

| Lines | Reason |
| --- | --- |
| 24 to 44 | Keep regular DM Sans and critical opening styles early. Move the remaining type declarations behind the opening block to allow early paint. |
| 128 to 133 | Replace the static mute rule with one slash, two drawing arcs and a reduced-motion exception. |
| 198 to 247 | Put the paired mark and status at the start of the body. Control the delay, minimum stay, font readiness, paint signal, cancellation and handoff. |
| 248 to 319 | Supply paper, responsive frame, object shadows, no-script geometry, recovery and timed offline styles. A visible Feedback panel has priority over the notice. |
| 320 to 334 | Isolate the static no-script frame and its resting icon. |
| 335 to 407 | Keep the jam artwork, copy, recovery focus, error handling and shortcut isolation independent of the switch renderer. |
| 408 to 437 | Register the worker on supported secure origins. React to cached returns, handle connection events and time out the notice. |
| 438 to 458 | Set focus treatments, preserve header layering and enlarge settings hit areas. |
| 459 to 474 | Install the original remaining font rules in the document head before the app starts. |
| 475 to 485 | Move the scene in DOM order between previous and next for keyboard use. Absolute positioning preserves the frame. |
| 491 to 496 | Supply speaker paths matching the fullscreen stroke. |
| 561 to 564, 627, 677, 717 and 719 | Guard vibration calls and cancellation on unsupported or denied devices. |
| 585 to 587, 604 to 609 and 655 to 659 | Contain optional sample and source failures. Safely skip missing ambience. |
| 688 to 691 and 705 | Announce the current sound state. Place focus on a usable control if sound is unavailable. |
| 2292 and 2324 to 2332 | Signal successful first paint, preserve local image retry, and surface fatal active-renderer failures. |
| 2713 | Suppress shortcuts while the startup layer is covering the controls. |

The separate 404 document is self-contained. The root worker installs a validated HTML response and refreshes it network-first. It caches the share image and brand files only when requested, limits cleanup to its own prefix, and leaves unrelated paths alone. The Vercel change sets no-cache on the worker and retains clean URLs and the content-type header.

## Before publication

1. Check physical Android Chrome vibration and iOS Safari silence, hardware audio in Firefox and the other release browsers, the mobile address bar and real safe areas. Run screen reader and browser-specific keyboard passes.
2. Confirm the Feedback placement decision. A visitor arriving offline without a successful earlier install will see the browser's own error view.
3. On an authorised Vercel preview, check status 404 for single and nested missing paths, root navigation, hash routes and the worker response header. Test cache refresh across actual deployments. Repeat those checks on the live origin after release.

No remote branch, pull request, push or deployment was made.

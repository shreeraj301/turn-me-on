# State

## 17 December 2026 · R6 released

Edition r18f builds on f34688b. Shreeraj approved the R6 sound pass for Paper Valley, First Kiss, Split Flap, Moonfold, Pull Cord, Window Seat, Test Pattern and Pop Up. The other four mixes, artwork, physics, haptics, keyboard focus and mobile ropes are preserved. Keep prior immutable assets for open tabs. Chromium checks covered all routes, offline return and mute. Physical speaker and Bluetooth synchronization remain unverified.

## 17 December 2026: r18d merged

Build B from the r18d review round, merged onto main by Claude. One module per switch in `js/toggles/`, stylesheet in `css/app.css`, per-switch image folders, renamed WOFF2 fonts. Window Seat has a drawn shade with city lights at night. First Kiss hangs from small ceiling mounts, so its cords no longer cross the header on phones. Jam screen rebuilt. On a simulated slow connection Paper Valley became usable at 5.1 s instead of 9.3 s (Chromium emulation only). Kept from main: README and agent rules, the switch name at the bottom left on phones and tablets, sound through the iPhone silent switch. First Kiss then took build A's physics and drawing (two pendulums with their own grips, a magnet that grows as the gap closes, a locked four-bar pair and a breakaway pull), ported into a module, keeping B's ceiling eyes on phones. The rest of build A and the single-file preview were not merged; the review and evidence files stay outside the repo. Still open: real iOS and Android, listening to the new sounds, screen readers. The edition (`r18d`) must change together in HTML, CSS, module queries and the worker whenever a cached CSS or module file changes.

**16 December 2026** · [Live site](https://turn-me-on.shreerajnarwade.com/) · Vercel with Cloudflare DNS, DNS-only CNAME · Alternate domain turn-me-on.vercel.app

The identity guide is in `brand/brand-kit.pdf`. The share image is option D, the wordmark above Paper Valley at 1200 × 630.

## Toggles and sound

Paper Valley opens by default. Sound is one switch beside speed: on or off, no popup, fixed volume. It also controls haptics on phones that support them. Phosphor Regular speaker icons. Decided by Shreeraj. On iPhone, sound plays even with the ring/silent switch on silent, because turning sound on is a deliberate choice (Audio Session API, Safari 17+). Direct links use `#/toggle/slug` and `#/all`. Needle Drop, Aperture, Living Tide and Under Cover now use the reviewed recordings and mixes. Under Cover uses Canvas, the approved zipper. R5 adds recorded Foley for Paper Valley, Split Flap, Moonfold, Pull Cord, Window Seat, Test Pattern, Pop Up and First Kiss. Living Tide retains Oculus samples. See the README for credits. Recordings load on demand when sound is enabled. The r18d modules and physics are unchanged. Chromium testing covered desktop and emulated touch. Physical device sync, day and night ambience and a wider range of magnet impacts remain open. Supported phones also offer haptics.

## States, shipped on main

Main includes the taped 404, delayed startup, static no-script view, jammed recovery screen and offline return. The jam was refined: a truly tipped bead with a knurled side wall, a fracture rendered into the rail, a resist interaction with the 404's spring feel and a haptic pulse, and a quiet Try again link. Vibration and optional audio failures stay local. Focus runs from the header through the switch to the bottom controls. See [review notes](STATES-REVIEW.md). Screenshots are kept locally, not in the repo.

The surrounding paper uses the live #F4F1E9 and the body text uses #201F1D. The identity guide specifies #F8F4EB and #100F0E. The loader caption uses 60% brand Ink for contrast. The compact layout below replaces Mobile C and the open mobile question on page 6 of the kit.

### Motion and input

With reduced motion active, every switch changed checked state and lighting in both directions without a transition in the Chromium keyboard pass. The gallery and speaker changed without animation. The taped switch gave a colour pulse, including after changing the preference during a drag. The loader rested at On. No exception was observed on these paths. The original drag solvers, poses and rendering remain intact.

### Release checks still open

- Check real iOS Safari and Android Chrome, physical vibration, hardware audio, signed desktop browsers and screen readers. Headless Firefox kept its audio context suspended. See the test notes for the distinction between browser engines and devices.
- Verify Vercel status, worker headers and a change across real deployments. The first visit without a connection or a cache is the browser's error page. The worker takes effect on a supported secure origin after a successful install. Local files operate independently.
- Version the worker cache again if the cache-first brand or share images change. HTML refreshes from the network on each online navigation.

## New switches, shipped on main

A second batch joined the collection: Needle Drop, Window Seat, Test Pattern, Under Cover, Pop Up and First Kiss, each with synthesized sound. Merged onto the states build. Paper Valley remains the default.

## Compact layout (phones and upright tablets)

Decided 17 Dec 2026, replacing Mobile C. Applies to touch devices that are phones, or tablets held upright (width up to 1100 px). Single view: the title sits bottom left in the switch's own face, like desktop (moved back from the top on 17 Dec at Shreeraj's request), the object centres in the frame, sound and speed stay bottom right. All toggles: full-width bands with no names, one column on phones and two on upright tablets, each band sized to its object. Desktop and landscape layouts are unchanged.

## File structure

Split on 17 Dec 2026. `index.html` is about 110 KB. Fingerprinted files live in `js/`, `images/`, `fonts/` and `audio/`, cached for a year (`vercel.json`). The service worker caches the page, its fonts and script on install, and artwork as it is opened, so offline works after one visit for the switches already seen. On a 1.6 Mbps connection (uncompressed local test) the first switch became interactive after 9.3 s and 1.74 MB, against 38 s and 7.56 MB before.

## Next

Updated 24 Dec 2026. Every switch is live with sound, so the first round of work is done.

1. Test on a real iPhone and a real Android phone: sound, vibration, and how smooth Black Magic is, since it is the heaviest switch to draw.
2. Listen on speakers and headphones, and fix any switch that sits too loud or too quiet.
3. Add new switches using the [toggle standard](TOGGLE-STANDARD.md) and the [ideas list](TOGGLE-IDEAS.md).

The older work list is kept in [NEXT-ROUND.md](NEXT-ROUND.md) for reference.

## Conventions

Use `feat: add a new switch, handle with care` for a new toggle.
- Focus follows navigation only after a key press. After a swipe or tap no focus ring is drawn (Safari draws it for any focus set by code). Decided by Shreeraj, 17 Dec.
- Round 19, Agent A merged 17 Dec: Pop Up timer, auto-pop and breads; Under Cover holds where released, sunset at half, three night scenes; Living Tide drains and squeezes, drag holds any level; realism pass on Paper Valley, Needle Drop, Aperture. Grid posters re-rendered. Edition r18g. Sound cues for the sound pass are in docs/history/round-19-agent-a.md.
- Round 19, Agent B merged 17 Dec: Window Seat attendant call button with overhead light and a passing shadow; Split Flap flips follow the swipe direction; Moonfold opens from a fixed left guard; Test Pattern collapses to a line and a dot; realism pass on Pull Cord and First Kiss (ropes unchanged). Grid posters re-rendered except First Kiss. Also fixed a stale Paper Valley preload in index.html left by the Agent A merge. Sound cues in docs/history/round-19-agent-b.md.
- Round 20 realism pass merged 17 Dec from four agents (light and brass, painted scenes, food and optics, living things and screens). Needle Drop now starts off. New assets: Window Seat wing and city, Moonfold pairs, Pop Up bread strips. Grid posters re-rendered for all twelve. Edition r18h. Reports and sound cues in docs/history/round-20-agent-*.md.
- The All toggles grid is silent: no sound plays while it is open (17 Dec, Shreeraj). Haptics unchanged.
- 18 Dec: recorded clicks from Josh Comeau's Button Sounds (MIT) on the page controls (arrows, All toggles, fullscreen, speed, sound switch) and layered under small moments (Aperture ring detents, TV power button, toaster lever latch, flap cards, zip stop, fan rivet, window shade stop). Bank: audio/clicks.*.json, mapping in CLICKS and LAYERS at the top of the app script. The sound agent builds on this. Edition r18i.
- The recorded clicks are locked (see AGENTS.md).
- 23 Dec: twelve switches added from Shreeraj's one-prompt batch, then refined: Soft Spot, Jack In, Breeze, Flip Side, Slow Burn, Blue Shift, Black Magic, Under Pressure, Second Skin, Domino Effect, Total Eclipse, Tidal Lock. Seven share one capsule template on purpose, to show how many ways it can be used. Do not "fix" the repetition. Each module carries its own copy of the shared helpers. Sound: `audio/<slug>.json`, played through `effects.foley` (contacts, several takes) and `effects.drone` (continuous parts that fade when the mechanism stops asking). Haptics are vibration patterns on the same calls. The locked clicks are untouched. Total Eclipse uses `darkRoom`, so its field and ink stay dark in both states. Edition r18j. Not yet tested: real iPhone and Android, physical vibration, listening on speakers.
- 24 Dec: Black Magic and Soft Spot were redrawn by Codex for Shreeraj and merged. They are whole modules, so the shared helpers sit inside them. When Black Magic is on, a near pointer lifts one smooth swell, never spikes.
- 24 Dec: Shreeraj chose sounds by ear from three options each. Jack In: Into the amp. Total Eclipse: Breath. Blue Shift: Bloop. Second Skin: Heavy sand. First Kiss: Ceramic and brass (replaces the magnet clicks). Black Magic: Thick oil. Soft Spot: Deep pop and Rubber squish mixed. Window Seat: Busy flight, a quiet cabin that opens up with the shade, plus one small event every 12 to 25 seconds (ding, belt, cup, page, murmur, muffled announcement, turbulence). The cabin lives in `cabin` and `cabinTick` in the app script, plays from `audio/cabin.*.json`, only with sound on and only while Window Seat is open. It never touches the locked shade click.
- 24 Dec: all of the above pushed to main and live. Every switch has sound. Edition r18j.
- 24 Dec: Paper Valley's sound was redone from scratch. Shreeraj chose Cut paper and Lakeside mixed, from four options. The parts are `a-*` (paper) and `c-*` (lakeside) in `audio/valley.*.json`, played by `valleyTouch` and `valleyFrame` in the app script. The older R5 and R6 Paper Valley recordings are no longer used.
- 24 Dec: the maker's name joined the interface, chosen by Shreeraj from four options. The logo rolls over to his name once as the site opens (and again when pressed), then "by Shreeraj Narwade" stays under the switch name and opens a card of links. The name on the card takes the current switch's typeface. With reduced motion the signature is there from the start. Markup in `index.html`, styles at the end of `css/app.css`, behaviour at the end of the app script. Edition r18k.
- 24 Dec: phones and upright tablets got a rocker under the switch, because nobody could tell they had to swipe. Shreeraj chose it from four options. Moving between switches is one motion on every screen: `rail` in the app script solves a spring once and plays it as compositor keyframes, so the first drawing of a switch cannot make it stutter. The arriving switch shows its poster until it is drawn. Swipes follow the finger and hand their speed to the same spring. Cords swing, Jack In slides flat because its cables cross the screen. The title turns over, and the ink changes with the room. The two neighbours are fetched ahead unless data saving is on. With reduced motion everything changes instantly. Upright phones sit 31px higher to make room. Edition r18l.
- 24 Dec: new share image and icons, chosen by Shreeraj from options. `og.jpg` is a pile of the real switches with his name on a tab under the logo. The browser tab wears the switch on screen: `brand/tabs/<slug>.png` (64 px, transparent, one fixed icon per switch, `all.png` for All toggles), swapped by `setTab` in the app script once a move settles. A new switch needs its own tab icon. The main icon is the red switch tile in `brand/icons/favicon.svg` and `app.svg`, with `favicon.ico` and `apple-touch-icon.png` made from it. Edition r18m.

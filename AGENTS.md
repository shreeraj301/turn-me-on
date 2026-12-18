# Read this first

You are working on **Turn Me On**, a growing collection of tactile, physically believable switches. Live at https://turn-me-on.shreerajnarwade.com. Owner: Shreeraj Narwade, product designer.

This is a craft piece, not a demo. Every pixel, every state and every interaction on this site is held to a premium standard. If what you are about to ship would look at home in a generic template, it is not done.

## Required reading, in this order

1. **`docs/TOGGLE-STANDARD.md`**: the quality bar for every toggle and how to review one. Not optional.
2. **`docs/STATE.md`**: what is live, what is next, conventions.
3. **`brand/brand-kit.pdf`**: the Kinetic Serif identity. Colours, type, sizes, motion rules.
4. **`docs/STATES-SPEC.md`**: when working on 404, loading, offline, crash and other states.
5. **`docs/history/`**: why things are the way they are. Context, not instructions.

## The standard, in short

- **Physical believability.** Materials respond to light like those materials. Mechanisms move the way they are built. Objects keep momentum after the finger leaves.
- **Every state is an object.** A 404, a loader, a settings panel: each gets the same lighting world, materials and care as the toggles. Plain centred text is not a finished state.
- **Pixel-exact layout.** Wordmark, margins and controls sit in exactly the same place on every screen. Off by 2 px is a bug. Check padding and spacing at every breakpoint.
- **Motion with weight.** Interruptible, reversible, never snapping. In the wordmark and icon, only the slider bead moves.
- **Accessible by default.** WCAG 2.2 AA contrast, visible focus, full keyboard path, 44 × 44 px targets, reduced motion respected.
- **Self-contained.** No CDNs, external fonts, analytics or trackers.

## Rules

- Do not change existing toggles, artwork, physics or the locked desktop layout unless the task asks for it.
- Never write a toggle count in copy. The collection keeps growing.
- No em dashes and no emojis, in copy, comments or commit messages.
- The voice is cheeky about something innocent: suggestive, never crude.
- Never redraw the wordmark. Use the SVGs in `brand/`.
- If the brand kit and the live site disagree, match the live site and say so.
- If a decision changes how the product looks or behaves beyond your task, stop and ask.

## The README is Shreeraj's copy

The README's voice is deliberate and approved. Do not rewrite, reword, shorten, "clarify" or tidy any sentence in it, even if it is out of date or you think a plainer version helps.
- You may add a row to the folder table when you add a folder.
- You may add a line to Credits when you add an asset that needs attribution.
- Anything else, including fixing something that has become untrue: write the change you think is needed in your report and ask. Do not commit it.

The same applies to the GitHub About description.

## Workflow

1. Pull the latest `main` first. Never build on an old copy of the site.

File names under `images/`, `fonts/`, `audio/` and `js/` carry a content hash (for example `app-1.42b3a87c93.js`) so browsers can cache them forever. If you change one of these files, rename it with its new hash and update every reference, or the change will never reach returning visitors. `index.html`, `404.html` and `sw.js` are never cached long, so they can change freely.
2. Change it locally.
3. Test on localhost (`npx serve .`, port 3000) at desktop and phone width. Run both review passes from `docs/TOGGLE-STANDARD.md` for anything you touched.
4. Push to `main` only after that. Vercel deploys on push.
5. Update `docs/STATE.md`: what shipped, what was skipped and why, what is next.

Commit messages: `feat: add a new switch, handle with care` for a new toggle. Otherwise a short, plain sentence with a type prefix (`feat`, `fix`, `copy`, `docs`).

## Reporting

Say what you tested and how (emulator, real device, measured frame timing). Mark untested things as untested. Show screenshots, not adjectives.

## Module workflow

Use the catalogue in `js/app.<hash>.js` and one module per slug in `js/toggles/`. A module exports a spec and a create(engine) factory. The factory owns the mechanism. It receives live canvas getters, state, clock, feedback and the scheduler. Register the name, module path and both preview paths. Preserve slug, initial pose, inversion and label. The default remains Paper Valley.

New script, font and image names use the first ten hexadecimal characters of SHA-256. Audio banks retain their existing names and bytes from main. Use a new content hash when replacing a recording. Change dependencies first, update the module and poster maps, then the engine, HTML and worker references. Keep the edition in HTML, CSS, module queries and the worker synchronized. Test an old tab, a new tab and an offline reload. Use local HTTP at the root. The shipped tree runs without compilation.

## Locked: recorded clicks

Shreeraj locked the recorded clicks on 18 Dec 2026. No agent may change them in any way without asking him first and getting an explicit yes in chat. That covers:

- the sound file `audio/clicks.*.json` and every take in it;
- `CLICKS`, `LAYERS` and `click()` in the app script, and the page-control click listener;
- which moments the clicks play on, their levels, timing and pitch, and the sound switch's own click;
- their credit lines in `README.md` and `index.html`.

You may build new sounds around them, but a new sound must not mask, replace, duck or retime a locked click. If your work seems to need a change here, stop, say what and why in your report, and wait. Claude may rename the file by hash and update the reference when it merges; nothing else.

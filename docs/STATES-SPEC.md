# Turn Me On: states spec

A build brief for the agent adding every non-happy-path state to Turn Me On. Read all of it before writing code.

- Repo: https://github.com/shreeraj301/turn-me-on
- Live: https://turn-me-on.shreerajnarwade.com
- Brand guide: `brand/brand-kit.pdf` (7 pages). Read every page.
- Brand vectors: `brand/logo/*.svg`, `brand/icons/*.svg`
- History and reasons: `docs/history/` (brief, decisions, design, lessons)
- Current status: `docs/STATE.md`

## 0. What this product is

Turn Me On is a growing collection of tactile switches. Each toggle is a rendered physical object (a sun in a mountain valley, a lamp with a pull cord, a split-flap board, a jellyfish tank, a lens aperture, a folding fan). The homepage shows one live object, centred. "All toggles" opens a full-bleed grid. The whole app is one self-contained `index.html` with fonts and artwork embedded. It is hosted on Vercel as a static site with no build step. Pushing to `main` deploys.

The name is a double entendre. The voice is cheeky and suggestive about something completely innocent. Every state you add carries that voice in its copy and the same object-level craft in its visuals.

## 1. Rules you must not break

1. **Do not change the existing toggles, their artwork, physics, gestures or the locked desktop layout.** You are adding states around the experience, not redesigning it.
2. **Do not mention a toggle count anywhere.** New toggles are added all the time.
3. **No em dashes** in copy, comments or commit messages. Use commas, colons or full stops. No emojis.
4. **Keep it offline-capable and self-contained.** No CDNs, no external fonts, no analytics, no trackers. Anything new is either inline in `index.html` or a local file in the repo (see the content-hash rule in `AGENTS.md`).
5. **Never invent brand assets.** Use the SVGs in `brand/` and the fonts already embedded in `index.html`. Do not redraw the wordmark.
6. **Workflow:** branch, build, test on localhost (`npx serve .`, port 3000), screenshot every state at the sizes in section 6, then open a pull request or push to `main` only after every check in section 7 passes.
7. **Commit style:** `feat: add a new switch, handle with care` for toggles. For this work use `feat(states): <what>` per state, one commit per state, written in plain sentences.

## 2. The craft bar

"High craft" here means something you can check, not a vibe.

- **The state is an object, not a message.** Every state should feel like one more physical thing in this collection. If a state is only centred text, it is not done.
- **Same lighting world.** Match the existing toggles: soft top-left key light, a warm contact shadow under objects, paper grain in the background. Sample the real page, do not guess.
- **One idea per state.** One object, one line of copy, at most one action.
- **Motion has weight.** Things ease in like they have mass. No linear tweens and no bounce for its own sake. The brand rule is "only the dot moves": in the wordmark and icon, the letters never animate, only the slider bead.
- **Typography holds.** The wordmark and the controls sit exactly where they sit on the homepage, same size, same margins. A visitor moving from a state to the homepage should see nothing jump.
- **Spacing is exact.** Measure margins, gaps and alignment against the homepage at every breakpoint. Off by 2 px is a bug.
- **Accessible by default.** WCAG 2.2 AA contrast, visible focus rings, full keyboard paths, 44 × 44 px minimum targets, real text (not text in images), `prefers-reduced-motion` respected.

## 3. Design tokens

### Brand kit (from `brand/brand-kit.pdf`, page 4)

| Token | Hex | Use |
|---|---|---|
| Ink | `#100F0E` | Wordmark and text on light |
| Paper | `#F8F4EB` | Light surfaces |
| Signal red | `#EF190E` | The "On", one accent only |
| Ivory | `#FFFAF1` | Wordmark and text on dark |
| Coral | `#FF6955` | The "On" on dark |

Type: custom lettering for the wordmark (use the SVGs). DM Sans for interface: regular for labels, bold for emphasis. DM Mono for values and numbers (`1×  0.5×  0.25×`). Each toggle has its own title face.

### Measured from the live homepage (16 Dec 2026)

The live page differs slightly from the kit. **Match the live page**, so states look continuous with it.

| What | Value |
|---|---|
| Page background | `#F4F1E9` |
| Body text | `#201F1D` |
| Outer margin at 1440 px | about 48 px on every side |
| Wordmark width at 1440 px | about 160 px (kit page 6 rule) |
| Controls | "All toggles" text button and four-corner fullscreen icon, top right; thin circular arrows on the sides; title bottom left; speed bottom right |

Before you start, re-measure all of these from `index.html` and the live site and use the real CSS values. Reuse existing CSS custom properties if there are any. Do not hardcode new colours.

### Brand rules that apply to states

- Clear space around the wordmark is one slider diameter on every edge (kit page 3).
- Sizes: display 240 px and up, header 125 to 239 px, compact 56 px and up, On icon 48 px and up, small icon 16 to 47 px. For an icon, keep the complete "On" together.
- Ink and signal red on light. Ivory and coral on dark.
- Motion: the slider bead crosses its track in 220 ms. Letters stay still. A second press reverses from the current position. Reduced motion switches instantly.
- Controls: thin circles for arrows. The four-corner fullscreen icon stands alone. Targets at least 44 × 44 px.

## 4. Voice

Suggestive about something innocent. Short. Smirk first, then "oh, it's a switch". Never crude: nothing you could not show in a portfolio review.

Approved lines (use these exactly):

| Where | Line |
|---|---|
| 404 | You flipped the wrong one. |
| Loading | Hold on, it's building up to it. |

Lines to use, or improve while keeping the same voice:

| Where | Line |
|---|---|
| 404 link | Take me back |
| No JavaScript | These switches need JavaScript to move. Turn it on, then turn me on. |
| Crash | Something jammed. Give it another go. |
| Crash button | Try again |
| Offline, first visit with no cache | You're offline, and I haven't met you yet. Come back with a connection. |
| Offline banner, cached | Offline. Still works. Nobody needs to know. |
| Sound off label (aria) | Sound off |
| Sound on label (aria) | Sound on |

## 5. The states

Build in this order. Each state gets its own commit.

### 5.1 404 page

**When:** any unknown URL. Vercel serves `/404.html` automatically for static sites.

**Build:** `404.html` in the repo root, self-contained, sharing the homepage's background, margins and wordmark position.

**Visual:** paper background with the same grain. Full wordmark top left, in exactly the homepage position and size. In the centre, one hero object: **a switch stuck in Off**. Draw a new object in the house style. A good default is a large version of the brand's slider track with the bead stuck at the Off end, and a tiny piece of tape over it. The visitor can try to drag it: it strains a few pixels, springs back, and the tape lifts slightly. Below it, the line "You flipped the wrong one." in DM Sans at the size and position of the toggle title (bottom left). "Take me back" as a quiet text link where "All toggles" sits (top right), going to `/`.

**Interaction:** the stuck switch resists with spring physics, never moves past about 6% of its track, and settles back with a slight overshoot. Keyboard: focusable, and Space or Enter plays the same strain. Reduced motion: no strain, only a short colour pulse on the tape.

**Done when:** opening `/anything` on the live site shows it with a 404 status; it is pixel-aligned with the homepage at every size; the link goes home.

### 5.2 Loading

**When:** the first paint before the app is ready. The page is about 3.5 MB, so slow phones see a blank screen.

**Build:** a small inline block at the very top of `<body>` with critical CSS inlined in `<head>`, so it paints before the heavy content parses. Remove it when the app signals ready (first toggle rendered and fonts loaded).

**Visual:** paper background. The compact "On" icon (`brand/logo/compact-primary.svg`) centred at 56 to 96 px. **Only the bead moves**: it slides along the track in 220 ms with a pause at each end, like it is building up to it. The line "Hold on, it's building up to it." below it in DM Sans, small, at 60% ink.

**Timing:** do not show the loader at all if the app is ready within about 400 ms. Once shown, keep it at least 600 ms so it never flickers. Exit: the icon scales down slightly and fades as the first toggle fades in, about 300 ms, eased.

**Reduced motion:** the bead does not slide. It sits at On and the line fades in.

**Done when:** throttled to Slow 4G in DevTools, the loader shows, animates and hands off with no layout shift (CLS 0); on a fast connection it never appears.

### 5.3 No JavaScript

**Build:** `<noscript>` block in `index.html`.

**Visual:** same frame as the homepage. Wordmark top left. In the centre, the On icon at rest, bead at Off. The line "These switches need JavaScript to move. Turn it on, then turn me on." No motion (there is no JS).

**Done when:** with JS disabled in the browser it shows cleanly at all sizes and nothing else on the page is visible behind it.

### 5.4 Crash recovery

**When:** an uncaught error or unhandled promise rejection breaks interaction.

**Build:** a `window.onerror` and `unhandledrejection` handler that shows a full-screen fallback layer. Log the error to the console only. No reporting service.

**Visual:** the homepage frame. A single object in the centre: a switch with its bead **jammed halfway**, slightly tilted, a thin crack in the track. "Something jammed. Give it another go." and a "Try again" button styled like the existing controls (DM Sans, 44 px minimum target). The button reloads the page.

**Rules:** never show the fallback for errors that do not break anything (for example, a failed optional sound file). Test by throwing deliberately from the console.

**Done when:** a forced error shows the fallback, focus moves to "Try again", and Enter reloads.

### 5.5 Offline

**Goal:** make the README's promise true. A repeat visit with no network still works.

**Build:**
- `sw.js` in the repo root, registered from `index.html`.
- **Network first** for `index.html` and `/`, falling back to cache. New toggles must always show up when online.
- Cache first for `og.jpg` and anything in `brand/`.
- Version the cache name and delete old caches on `activate`.
- In `vercel.json`, serve `sw.js` with `Cache-Control: no-cache` so updates are picked up.

**Visual:**
- **Offline with cache:** the app works as normal. A small, quiet banner bottom centre for 4 seconds: "Offline. Still works. Nobody needs to know." DM Sans, ink on paper, a hairline border, slides up 8 px and fades in, then out. It must not cover the title or speed control.
- **Offline, first visit with no cache:** this is the browser's own error page, which you cannot style. Nothing to build here. Just document it.

**Done when:** load once, go offline in DevTools, reload: the app works and the banner shows. Push a change and reload online: the new version appears on the next load.

### 5.6 Haptics unsupported

**When:** iPhone Safari and most desktops do not support the Vibration API.

**Build:** wrap every `navigator.vibrate` call in a feature check. If unsupported, do nothing.

**Visual:** none. No message, no greyed control. Silence is the correct state.

**Done when:** no console errors on iOS Safari or desktop. Android Chrome vibrates.

### 5.7 Sound states (build when sound ships)

**Build:** one sound toggle in the top-right control group, in the same thin icon style as the fullscreen icon, placed so the locked layout still reads correctly. Default is **off** until the visitor's first interaction (browsers block autoplay). Remember the choice in `localStorage` wrapped in try/catch.

**Visual:** a speaker icon drawn to match the four-corner fullscreen icon's stroke weight and corner style. Off: a single thin slash. On: two small arcs. The change animates the arcs drawing in over about 180 ms.

**Respect:** reduced motion still allows sound but no icon animation. Never play sound before the first user gesture.

**Done when:** the toggle works with mouse, touch and keyboard; the state survives a reload; there are no autoplay errors in the console.

### 5.8 Reduced motion audit

Turn on `prefers-reduced-motion` and walk every toggle and every state above. Per the kit, switches change instantly. Nothing slides, scales or bounces. Document any toggle that breaks the rule in `docs/STATE.md` rather than redesigning it.

### 5.9 Focus and keyboard audit

Tab through the homepage, All toggles, and every state. Every interactive element gets a visible focus ring: 2 px, signal red on light and coral on dark, offset 3 px from the element, following its shape. Order follows the visual order. Escape closes All toggles.

## 6. Screenshot matrix

Screenshot every state at each of these sizes, light and dark wherever the state has both, and save them to `docs/states/` as `<state>-<width>.png`:

| Width × height | What it stands for |
|---|---|
| 1440 × 900 | Locked desktop reference |
| 1920 × 1080 | Large desktop |
| 1024 × 768 | Small laptop or tablet landscape |
| 390 × 844 | Phone portrait |
| 844 × 390 | Phone landscape |

Put them side by side with the homepage at the same size. The wordmark, margins and controls must line up exactly.

## 7. Done checklist (all must pass before pushing)

- [ ] Every state in section 5 that is in scope is built, with its own commit.
- [ ] No change to existing toggles, artwork, physics or the locked layout. Diff `index.html` and explain every changed line in the PR.
- [ ] Wordmark, margins and controls are pixel-aligned with the homepage in every state at every size in section 6.
- [ ] Padding and spacing checked at every breakpoint.
- [ ] WCAG 2.2 AA contrast on all new text. Visible focus everywhere. Full keyboard path.
- [ ] Reduced motion respected in every new state.
- [ ] No layout shift during loading (Lighthouse CLS 0).
- [ ] No console errors in Chrome, Safari and Firefox, desktop and mobile.
- [ ] Works offline after one visit. Updates show after a deploy.
- [ ] No em dashes, no emojis, no toggle count in any copy.
- [ ] No external requests in the Network tab besides the site's own origin.
- [ ] `docs/STATE.md` updated: what shipped, what was skipped and why, what's next.
- [ ] Screenshots committed to `docs/states/`.

## 8. When something is unclear

Do not guess on brand or layout. If the kit and the live site disagree, match the live site and note it in the PR. If a state needs a decision that changes how the product looks or behaves outside that state, stop and list the question in the PR description instead of shipping it.

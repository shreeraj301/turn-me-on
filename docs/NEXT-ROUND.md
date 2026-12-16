# Next round of improvements

Work list after the second batch of switches shipped (17 Dec 2026). Do these in order. Read `AGENTS.md` and `docs/TOGGLE-STANDARD.md` first.

## 0. Before you touch anything

- **Pull the latest `main` and build on it.** The last two handovers were built on an old copy of `index.html` and had to be merged by hand. If your copy does not contain both the states work (`sw.js`, `404.html`, the jam screen) and the newest switches, stop and pull.
- **Paper Valley stays the default first screen.** Do not change the fallback in the router (`return found||items[0];`).
- **Never commit review screenshots or review tools to the repo.** Keep them in a separate review package. Commit only site files and docs.

## 1. Split the single file (do this first)

`index.html` is 7.26 MB and every batch adds about 2 MB. It is all base64 text inside one file: about 1.6 MB of CSS, several MB of JS, title fonts as TTF, every image as webp data, and the sound sample bank.

**Target structure, plain static files, no build step:**

```
index.html            markup only
404.html              unchanged behaviour, shares css/fonts where it can
sw.js
css/app.css
js/app.js             shared engine: router, input, physics, frame loop, effects
js/toggles/<slug>.js  one file per switch: its spec and renderer
fonts/*.woff2         convert every TTF to WOFF2, keep the same family names
images/<slug>/*.webp  real files, not data URIs
audio/samples.json    sample bank, fetched only when Sound is switched on
```

**Rules:**
- A new switch should be one new file in `js/toggles/` plus its images, with no edits to the engine beyond registering it.
- Load a switch's images when it is about to be shown, not all up front. The first screen must not wait for the whole collection.
- Keep the loader, no-script, 404, jam and offline states working. Update `sw.js` so the split files work offline after one visit: network first for HTML, cache the CSS, JS, fonts and images of the switches the visitor has opened. Version the cache.
- Update `vercel.json` headers: long cache (`immutable`) for fingerprinted assets if you fingerprint them, `no-cache` for `index.html` and `sw.js`.
- Update `docs/STATES-SPEC.md`, `AGENTS.md` and `README.md` wherever they assume a single file.

**Done when:**
- Every switch renders pixel-identical to the current live build, both states, at 1440 × 900 and 390 × 844. Animated parts (water, particles) may differ only in moving elements. Show the comparison.
- First visit on Slow 4G shows the first switch far sooner than today. Report bytes transferred before first paint and before the first switch is interactive, before and after.
- Sound still plays on the first interaction after switching Sound on.
- Offline after one visit still works. 404 still returns status 404.
- Zero console errors, zero external requests.

## 2. Window Seat at night

The night state is an empty blue panel. The shade has no fabric, no texture, no edge detail, and there is no sense of night outside.

**Fix:**
- Give the lowered shade real material: a slightly translucent pleated or ribbed plastic or fabric, with a moulded pull lip at the bottom, the same light direction as the frame.
- Let a little night through: faint moon or city glow bleeding around the shade's edges and through its texture.
- The transition should show the shade sliding over the sunset, not a cut to a blue rectangle.
- Check it next to Needle Drop and First Kiss at night. It has to look as finished as they do.

## 3. Full review of the new batch

Run Pass A and Pass B from `docs/TOGGLE-STANDARD.md` on each of Needle Drop, Window Seat, Test Pattern, Under Cover, Pop Up and First Kiss. Record results with the review table in section 6 of the standard. Fix anything that fails. Pay special attention to:
- reversal mid-gesture and re-grabbing during an animation;
- the two-handed gesture on First Kiss (either half inward) on touch, including two fingers at once;
- Under Cover's zip on a narrow phone: the tab must stay reachable and the drag must not scroll the page;
- sound: no stuck, doubled or clipped voices when switching toggles mid-sound;
- reduced motion: every new switch changes instantly.

Also fix on phones: **First Kiss's two strings run behind the wordmark and "All toggles"** at 390 px wide (the header is correctly layered above them, but the lines cut through the lettering). Bring the hanging points inward on narrow screens, or let the strings start below the header band, so nothing crosses the header text. Check every switch that hangs from above (Pull Cord, First Kiss) at 320, 390 and 844 px.

## 4. Refine the jammed recovery screen

The jam is the weakest state on the site.
- The crack is flat white lines on a rendered object. Render the fracture with the object (Blender), starting at the point where the bead is wedged and staying inside the rail.
- The bead reads as a squashed oval. Re-render it truly tipped, so its side wall and rim catch the key light.
- It is the only state you cannot touch. Add a resist interaction with the same spring feel as the 404: it grinds a few pixels and stops dead, with a haptic pulse where supported.
- Use one rule for track marks across the 404 and the jam (the 404 shows only On, the jam shows Off and On).
- "Try again" is a loud red outline pill. Restyle it as a quiet text link matching "Take me back", keeping the 44 px target and focus behaviour.

## 5. Sound for the original switches

Paper Valley, Split Flap, Aperture and Moonfold have no sound yet. Add it to the same standard as the new batch: engagement and release are distinct, sounds follow the physics, nothing plays before a gesture or with Sound off. If you use recorded samples, credit them in the README Credits section and in the page-source comment, never on the site. Show the sound switch on every toggle once all have sound.

## 6. Housekeeping

- Start `docs/TOGGLE-IDEAS.md` if it does not exist: log the concepts proposed for this batch, which shipped and which were rejected, with reasons.
- Update `docs/STATE.md` after each item: what shipped, what was skipped and why, what is next.
- Commit messages: `feat: add a new switch, handle with care` for a switch, otherwise a plain sentence with a type prefix. No em dashes, no emojis, no toggle counts in copy.

## Reporting back

For each item: what changed, how it was tested (emulator, real device, measured), screenshots or clips in the review package (not the repo), and anything left untested.

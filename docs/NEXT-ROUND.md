# Next round of improvements

Work list after the second batch of switches shipped (17 Dec 2026). Do these in order. Read `AGENTS.md` and `docs/TOGGLE-STANDARD.md` first.

**Status, 17 Dec:** items 1, 2, 4 and 5 shipped in the r18d merge (see STATE.md). Item 3 was reviewed in Chromium only; real phones and listening are still open.

## 0. Before you touch anything

- **Pull the latest `main` and build on it.** The last two handovers were built on an old copy of `index.html` and had to be merged by hand. If your copy does not contain both the states work (`sw.js`, `404.html`, the jam screen) and the newest switches, stop and pull.
- **Paper Valley stays the default first screen.** Do not change the fallback in the router (`return found||items[0];`).
- **Never commit review screenshots or review tools to the repo.** Keep them in a separate review package. Commit only site files and docs.

## 1. Split the single file

Done (17 Dec 2026). `index.html` went from 7.56 MB to about 110 KB. Images, fonts, sound and the app script are separate, fingerprinted files. Images load only when a switch is shown. Sound samples load only when sound is switched on. Every switch renders pixel-identical to the single-file build.

Still open from the original plan: one JS file per switch (`js/toggles/<slug>.js`). The engine and the switch renderers still share one script. Separate them so a new switch is one new file plus its images. Keep the content-hash naming.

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

## 4. Jammed recovery screen

Done. One open point: the jam shows both Off and On marks on its track, the 404 shows only On. Pick one rule and apply it to both.

## 5. Sound for the original switches

Paper Valley, Split Flap, Aperture and Moonfold have no sound yet. Add it to the same standard as the new batch: engagement and release are distinct, sounds follow the physics, nothing plays before a gesture or with Sound off. If you use recorded samples, credit them in the README Credits section and in the page-source comment, never on the site. Show the sound switch on every toggle once all have sound.

## 6. Housekeeping

- Start `docs/TOGGLE-IDEAS.md` if it does not exist: log the concepts proposed for this batch, which shipped and which were rejected, with reasons.
- Update `docs/STATE.md` after each item: what shipped, what was skipped and why, what is next.
- Commit messages: `feat: add a new switch, handle with care` for a switch, otherwise a plain sentence with a type prefix. No em dashes, no emojis, no toggle counts in copy.

## Reporting back

For each item: what changed, how it was tested (emulator, real device, measured), screenshots or clips in the review package (not the repo), and anything left untested.

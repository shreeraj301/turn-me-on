# Round 20 / Agent 3

## Built

**Pop Up** · The lever still sets 3 to 10 seconds. A tap or key sets six. Each cycle advances the loaf and blends two adjacent renders using actual elapsed time, so an early lift changes the result. The two slices differ slightly in heat, position and bounce. A rolled lip catches light above the hot wire and cooler basket guards. The mint shell has a finely textured finish, a recessed crumb tray and rubber feet. The ribbed lever carries a glazed countdown window. The original clock, release, announcements and sound calls remain in place.

**Aperture** · The original 50 mm frame and numbered ring surround nine overlapping leaves. Their curved cutting edges also clip the view of the rear element. The ring takes up a small amount of play before the follower catches up. The pupil radius halves every two stops. At full opening you can see the barrel, recessed glass and out-of-focus points of light. As the stop closes, the rear light disappears behind metal while the front window stays visible.

**Split Flap** · The existing DARK and LIGHT faces sit between stacks of cards, retaining clips and toothed drum edges. Each printed half swings through perspective around the hinge. The drive clears five staggered retainers. Gravity assists a downward fall and resists an upward flip. Each leaf strikes its stop, rebounds and settles independently. Tap direction and swipe reversal remain intact.

## Research

- [NZASE, The Science of Toasters](https://nzase.org.nz/wp-content/uploads/2025/05/NZASE-Backgrounder-The-Science-of-Toasters.pdf) informed the spring carriage, nichrome wire and supports.
- [Consortium for Educational Communication, Bread](https://ceclms.nic.in/webpath/curriculum/Module/FDTECH/Paper04/12/downloads/faq.pdf) informed the different response of dry crust and moist crumb.
- [Photography training manual, aperture settings](https://navytribe.com/wp-content/uploads/2015/11/navedtra-14333.pdf) informed the curved metal leaves.
- [Canon Science Lab, Lens Coatings](https://global.canon/en/technology/s_labo/light/003/03.html) informed the faint coloured reflections at successive glass surfaces.
- [Nikon, Bokeh for Beginners](https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/bokeh-for-beginners) informed the soft rear highlights and their relationship to the stop.
- [Scott Bezek, open split-flap modules](https://github.com/scottbez1/splitflap/releases) informed the separate drums and stacks of printed flaps. The reversible drive is a concession to the swipe gesture.

## Assets

The six WebPs each contain five 608 × 448 frames stacked vertically, 608 × 2240 overall. I generated the cut-face textures together, then used an offline software renderer to extrude their silhouettes through depth and project the crust and face into each frame. The browning model varies with local texture, distance from the rim, loaf variety, heater pattern and height. The last stage adds isolated char. The site loads the six strips through Pop Up's existing asset list. The app draws flat sprites from those renders. No 3D model files or runtime dependencies are needed.

| File | Subject | Bytes |
| --- | --- | ---: |
| slice0.webp | White sandwich | 348598 |
| slice1.webp | Milk bread | 359184 |
| slice2.webp | Wholemeal | 431144 |
| slice3.webp | Sourdough | 446008 |
| slice4.webp | English muffin | 347760 |
| slice5.webp | Sesame bagel | 378280 |

All other new detail is drawn in Canvas. Existing painted plates stay in the repository.

## Your extras

- **Pop Up** · Sesame bagel, asymmetric slice heating, slight offset between crusts, abrasion along the slot, enamel pits, drifting room light, rubber foot grooves, tray pull, lever ticks, finger ribs, dial glare, wire guards, softer steam and a darker plume late in the cycle.
- **Aperture** · Tangential blade seams, brushed metal, separate front and rear parallax, multicoloured window ghosts, small dust flecks, concentric light traps, edge bevels, restrained idle drift and highlights hidden by the stop.
- **Split Flap** · Slotted screws, small chips at fasteners, corner clips, layered card edges, satin ink, exposed drum teeth, rotating pin slots, edge glints, varying rebound strength and slow reflection travel.
- **All** · Idle reflections use delayed redraws only in the open view. Reduced motion stops them. Static layers are cached.

## Tested

Local HTTP from the pinned checkout in headless Chromium 158. The screen recordings are silent. The filename suffix follows the accessible checked state, so Aperture on means open and Split Flap on means DARK.

| Switch | Pass A, appearance | Pass B, input |
| --- | --- | --- |
| Pop Up | Both states, all six loaves, heating and release | Shallow start, automatic stop, early lift, touch cancel, Space and Enter |
| Aperture | Open, intermediate and stopped down | Drag through centre, reverse, touch cancel, Space and Enter |
| Split Flap | Both faces, intermediate cards and hinge | Swipe both ways, reverse, touch cancel, Space and Enter |

Checked 390 × 844, 820 × 1180, 844 × 390 and 1440 × 900, plus the phone and desktop All toggles grid. Exercised fullscreen, rotation, rapid taps at all three speed settings, partial drags and navigation. Checked touch emulation, mouse, reduced motion, switch roles and aria-checked. Pop Up returned to off with “Pop Up off, toast is ready” in the live region in normal and reduced motion. No console errors in the final runs. The screens folder has before and after PNGs for both states on phone and desktop, and one WebM per switch.

Frame intervals in milliseconds at 390 × 844, CSS pixel ratio 1. For each row I sampled 149 consecutive requestAnimationFrame intervals, triggering the switch at frames 0, 45, 90 and 135. The CPU slowdown is Chromium emulation. Screen capture was off during timing.

| Switch | CPU | Mean | Median | 95th percentile | Over 20 ms |
| --- | ---: | ---: | ---: | ---: | ---: |
| Pop Up | 1× | 17.0 | 16.7 | 16.7 | 1 |
| Pop Up | 4× | 23.7 | 16.7 | 33.4 | 30 |
| Aperture | 1× | 16.7 | 16.7 | 16.7 | 0 |
| Aperture | 4× | 32.4 | 33.3 | 50.0 | 115 |
| Split Flap | 1× | 16.7 | 16.7 | 16.8 | 0 |
| Split Flap | 4× | 18.3 | 16.7 | 33.3 | 12 |

All three missed sustained 60 fps under 4× slowdown. Aperture had the most missed frames. These measurements include browser scheduling and the shared page. They do not establish physical phone performance.

## Not tested

Physical Android or iOS, screen reader speech, hardware haptics, audible sync, Firefox, Safari, production caching, offline upgrade and deployment. I did not time every possible bread and lever combination or test every gesture at every speed. The local browser tests used fresh contexts with service workers blocked.

## Sound cues needed

No audio files, keys or calls changed. Use the mechanical crossings below for synchronization. A fixed delay from the tap will drift at different speeds or after a reversal. Keep the current mute and reduced motion rules.

### Pop Up

- At first lever contact, a soft fingertip tap on hard plastic. Follow lever velocity with a short dry rail scrape. Stop on release or cancellation.
- At 17% downward travel, a quiet pawl tick. At drag lock on release, or 89% travel for an automatic descent, a firmer steel catch and low casing knock.
- When locked above 80.6% travel, start a faint warming filament sound. Let it grow with heat and fade at unlock. The numeric countdown is silent.
- At the selected 3 to 10 second expiry from lock, or an early lift beyond 17 design units, release the spring with a short metallic snap. Tap and keyboard default to six seconds.
- At the first upward crossing below 0.5% travel, a basket stop thump with a short spring ring. At each slice's first return to zero height with speed above 66 design units per second, a softer hollow bread landing. Avoid a second full hit on rebound.
- From 0 to 780 ms after the stop, sparse dry crumb taps on contact. From 210 ms to 2.52 seconds, a very soft cooling crackle matching the steam, stronger after 8.5 seconds of heat.

### Aperture

- On contact, a muted rubber grip. While turning, a fine lubricated ring rub proportional to speed, dropping out on release once the ring rests.
- At each crossing 0.84 of a detent from the previous index on the eight-step scale, a spring-ball click. Give indices 0 and 8 a slightly firmer mechanical stop.
- At each 0.106 change in normalized iris travel since the last blade cue, a quiet brushing of overlapping leaves. End as the follower settles. Keep reflections silent.

### Split Flap

- At the start of motion, a subdued geared drive. At normalized carrier positions 0, 0.139, 0.293, 0.415 and 0.56 going forward, a fine pawl release. In reverse, use those positions plus 0.44 in descending order.
- As each leaf crosses half travel, a light flutter. At 0.999 or 0.001 travel, a sharp plastic slap or softer felt stop. Pan by module. Suppress a new hit until it has moved more than 0.055 from its stop.
- At actual rebound contact, a much quieter tick if audible. Let the housing ring briefly from the last impact. Stop the gear sound at rest or cancellation.

## Engine requests

At merge, regenerate both gallery posters for each switch, hash the six new strips and three modules, update shared references and bump the edition together. Preserve old cached paths for existing tabs. No new runtime API is required. The supplied files keep their original module names and r18g queries.

## Ideas not built

A full ray-traced lens prescription, individual removable toast meshes, an opening crumb tray and a complete alphabet drum. The current focus is on the visible movement and a single accessible control per object.

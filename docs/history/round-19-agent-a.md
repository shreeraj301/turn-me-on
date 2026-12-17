# Turn Me On • Round 19 • Agent A

## Built

**Pop Up.** Push past 17% of the lever travel to engage the catch. Let go above that point and it springs back. The knob previews a setting from 3 to 10 seconds as you pull down. Releasing starts that setting. Tap, Space and Enter use 6 seconds. The timer counts real seconds at every motion speed. Pull up about one ninth of the stroke to finish early. Leaving the open switch pauses the timer, including in All toggles.

The elements brighten, the chrome darkens and heat rises over the slots. White, brown, sourdough and bagel halves cycle through the basket. The first three reuse the existing crumb texture. The bagel has a separate cut face and an unheated outer rim. Elapsed time controls edge colour, grill marks and mottling. Smoke starts at 8.5 seconds. At zero the switch clears its checked state and writes “Pop Up off, toast is ready” to the existing status region. A spring throws the slices to slightly different heights and angles, with loose crumbs and fading steam. Reduced motion keeps the countdown and instant changes of pose.

**Under Cover.** The slider locks where released. The tab swings down while the cloth relaxes around it. At least 50% of the tooth run open counts as on. A tap or key completes the trip to the opposite endpoint. At halfway, a low sun sits between two ridges with a reflection on the water. Fully open, the pouch reveals woodland fireflies, a lighthouse or a waterfront skyline. After a full opening, returning to 52% or less advances the destination under the sunset. Small adjustments near the stop keep the current view.

The design draws on [YKK’s description of slider locks and interlocking teeth](https://lyncs.ykkfastening.com/PDF/Fastening_HP.pdf) and [the National Weather Service’s stages of twilight](https://www.weather.gov/lmk/twilight-types). The visible horizon gives the half-open view its own focal point before the stars and artificial lights take over.

**Living Tide.** The water travels from a shallow film over the bottom to the upper rim. A drag leaves the level where released. At least 50% of the vertical travel counts as on. Tap or use the keyboard for a full drain or refill. Longer strands touch down first. Surplus length curls along the floor and lifts at the rounded corners. As support falls, the bell spreads and develops unequal folds. On refill the folds lift, the fringe trails behind and the pulse returns.

**Paper Valley.** Fibres and paired light and dark crease lines follow the mountain faces. Contact shadows anchor the cabins. The ceramic rim has tiny pits and the disc catches a grazing reflection. The paper flexes slightly behind a reversal and settles after release.

**Needle Drop.** The platter has a machined lip and a narrow contact shadow. Groove bands catch the room light while dust and scratches turn with the record. The raised arm casts a softer shadow and its suspension settles on contact.

**Aperture.** The blade pack follows the ring through a damped spring and the existing cam clearance. Each leaf has a bright bevel and a shadow along its overlap. The turning barrel carries wear through stationary light. Two coating reflections move at different depths.

## Your extras

- **Pop Up** previews the seconds before release, so a user can adjust the depth without starting a batch.
- **Under Cover** gathers the fabric when pulled off axis and releases it after the slider locks.
- **Living Tide** lets the rounded tank corners bend the longest strands back up the glass.
- **Paper Valley** lets fast changes of direction flex the folded scenery for a moment.
- **Needle Drop** lets the seated stylus follow a slightly eccentric groove once per revolution.
- **Aperture** adds a faint second reflection that travels against the first as the viewer moves.

## Tested

Served the pinned checkout and the edited site over local HTTP. Used headless Chromium 158 with Playwright, 1 CSS pixel per screenshot pixel, touch emulation on the portrait phone and tablet, and mouse input on desktop. The service worker was blocked to avoid stale files under the deliberately unchanged names.

| Check | Result |
| --- | --- |
| All six at 390 × 844, 820 × 1180 and 1440 × 900 | Checked both endpoints and the All toggles grid. |
| Touch, mouse and keys | Checked taps, drags, Space and Enter. The accessibility tree exposed switch names and checked states. |
| Reduced motion | Checked touch and keys at 390 × 844 and 820 × 1180. The two continuous controls retained partial positions through a gallery visit. |
| Motion and layout | Sampled quarter, half and three-quarter travel, reversals, rapid taps, out-of-bounds drags and synthetic pointer cancellation. Exercised 1×, 0.5× and 0.25×, desktop fullscreen and 844 × 390 rotation. |
| Pop Up | Checked a sub-latch release, 3, 6 and 10 second settings, all four breads, early lift, automatic off and the status message. A reduced-motion cycle paused through more than six seconds in the gallery and finished on return. |
| Under Cover and Living Tide | Checked partial holds on both sides of the threshold, three night views, low-water folding and refill. |
| Diagnostics | No console errors or external requests in the final local checks. All six modules passed syntax checks. |

The before and after folders have matched phone and desktop captures. Each filename uses the announced switch state. Aperture is on when the iris is open. Additional desktop shots show the toast results, twilight, night views and intermediate water levels.

### Frame timing

**The 4× slowdown missed the 60 fps target.** The table gives median milliseconds between scheduled animation frames at 390 × 844. Lower is better. Each sample covered two taps after warmup. The last column is the 95th percentile of the time spent inside the edited app’s frame callback at 4×. It excludes work the browser finishes later, such as painting and compositing.

| Switch | Original at 4× | Edited at 4× | Edited at normal CPU | Edited callback p95 at 4× |
| --- | ---: | ---: | ---: | ---: |
| Pop Up | 16.7 | 16.7 | 16.7 | 5.7 |
| Under Cover | 33.2 | 16.7 | 16.7 | 7.7 |
| Living Tide | 83.3 | 83.2 | 16.7 | 13.4 |
| Paper Valley | 33.4 | 33.4 | 16.7 | 20.9 |
| Needle Drop | 16.7 | 16.7 | 16.7 | 2.6 |
| Aperture | 50.0 | 50.0 | 16.7 | 5.8 |

These short samples vary with host load. At normal CPU speed, Living Tide and Aperture still missed individual frames. Their 95th percentile frame intervals were 33.4 and 33.3 ms. The other four were 16.8 ms. Optimizations include cached coils and bread faces, fewer slider calculations, fewer strand samples at small sizes and a single cached platter surface. Check Living Tide, Aperture and Paper Valley first on a physical phone.

## Not tested

- Physical phones, high-refresh displays, Safari, Firefox, hardware vibration and audio playback.
- Spoken output in VoiceOver, TalkBack or NVDA. The checks covered browser semantics and status text. Touch-to-display latency within one frame and sustained 60 fps on a mid-range phone remain unverified.
- Production cache migration, offline updates and post-merge deployment. The supplied filenames and edition r18f are unchanged.

## Sound cues needed

The existing sound calls, keys and banks are unchanged. These are timing notes for the sound pass.

| Moment | Real sound |
| --- | --- |
| Pop Up crosses 17% on the way down, then catches on release | A short spring scrape and a muted pawl click. Check against the existing catcher. |
| Each whole second drops on the knob while the open toaster runs | A quiet, dry clockwork tick. Stop immediately on lift or pause. |
| Countdown reaches zero or the lever is lifted | A latch release, then spring chatter as the carriage reaches the top. Check the existing spring and pop before layering anything. |
| Each slice lands after the launch | Two light, unequal bread taps and a few dry crumbs on metal. |
| Under Cover stops between teeth and the tab falls back | One small brass tap against fabric at the first return through vertical. |
| Living Tide reaches its last shallow layer, then refills | A short drain gulp as the bell settles, then a low water lap as the rim lifts. |

No additional cues requested for Paper Valley, Needle Drop or Aperture.

## Engine requests

No shared change is needed for these controls. At merge, refresh the hashes, references, edition and gallery posters together. A full page reload restores the engine’s binary state. To preserve exact partial levels, bread progress and the selected night scene across a reload, the engine would need optional per-switch session data. Within a page the modules keep those details through gallery visits. A shared performance trace on a physical phone would help separate drawing time from compositing time.

## Ideas not built

Two other directions for Under Cover:

- A sleeper train at dusk. At halfway the last lit platform passes the opening, then a night landscape takes over.
- A low-tide rock pool. At halfway the surface mirrors the sky, then the opening widens into a submerged view of luminous plankton.

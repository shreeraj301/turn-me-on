# Turn Me On / Round 20 / Agent 2

## Built

**Window Seat**  
The window sits higher to leave room for a recessed bell below and a ribbed indicator above. A press sinks the cap into the socket. Release lights the ring and the indicator. Tap again to cancel. I kept the request latched because someone walking past does not confirm that they have taken the call. The attendant blocks light from the aisle more strongly on the liner than on the luminous view through the pane.

The wing is anchored at the root. Its tip moves with the two lights, separately from the drifting horizon. Two feathered banks of the existing sunset clouds cross the view at 7 and 25 drawing units per second. Each wraps over 650 units. The closed shade is a tinted solar screen with an opaque pull rail. This lets the moon, river, streets and wing remain visible at night. The original detents and spring response remain in place. I matched the drag distance to the new rail travel.

**Moonfold**  
Five paired faces include the original artwork. On entry the module chooses a pair at random, excluding the previous pair. When turning the fan over, the reverse shows the companion print. Once both faces have appeared, the next turn starts a new pair while the guards meet. The last pair is remembered across same-tab reloads when session storage is available. The grid does not start a new selection. Each pleat takes a narrowing sample of the flat print toward the outer edge, so the illustration follows the opening angle. Pasted edges are darker and the thin paper transmits warm light.

**Paper Valley**  
I removed the scored lines and bright torn edges. Both plumes now start at painted chimney caps inside the moving landscape layer. Hot smoke rises fastest at the mouth. As it climbs it slows, spreads, loses opacity and carries earlier gusts upward. Warm light catches the base at night. This is an age-based approximation of a buoyant plume. The ceramic border carries local chips, hairline cracks, dust and rubbed highlights. The disc keeps its original travel, with fine tooling marks and a patch of wear where a thumb would rest.

## Research

- [737 Flight Attendant Manual, passenger calls](https://737playbook.cn/wp-content/uploads/2023/04/737-6-7-8-900-TBC_FAM_%E4%B9%98%E5%8A%A1%E6%89%8B%E5%86%8C.pdf#page=120) informed the blue indicator and separate call action. The wall placement follows the brief.
- [Kansas State University, aircraft lighting](https://www.salina.k-state.edu/professional-education/uncrewed-training/documents/Octo2024-Mizzou-SlidePresentation.pdf#page=29) informed the green right wing light and white strobe.
- [Kyoto folding fan makers, production process](https://sensu-uchiwa.or.jp/w/wp-content/uploads/2023/06/fun_eng.pdf#page=39) informed the decorated paper, folds and bamboo construction.
- [CALPUFF user guide, plume rise](https://www.calpuff.org/calpuff/download/CALPUFF_UsersGuide.pdf#page=80) informed the distinction between upward momentum and wind drift.
- [Ceramics-Silikáty, glaze damage](https://www.ceramics-silikaty.cz/index.php?id=1760&page=cs_detail_doi) informed the distribution of crazing and abrasion.

## Assets

| New WebP | Method | Pixels | Bytes |
| --- | --- | --- | ---: |
| window-seat/wing.webp | Generated transparent cutout, resampled for the pane. Moonlight is applied in canvas. | 1064 × 532 | 78,944 |
| window-seat/city.webp | Generated painted aerial panorama, downsampled | 1400 × 700 | 337,918 |
| moonfold/seasons.webp | Generated eight-panel print sheet from the original fan reference. The renderer insets the panel edges and maps them onto the pleats. | 1254 × 1254 | 1,023,176 |

The existing module asset loader fetches these with their respective switches. No new runtime dependency or external URL. No audio changes.

## Your extras

- Window Seat adds lightly scuffed rails, small changes in reflected light with pointer position, layered turbulence, a steady green navigation core with a brighter pulse, a paired white flash, a fluted indicator lens, a travelling bell cap and softer shadow transmission through acrylic.
- Moonfold adds Fuji and cranes, autumn maples and a pagoda, sailing junks, and blossom branches with swallows. The lacquer and rivet reflect hand movement. A light draft moves the cord and silk ends by different amounts, alongside the existing two-joint swing.
- Paper Valley adds local glaze losses, edge dust, mild print bleaching, a shifting rim reflection, disc wear, staggered cabin flicker, a drifting aurora and a breeze influenced by the pointer. Existing moving trees and lake shimmer remain.

## Tested

I served commit `b75b825` locally, captured both original states, then tested the changed modules in headless Chromium 133. I used a software renderer with service workers blocked. The 24 PNGs show both states before and after at 390 × 844 and 1440 × 900. Each silent MP4 is a browser screencast of the local build. Window Seat begins with the shade open, which is its checked state. Moonfold and Paper Valley begin in daylight, which is unchecked.

| Switch | Pass A, appearance | Pass B, interaction |
| --- | --- | --- |
| Window Seat | Checked the two endpoints, intermediate shade positions, wall clearance, fullscreen and grid. Fixed a hard edge in the wall light. | Operated the bell and shade separately. Checked the latched indicator, double flash, and shade travel. |
| Moonfold | Checked paired prints, turnover, pleats, pivot, fullscreen and grid. | Repeated opening via the grid produced pair indices 2, 3, 4, 1, 2, 3, 2, 4. No adjacent repeats. |
| Paper Valley | Checked both caps, mid-travel sunset, glaze, fullscreen and grid. | Checked travel in both directions and watched for smoke detaching as the scenery moved. |

At 390 × 844, 820 × 1180, 844 × 390 and 1440 × 900 I checked tap or click, pointer drag, Space and reduced-motion Enter. The switch role and checked value changed as expected. The small layouts used touch emulation for taps. Drags used mouse input. Additional checks included partial releases, reversals, repeated taps, Escape during a drag, resizing, and switching routes. I exercised all three speed settings. No page exceptions or console errors appeared in these runs.

### Frame timing

I measured the time between starts of consecutive canvas draws during four taps with a 725 ms wait after each tap, including settling time. The test used 390 × 844 at device scale 2 with normal CPU and Chrome DevTools 4× throttling. This measures draw cadence, including intentional idle gaps. It does not measure GPU presentation. One frame at 60 fps allows 16.7 ms.

| Switch | CPU | Intervals | Median ms | Mean ms | 95th percentile ms | Worst ms |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Window Seat | 1× | 140 | 28.15 | 33.37 | 45.3 | 143.1 |
| Window Seat | 4× | 60 | 184.75 | 184.52 | 314.6 | 326.7 |
| Moonfold | 1× | 172 | 20.5 | 21.75 | 25.8 | 98.8 |
| Moonfold | 4× | 74 | 109.35 | 119.58 | 201.2 | 286.6 |
| Paper Valley | 1× | 192 | 16.6 | 18.05 | 26.1 | 125.7 |
| Paper Valley | 4× | 79 | 78.9 | 84.95 | 135.8 | 145.3 |

All three missed sustained 60 fps on this software renderer. At 4× the motion was visibly stepped, especially in Window Seat. The slowest intervals include changes of scene and first use of cached artwork. For the next performance pass I would profile rasterization and compositing on a physical phone before choosing a lower resolution.

## Not tested

Physical phones, Safari, real screen reader speech, physical haptics, audio playback, offline cache replacement, live deployment, pointer capture loss at the OS boundary and long battery runs remain unverified. The speed stress pass exercised selected sequences at each rate. I did not test every possible interruption at every speed. The frame samples above describe this machine only.

## Sound cues needed

Timings below are at 1×. Keep mechanical cues tied to travel, so slow playback and dragging remain synchronized. All existing sound calls and assets are unchanged.

- Window Seat call cap starts moving on pointer down. A soft plastic take-up belongs in the first 20 ms. On valid release at 0 ms, use a short spring contact, followed by the passenger call chime at +60 ms when lighting up. On cancellation by a second press, use the return click alone. The passing attendant starts at +2700 ms from activation, crosses centre at +3470 ms and clears by +4240 ms. Use a quiet cloth pass with two muffled aisle footfalls around +3020 and +3670 ms. Omit the pass when cancelled, hidden or reduced. The aircraft bed can be a low continuous cabin wash while open, with more high frequencies as the shade rises. Wing lights stay silent.
- Window Seat shade already has rail friction and endpoint contacts. Start friction inside 0.7% to 99.3% travel when moving and let the pull rattle decay over roughly 200 ms after the 0.4% or 99.6% stop.
- Moonfold already has the paper and bamboo events. Paper rub recurs after a change of 12.8 percentage points of fan spread. Guard contact is below 1.8% spread and binding tension lands above 99.9%. The turn of the print itself stays silent. If audible, a faint silk brush should lag the end of the opening by about 120 ms.
- Paper Valley already releases the magnet at 2.7% travel, rubs at increments over 0.9% and seats within 0.3% of either end. Keep the muted felt slide and a short glazed ceramic tick. The painted smoke, stars, water and trees need no discrete effects.

## Engine requests

During integration regenerate the shared grid posters and update hashes, references and edition together. The current fallback posters can briefly show old artwork before the modules load. The call latch is an extra pointer gesture. The main switch continues to announce shade state. If the call latch also needs speech, expose a shared live status callback to announce call requested and call cancelled without adding a second focus target.

## Ideas not built

A fully deformable wing mesh, a weather simulation, independently lit relief on every gold ink stroke and a fluid solver for smoke were outside this pass. The wing uses a root-pinned shear, the call light stays on until cancelled, and the painted valley uses a reduced plume model.

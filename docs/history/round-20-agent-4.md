# Turn Me On • Round 20 • Agent 4

## Built

This patch starts at b75b825. It changes only the three assigned modules and their six grid posters. All three retain the original switch controls, accessible labels, file names and r18g references. Audio calls and assets are unchanged.

### Living Tide

The same translucent bell now swims, flattens against the floor and regains its shape. A quick contraction pushes it up. The margin relaxes more slowly, with a smaller lift during recovery and a glide between pulses. A pulse takes about 2.06 seconds in still, full water. The four frilled oral arms, fine fringe, branching canals and four horseshoe-shaped gonads remain visible through the bell.

As the water falls, the fringe meets the floor first. Spare length coils against the glass. The bell spreads into a wet disc, the internal structures flatten with it and a thin pool extends beyond the rim. Pumping stops without water support. The surface and glass still catch moving light. As the tank fills, the folds relax before the jelly lifts away. The original hand-set water level is preserved.

### Test Pattern

Power now controls the horizontal and vertical scan, beam brightness, colour and phosphor decay separately. The picture grows through a short burst of snow and briefly wavers as it locks. A warm restart is quicker. On shutdown the picture loses colour, collapses to a horizontal line and shrinks to a spot. The previous bars linger faintly behind it. The spot fades completely. A reversal starts from the current picture.

The bars bow under curved glass. The colour edges separate slightly towards the sides. Fine mask detail falls away at small sizes. The speaker holes have raised rims and dark backing. The power key sits in a fixed well, travels inward, latches and rebounds. The cabinet retains its original orange finish.

### Under Cover

Each half of the zipper has a reinforced tape edge, a row of stitches and stamped brass teeth. The narrow waist and rounded head of each tooth fit between the opposite row. The teeth separate around the slider as the fabric gathers. A pinned metal pull has a red enamel inset and a real opening through which the fabric shows.

The slider still holds at release. Half travel reveals the sunset. The existing rotation advances after a full opening and a return through 52 percent. Reopening reveals the next of the forest, lighthouse and city. The original forest plate is still read from the existing shared path. No Window Seat files changed.

## Research

- [Aurelia anatomy](https://www.gcwk.ac.in/econtent_portal/ec/admin/contents/157_18ZC101_2020120608325782.pdf#page=13) informed the positions of the oral arms, canals and horseshoes.
- [Aquatic locomotion and the moon jelly stopping vortex](https://pmc.ncbi.nlm.nih.gov/articles/PMC8767207/) informed the smaller second lift during recovery. [Stanford field photograph](https://steinbeck.stanford.edu/sites/g/files/sbiybj20826/files/media/file/jane_barrer_2018s_0.pdf#page=24) informed the wet, flattened shape on the floor.
- [CRT picture tube reference](https://repairfaq.org/sam/crtfaq.htm) informed the colour mask, convergence and glass. [Radio and Television Data, illustrated faults](https://www.worldradiohistory.com/Archive-National-Radio-News/RADIO-%26-TELEVISION-DATA/Radio-%26-Television-Data-1953.pdf#page=10) shows the line produced when vertical deflection stops. The timings are tuned for this set.
- [YKK zipper structure](https://www.ykkindia.com/public/frontend/assets/images/catalogue/YKK-Zipper-Catalogue.pdf#page=10) and [YKK pull catalogue](https://lyncs.ykkfastening.com/PDF/DECORATIVE_PULL2021.pdf#page=24) informed the tape, meshing elements, pivot and pierced metal pull.

## Assets

The moving artwork is drawn in Canvas with existing painted source plates. There are no new image paths, fonts, libraries or external runtime requests. Each replacement below was rendered from its module at rest and encoded as a transparent 560 × 336 WebP.

| Switch | Off poster | On poster |
| --- | --- | --- |
| Living Tide | pose-0.af93200a7a.webp, 16,858 bytes | pose-1.d60b18d31e.webp, 25,090 bytes |
| Test Pattern | pose-0.017f6ab71a.webp, 18,334 bytes | pose-1.e371b56f9a.webp, 34,966 bytes |
| Under Cover | pose-0.b58ae27672.webp, 37,378 bytes | pose-1.2bd018db31.webp, 36,792 bytes |

## Your extras

- **Living Tide** adds a weaker recovery thrust, uneven branching canals, a changing view of the stomach, alternating frill twists, delayed strand motion, floor coils, a transparent tissue edge, a pool with beads of water and a moving wet highlight. Pointer movement shifts the glint and the supported jelly's drift.
- **Test Pattern** adds residual heat, brief sync wobble, receiver snow, a subtle travelling brightness band, edge colour separation, a window reflection, a small pilot lamp, a worn power mark, speaker cloth, mould seams and hairline scuffs. The pilot follows power without a separate control.
- **Under Cover** adds twill, a stitched outer border, raised cords, stray threads, puckering under load, crimp details, riveted stops, moving glints and a hanging enamel tab. The sunset gains cloud wisps and moving bird wings. The forest gains mist and stream glints. The coast gains moon haze. The city gains changing waterfront lights and reflections.

## Tested

I served the original and edited builds separately over local HTTP. Tests used headless Chrome for Testing 131 on Linux. The archive contains 24 WebP screenshots, before and after, on and off, at 390 × 844 CSS pixels with 2× density and 1440 × 900 with 1× density. The three silent WebM screen recordings are 1080 × 720.

- All three switches passed two drags, tap or click, Space, and reduced-motion Enter and Space at 390 × 844, 820 × 1180, 844 × 390 and 1440 × 900. Each action produced the expected checked value. Taps used touch emulation on the smaller sizes. Drags used a mouse pointer.
- At phone width I checked the switch names and roles in the accessibility tree, 0.5× and 0.25× taps, reduced-motion drag, rotation mid-transition and returning to the grid. I inspected the grid on phone and desktop and fullscreen on desktop. The final runs logged no console errors or uncaught page errors.
- The water grip stayed at the same height in two samples 1.15 seconds apart. The released zipper moved less than 0.04 CSS pixels between samples as the tab settled. I inspected sunset, lighthouse, city and forest. The TV recording shows the line and spot at normal and half speed.

For timing I used the same 390 × 844, 2× density profile for both builds. Each 2.4 second requestAnimationFrame sample triggered the switch at the start and again after 1.2 seconds. I repeated it with DevTools 4× CPU slowdown. Values below are browser frame intervals in milliseconds. Smaller is better. The measurements include idle intervals and do not measure hardware presentation.

| Switch | Normal mean / p95 | 4× mean / p95 | Original mean | Original 4× mean |
| --- | ---: | ---: | ---: | ---: |
| Living Tide | 29.0 / 49.9 | 172.6 / 266.7 | 26.2 | 141.7 |
| Test Pattern | 17.0 / 16.7 | 66.2 / 150.0 | 17.5 | 41.0 |
| Under Cover | 18.4 / 33.3 | 64.5 / 83.4 | 17.3 | 42.4 |

None sustained the 16.7 ms target. Test Pattern came closest at normal speed. Living Tide was the slowest. All three stuttered under 4× CPU slowdown, with longer mean intervals than the original build. These short runs on a headless host cannot establish phone performance.

## Not tested

No physical phone, tablet, VoiceOver, TalkBack, NVDA, Safari, Firefox, audio listening, haptics, offline deployment or real device battery test. I checked the accessibility tree and state changes. Spoken announcements remain unverified. I did not run every possible flick, pointer cancellation or interruption at every speed.

## Sound cues needed

These are handoff cues only. Reference times use 1× simulated time, stepping the original controls from rest at 240 Hz. For direct input, use the events below. The hand can pause or reverse at any point.

### Living Tide

- Start the water movement on the first change of fill or drain. Follow flow strength and direction continuously. Use a hollow glass wash with a lower gurgle while draining.
- On the first wall impact, use a short slap against glass on the nearer side. Centre taps reached the wall at about 313 ms draining and 317 ms filling. A drag triggers after more than 40 percent travel and the wall travel delay.
- At spray launch, use a light spray tick. At re-entry, use one soft droplet sound for the cluster. A foam bubble leaving the surface gets a hollow pop only above radius 3.7 and age 370 ms.
- When the bell reaches the floor and support disappears, let the wash reduce to a thin wet settling sound. No body impact or repeated pulse sound. End the tail when flow is quiet and foam has cleared. A sample settled at 1.45 s draining and 1.75 s filling. Spray varies between runs.

### Test Pattern

- The switch contact gives a short hard plastic click with a small spring return. The automatic key reached the off contact at 42 ms and the on contact at 54 ms. Drag contact occurs above 77 percent depth.
- At 62 ms after the on contact the tube starts. Use a muted transformer thump, light glass crackle and a low hum. Snow rises 80 to 250 ms into a cold sweep and clears by 510 ms. Colour locks by 840 ms. Scale the sweep by the residual heat.
- From the off contact, cut the sustained hum, allow a short falling electrical tail as the line forms at 158 ms, and fade a faint static tick as the spot forms at 409 ms. The last light vanishes by 1.32 s. No persistent high whistle.

### Under Cover

- At take-up, use the small metal eye lifting against its pin. Start the rasp when the slider moves. Each change in the nearest of 38 travel steps is a possible tooth tick, spaced at least 21 ms apart. On an automatic run the first was at 17 ms and the last at 533 ms.
- Blend in the fabric rub as travel intensity crosses 0.19. Stop the rasp with the hand. A partial release needs only a quiet tab swing, with no end-stop sound.
- At less than 0.4 percent or more than 99.6 percent travel, use a single brass stop tap with a short enamel and metal return. The automatic run hit the stop at 600 ms in either direction. Scene changes are silent.

## Engine requests

Please rehash the modules and posters and update references at merge as planned. Profile canvas compositing on a physical mid-range phone before release. A way to measure actual paint time independently of scheduled idle frames would help separate drawing cost from browser scheduling.

## Ideas not built

The jelly uses an animated surface and delayed strands. It does not simulate a full fluid volume. The TV models a particular older set with visible shutdown collapse. It does not emulate a specific tube electrically. The visible ghost is temporary phosphor persistence. The zipper uses constrained tape curves and local folds. Individual yarn tension and tooth collisions are approximated.

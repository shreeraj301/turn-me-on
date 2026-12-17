# Turn Me On, round 20, Agent 1

## Built

The base is b75b825. Only three modules and their six existing posters changed. The shared site, audio calls, file names and edition r18g are untouched. Nothing was pushed.

### Pull Cord

One continuous woven flex now enters a screw clamp and threaded neck. A lock ring seats the red shade. The old opaque bulb was part of both painted images, so a mask removes it. A new inner reflector sits behind clear glass, a pressed stem, lead wires, fine supports and a coiled tungsten filament. The rear rim bends where it passes behind the bulb. The wire goes from copper through orange to cream as it heats. Its light falls away before the last trace of orange disappears. A separate brass switch housing carries the bead chain and weight. Gravity and the changing chain length determine how quickly it swings. The shade reacts to the pull and the weight rolls on release.

### First Kiss

The pair hangs from a brass rail where there is room above the lamps. Upright phones retain two small ceiling mounts below the header. Each braided lead runs directly to its pivot. A darker glass edge, reflected window, warm centre and fine bright line at the seam give the halves thickness. The shadows follow the moving glass and the lit pool follows the pair.

Each side has a swinging cable, a rotating shade and a damped stretch spring. The two sides share a constrained seam after contact. The attraction uses a softened inverse square law with distance and alignment falloff. Pulling apart takes 56 scene units at the equator, less with leverage at the edge. Attraction stays disengaged until the gap opens to 94 units. This keeps a clean break from immediately latching again.

### Needle Drop

A fresh session starts off, with the cartridge parked. The existing session memory still restores the last choice. The dust and scratch layer on the record is gone. A machined platter edge rotates beneath the clean pressing. The arm lifts, slews, lands and compresses at the tip. Contact slowly advances the stylus while the existing eccentric groove moves it slightly each revolution. The speed varies gently around 33⅓ rpm. The case and controls carry the wear.

## Research

- [Lighting DIY, switched E27 holder](https://www.lightingdiy.com/lamp-holders-with-dimmer-or-switch/59-1535-metal-e27-lamp-holder-with-switch-for-lampshade.html) informed the order of socket, shade ring and pull fittings.
- [Tungsten filament lamp cooling](https://www.worldnewsnaturalsciences.com/wp-content/uploads/2012/11/WNOFNS-13-2017-52-62-1.pdf) informed the separate response of the wire and its visible spill.
- [Original BTC, Walter pendant](https://originalbtc.com/products/walter-pendant-size-2) informed the opal and brass finish and top fitting.
- [myPhysicsLab, double pendulum](https://www.myphysicslab.com/pendulum/double-pendulum-en.html) informed the separate cable and body rotations. The implementation approximates their coupling using pivot acceleration and damping.
- [Technics SL-1200G instructions, arm lift height](https://eww.pavc.panasonic.co.jp/audiooi/technics/sl_1200g_1210g/sl_1200geg_1210geg_dvqx2878za_x1_basic_en_de_fr_it_etc_s.pdf#page=19) informed the separate lift, travel and lowering stages.

## Assets

All new details are drawn locally in Canvas. Existing painted source plates remain unchanged. The six replacement WebP previews were rendered from the modules at rest with reduced motion and cropped to the original 560 × 336 stage. No new dependencies or runtime downloads.

| Switch | Pose 0 | Pose 1 |
| --- | --- | --- |
| Pull Cord | pose-0.45a3681dfa.webp, 45,120 bytes, on | pose-1.97a0ee464b.webp, 16,894 bytes, off |
| First Kiss | pose-0.11d7ffd7ca.webp, 33,824 bytes, off | pose-1.fb3142a376.webp, 51,276 bytes, on |
| Needle Drop | pose-0.c06df45398.webp, 26,762 bytes, off | pose-1.867b696e35.webp, 26,990 bytes, on |

## Your extras

- Pull Cord adds alternating yarn crossings, moving sheen, slotted fasteners, fine ring knurling, tiny rim chips, a reflected rear lip, curved window reflections, air movement and swing speed that varies with extension.
- First Kiss adds a recessed rail channel, end screws, swivel fittings, cap shadows, a bright inner bevel, height-sensitive shadows, a small contact recoil, edge leverage and an outward impulse on breakaway.
- Needle Drop adds pinned hinge barrels, dust at the leaves, varnish pores, small scratches, faded printing, polished ribs, a 33/45 index, rotating rim cuts, rubber ribs, cartridge screws, cantilever movement, gradual tracking and two harmonics of speed variation. The index and cue lever are visual details. The arm remains the single control.

## Tested

Local HTTP, headless Chrome for Testing 131 on Linux. The clean original and changed versions were served separately. The screens folder has 24 WebP screenshots at 390 × 844 CSS pixels with 2× density and 1440 × 900 at 1×, plus three silent 1080 × 720 WebM recordings. Each recording shows two drags and a tap.

All three passed the two drag directions or repeated downward pulls, tap or click, Space and reduced-motion Enter and Space checks at 390 × 844, 820 × 1180, 844 × 390 and 1440 × 900. Each checked state was read from the switch. Touch taps were emulated and drags used a mouse pointer. I checked the desktop fullscreen presentation and phone and desktop grid tiles. I corrected a four-pixel cable gap and verified the phone top row in both states. The final test runs logged no console errors or uncaught page errors.

At phone width I also tested taps at 0.5× and 0.25×, a reduced-motion drag, rotation during a transition and navigation back to the grid on all three switches.

Frame timing used a 390 × 844 viewport at 2× density, one switch open at a time. A 2.4 second requestAnimationFrame sample triggered a click at the beginning and another after 1.2 seconds. The table gives mean and 95th percentile intervals in milliseconds at normal and Chrome DevTools 4× CPU slowdown. The original build columns give means for context.

| Switch | Normal mean / p95 | 4× mean / p95 | Original normal | Original 4× |
| --- | ---: | ---: | ---: | ---: |
| Pull Cord | 22.6 / 33.4 | 102.8 / 116.7 | 18.3 | 78.0 |
| First Kiss | 18.9 / 33.3 | 98.0 / 150.0 | 17.4 | 50.3 |
| Needle Drop | 20.1 / 33.4 | 92.9 / 116.7 | 19.8 | 85.1 |

The 16.7 ms target was missed on all three. The slowed profile visibly stuttered. First Kiss had the largest slowdown against the base. These are browser frame intervals, including idle time, on a headless host. Physical phone performance remains unknown. Needle Drop starts in the opposite state in the two runs.

## Not tested

No physical iPhone, Android, real screen reader, hardware haptics, audio listening, offline deployment or cross-browser pass. The accessibility tree and checked values were inspected. Spoken output is unverified. Simultaneous two-finger pulls, every cancellation path and an exhaustive slow-motion stress pass remain open.

## Sound cues needed

Keep the current audio routing. These are handoff points for the sound pass. Times are simulation time at 1×. I stepped the modules at 240 Hz from rest with a desktop ceiling. Use the physical events for sync because hand travel, frame intervals and speed change wall time.

### Pull Cord

- At first tension, a dry brass bead tick. During a drag, each new 8-unit step before engagement can give a lighter link sound. The automatic pull crosses 22 ms on the 25 ms sample.
- At 42 units of drag or the 96 ms automatic latch threshold, a short two-part ratchet clack. The sample caught it at 100 ms. The opening click should be slightly hollower than closing.
- At the first return below 3 units with velocity below −35 units per second, a softer stop and settling bead chatter. The automatic sample returned at 208 ms.
- On a hard sideways release, a very quiet link shuffle at the first bottom crossing. The glass and heating wire stay silent.

### First Kiss

- At first contact while the edges are closing, a tiny high brass tick if they brush without seating. Avoid a second attack if the lock follows in the same frame.
- At the join event, a compact magnetic knock with a brief damped glass resonance. The reference tap joined at 217 ms. Scale by approach speed.
- At breakaway, a short dry pop and lighter brass release, on the first 4.2 ms step for an opening tap. For a hand pull, use the instant the lever-adjusted force crosses 56.
- On a sharp reversal under tension, a faint fibre creak at the grip. No continuous swing or glow sound.

### Needle Drop

- Motor pickup at the on command or when arm travel passes 6 percent. A low drive hum follows rpm. Begin coast-down as the motor disengages below that threshold on return.
- At the start of lift, a muted mechanical click. At 79 percent raised, the arm clears the support and travel can begin. Use only a soft bearing movement.
- At the vinyl event, about 967 ms from an on tap, a small stylus thump followed by groove noise and music. The suspension rebounds on this event.
- Cut groove contact when lift crosses 28 percent. At the seat event, about 863 ms from an off tap, a short plastic cradle tick with a softer spring tail. Reduced motion uses the existing immediate events.

## Engine requests

Keep the normal merge-time rehash and edition bump. Please profile the shared high-density canvas and compositing path on a physical phone. A per-switch render scale or separate static and moving surfaces would help test lower-cost rendering without changing layout. No shared code was edited.

## Ideas not built

Optical ray tracing, a calibrated magnet force curve, a fully coupled rigid-body solver, individual simulated fibres and a playable speed selector remain outside this pass. Glass refraction and light diffusion are painted approximations. The stylus follows a bounded inward arc without an automatic end-of-side action.

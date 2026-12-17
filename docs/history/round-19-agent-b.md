# Round 19 | Agent B

## Built

- **Window Seat.** Press the bell below the window. It sinks into the trim, then the ring and overhead lamp light on release. A head and shoulders pass across the acrylic 2.7 seconds later. The light stays on until you press again. The shade works independently. Fine scratches catch light along the window and shade edges. City lights shimmer through the night view.
- **Split Flap.** From either word, swipe up twice or down twice to see DARK and LIGHT alternate in the same direction. The moving card and the faces behind it change together to keep the letters upright. Tap and keyboard keep their original direction. Thin edges, worn print and hinge highlights make the stagger, fall and rebound easier to see.
- **Moonfold.** The left guard stays put. The other guard gathers the paper against it, turns the bundle and sweeps back out. The folds take up slack one by one. Paper fibres, paired crease edges, worn lacquer and a shaded rivet give the layers depth.
- **Test Pattern.** On shutdown the picture flattens to a line, contracts to a dot and fades. On startup it grows out from the centre and wobbles before it locks. Reversing power mid-transition picks up from the current glow. Curved bars, phosphor stripes, scanlines and reflections sit behind the polished plastic surround.
- **Pull Cord.** The enamel picks up a reflected highlight, with scuffs on the metal, shading at the neck and light along the brass rim. The filament cools more gradually. The suspension still reaches the top of the screen.
- **First Kiss.** Fine flecks break up the opal glass. Highlights shift as the halves swing. The brass caps show wear and cast small shadows. The pendulums, magnet, lock, breakaway and single continuous ropes to the ceiling are unchanged, including the brass mounts below the phone header.

## Your extras

- Window Seat lets you slide off the bell to cancel before releasing, like changing your mind with a finger on the button.
- Pull Cord lets the brass weight roll a little longer after release so its mass is visible.
- First Kiss darkens the facing edges as the gap closes. The shadow fades as you pull the halves apart.
- Split Flap, Moonfold and Test Pattern have no additional gestures.

## Tested

Served the original commit and the six replacements locally in Chromium 158.0.8127.0. Captured both states before and after at 390 × 844 and 1440 × 900. Checked both states at 820 × 1180, the All toggles grid at all three sizes and desktop fullscreen mode.

Checked touch, mouse, drag, tap, Space, Enter, accessible switch names and checked states. Repeated checks with reduced motion on phone and tablet. Tried slow drags, pauses, reversals, dragging beyond the ends, simulated cancellation, rapid taps and rotating to 844 × 390 during motion. No page or console errors appeared in the final interaction runs.

The bell lit and cleared without moving the shade. Two up swipes followed by two down swipes changed the word every time. Checked the fan partway through folding and the TV at the line, dot, black screen and warm-up stages.

### Frame timing

Headless Chromium, 390 × 844, touch emulation, device pixel ratio 1. After warm-up I measured gaps between animation callbacks across two taps. Each cell gives the median and 95th percentile in milliseconds. These short samples include settling time and do not measure the screen directly.

| Switch | Normal CPU | 4× CPU slowdown |
| --- | ---: | ---: |
| Window Seat | 16.7 / 33.3 | 50.0 / 83.4 |
| Split Flap | 16.7 / 16.8 | 16.7 / 50.1 |
| Moonfold | 16.7 / 33.4 | 83.4 / 166.7 |
| Test Pattern | 16.7 / 16.7 | 33.3 / 83.2 |
| Pull Cord | 16.7 / 16.8 | 33.3 / 50.1 |
| First Kiss | 16.7 / 16.7 | 33.3 / 50.0 |

The 4× run missed the 16.7 ms budget on all six at the 95th percentile. Moonfold had the longest gaps. Reusing each pleat path for light and shade removed a second clipping pass. Its 4× median fell from 116.6 to 83.4 ms in these runs. The unmodified fan measured 83.4 / 150.0 ms at 4×. The slower tail on the new fan still needs attention on hardware.

## Not tested

I could not verify sustained 60 fps or one-frame touch response on a real mid-range phone. I did not test Safari, Firefox, spoken output from VoiceOver or TalkBack, vibration or audio. Service workers were blocked to compare builds with identical filenames, so offline upgrades and production caching remain untested.

## Sound cues needed

All existing sound calls and keys are unchanged. Times below use normal playback speed.

- **Window Seat.** At full button travel, a short plastic snap. On release, a lighter spring return. When the ring lights, a soft two-note cabin chime. When the shadow arrives 2.7 seconds later, a faint passing cloth rustle. Clearing the call needs only the mechanical click.
- **Test Pattern.** Use the power key latch as time zero. On shutdown, start a short high electrical whistle as the picture reaches a line at 158 ms. Narrow the sound as the line shrinks from 290 ms. Land the little dry TVF-style ident tick on the centre dot at 409 ms. Let the glow die quietly through 1.32 seconds. On startup, a low transformer buzz begins at 62 ms, rises through the widening line and settles as the picture locks near 872 ms.
- **Split Flap.** Check that the existing dry card clack lands on each hinge stop in both directions, with a lighter return tick on rebound.
- **Moonfold.** Check the soft paper shuffle as pleats gather, the bamboo tap as guards meet halfway and the binding tug at full spread.
- **Pull Cord and First Kiss.** No new cues needed.

## Engine requests

None. Keep the shared sound system and the existing rope handling. The six original module filenames and r18f references remain in place for the coordinated merge.

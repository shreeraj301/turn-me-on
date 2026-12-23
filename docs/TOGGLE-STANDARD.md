# Toggle standard

The bar every toggle in Turn Me On has to clear, old or new. Use it to build a new switch and to review one. Distilled from the approved Halflight 3.0 plan (`docs/history/`), updated now that sound and haptics are in scope.

**The standard is physical believability.** A material responds to light like that material. A mechanism moves the way it is built. An object keeps its momentum after your finger leaves it.

## 1. Before you build: define the object

Write these four things down before any code. A new toggle without them is not ready to start.

| Field | What it is | Example (Pull Cord) |
|---|---|---|
| Name and title face | Display name and its own typeface | Pull Cord |
| Materials | What it is made of, specifically | Orange-peel enamel, brushed brass, frosted glass, braided cable |
| Gesture | The one physical action that switches it | Pull the chain down past its engagement point |
| Signature moment | One sentence describing the moment it has to nail | Pull the chain diagonally and release. The shade, chain and brass weight keep moving independently, then settle. |

## 2. The interaction contract

Every toggle meets every row, tuned to its own weight and construction.

| Moment | Required behaviour |
|---|---|
| First contact | Immediate visual response and slight compression. No delay. |
| Slow drag | Tracks the finger exactly, with resistance that fits the material. |
| Fast drag or flick | Carries velocity. Heavier objects carry more. |
| Partial release | Either returns or completes in a believable way. Never snaps. |
| Reversal mid-motion | Continues from where it is. Never resets or jumps. |
| Grabbed during an animation | Picks up from the current position. Animations are always interruptible. |
| Dragged off the object | Keeps tracking until release. Lost pointer capture cancels cleanly. |
| Release | Material-specific recoil and settling. |
| Hover (desktop) | Restrained: a reflection shift or a small dimensional lift. Nothing that pulls focus. |
| Idle | Subtle environmental movement only where the object would really move (water, smoke, a swaying tassel). |
| Keyboard | Focusable. Space or Enter switches it. Visible focus ring. |
| Tap | A short tap switches it. A deliberate drag operates it. The two never get confused. |
| Accessible state | Real switch semantics with the current state announced. |
| Reduced motion | Switches instantly with function intact. No slide, scale or bounce. |
| Speed 1×, 0.5×, 0.25× | Correct at every speed. Finger tracking stays direct at every speed, only the free motion slows. |
| Sound (when the toggle has it) | Plays only after a user gesture and only with Sound on. Engagement and release are distinct. Volume is fixed. If the source needs attribution, credit it in the README and page source, never on the site. |
| Haptics (when the toggle has it) | Short pulses on real mechanical events: engagement, detents, landing. Never continuous buzzing. Only on supporting devices, with the sound switch on (it controls both). Silent no-op elsewhere. |

## 3. Desktop and mobile

**Desktop**
- Sharp on large and high-density displays.
- Precise dragging with no accidental switches.
- Frame-rate-independent motion that holds up at 120 Hz and above.
- Works in fullscreen mode.

**Mobile**
- Composed for portrait and landscape, not just scaled down.
- Touch targets at least 44 × 44 px, even where the visible part is smaller.
- Direct finger tracking with no artificial delay.
- Tap, drag and flick are told apart.
- Rendering resolution and memory kept in check.
- Safe-area aware.

## 4. Review protocol

Every new or changed toggle gets both passes. Record the results in the table in section 6.

### Pass A: visual and material

Check in each of these states, in both light and dark:

1. At rest, off
2. At rest, on
3. First contact
4. 25% through
5. 50% through
6. 75% through
7. Immediately after release
8. Fully settled
9. Fullscreen

Look for: lighting that agrees across parts, surface quality, geometry, reflections, shadows and contact shadows, texture scale, clipping, alignment, sharpness, and continuity between states. Anything flat, disconnected or unfinished gets reworked.

### Pass B: motion and interaction stress test

1. Extremely slow drag
2. Fast flick
3. Rapid repeated taps
4. Release at several points along the travel
5. Reverse midway
6. Grab during an existing animation
7. Drag beyond the object's bounds
8. Cancel a gesture (pointer leaves the window, lost capture)
9. Switch to another toggle mid-motion
10. Resize or rotate the viewport mid-motion
11. Repeat at 1×, 0.5× and 0.25×
12. Keyboard only, then touch only
13. With Sound on: no clipped, doubled or stuck sounds
14. With Haptics on (Android): pulses line up with the visible events

Ask at the end: does it move like its apparent weight and construction?

## 5. Evidence rules

- Say what was tested and how: emulator, real device, or measured frame timing. Never blur them together.
- Mark anything untested as untested.
- No claims like "most realistic ever". Show screenshots and clips instead.
- Zero console errors. Zero external requests.

## 6. Review record template

Copy this into the pull request or commit description.

| Toggle | Pass | Check | Result | Device and browser | Evidence | Notes |
|---|---|---|---|---|---|---|
| | A | | Pass / Fail / Not run | | | |
| | B | | Pass / Fail / Not run | | | |

## 7. Adding a new toggle: checklist

- [ ] Section 1 filled in and agreed with Shreeraj before building
- [ ] Meets every row of the interaction contract
- [ ] Pass A and Pass B done, results recorded
- [ ] Added to All toggles in catalogue order, with its own route `#/toggle/<slug>`
- [ ] Its title face is in place
- [ ] No toggle count added anywhere in copy
- [ ] Tested on localhost, desktop and phone width, before pushing
- [ ] Commit message: `feat: add a new switch, handle with care`

## 8. Existing toggles: signature moments

| Toggle | Signature moment |
|---|---|
| Paper Valley | Hold the sun halfway and the valley settles into a living golden hour. |
| Pull Cord | Pull the chain diagonally and release. Shade, chain and brass weight move independently, then settle. |
| Split Flap | At 0.25×, every card can be seen falling, showing its edge, landing and bouncing on its stop. |
| Living Tide | Drag the waterline fast, reverse sharply and release. The water keeps sloshing while the jellyfish pushes gently against the current. |
| Aperture | Turn the ring slowly through its stops. Blades, reflections and exposure respond together. |
| Moonfold | Sweep slowly, pause half folded, reverse. Paper, ribs and tassel each respond naturally. |
| Soft Spot | Press slowly. The dome dents under the finger, then pops through all at once. |
| Jack In | Each gold ring clicks past the contact, the lamp stutters twice and holds. |
| Breeze | The blades take their time, and two paper streamers show the air before you hear it. |
| Flip Side | The rocker resists, snaps, and the neon catches on the second try. |
| Slow Burn | Hold it halfway and it is a dimmer. Let go and the filament keeps warming through red, amber and white. |
| Blue Shift | Flick it and the droplet stretches, sheds a bead and swallows it again. |
| Black Magic | Move the pointer near it and the spikes reach for you. |
| Under Pressure | Drag fast and the bubble leaves smaller ones behind in the syrup. |
| Second Skin | The dome presses in where you touch and the sheet drags behind it. |
| Domino Effect | The roller passes and the slats fall one after another behind it. |
| Total Eclipse | The diamond of light at the edge, then the whole sun. |
| Tidal Lock | Reverse quickly. The water keeps going after the piston stops. |

## 9. Polish backlog for the existing toggles

Ideas from the Halflight plan that are not confirmed as built. Check before starting any of them.

- **Paper Valley:** ceramic housing micro-imperfections, edge refraction on the glass, continuous afternoon to midnight light, chimney smoke, the odd shooting star.
- **Pull Cord:** orange-peel enamel texture, machining marks on the brass, filament warm-up and afterglow, dust in the light cone.
- **Split Flap:** card thickness visible on edge, printing imperfections, rebound against the stop, drag-controlled partial flips.
- **Living Tide:** meniscus climbing the glass, moving caustics, droplets separating and rejoining, light travelling through the jellyfish.
- **Aperture:** knurling, paint-filled markings, coating reflections in blue, violet and amber, backlash when reversing.
- **Moonfold:** washi fibres, wood grain along each rib, gold leaf catching light, residual vibration after opening.

## 10. Note for the file split

Each toggle has its own renderer in the code (`valley`, `lamp`, `flap`, `jelly`, `lens`, `fan`). When the app script is split per switch, these become one file per toggle, so a new toggle is one new file plus a catalogue entry.

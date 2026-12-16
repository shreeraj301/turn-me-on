# State

**16 December 2026** · [Live site](https://turn-me-on.shreerajnarwade.com/) · Vercel with Cloudflare DNS, DNS-only CNAME · Alternate domain turn-me-on.vercel.app

The identity guide is in `brand/brand-kit.pdf`. The share image is option D, the wordmark above Paper Valley at 1200 × 630.

## Toggles and sound

Paper Valley opens by default. Sound is one switch beside speed: on or off, no popup, fixed volume. It also controls haptics on phones that support them. Phosphor Regular speaker icons. Decided by Shreeraj. Direct links use `#/toggle/slug` and `#/all`. Pull Cord and Living Tide have sound from Oculus Audio Pack 01, credited under CC BY 4.0 in the README and page source, never on the site. Supported phones also offer haptics.

## States, shipped on main

Main includes the taped 404, delayed startup, static no-script view, jammed recovery screen and offline return. Vibration and optional audio failures stay local. Focus runs from the header through the switch to the bottom controls. See [review notes](STATES-REVIEW.md). Screenshots are kept locally, not in the repo.

The surrounding paper uses the live #F4F1E9 and the body text uses #201F1D. The identity guide specifies #F8F4EB and #100F0E. The loader caption uses 60% brand Ink for contrast. The approved Mobile C layout takes precedence over the open mobile question on page 6 of the kit.

### Motion and input

With reduced motion active, every switch changed checked state and lighting in both directions without a transition in the Chromium keyboard pass. The gallery and speaker changed without animation. The taped switch gave a colour pulse, including after changing the preference during a drag. The loader rested at On. No exception was observed on these paths. The original drag solvers, poses and rendering remain intact.

### Release checks still open

- Check real iOS Safari and Android Chrome, physical vibration, hardware audio, signed desktop browsers and screen readers. Headless Firefox kept its audio context suspended. See the test notes for the distinction between browser engines and devices.
- Verify Vercel status, worker headers and a change across real deployments. The first visit without a connection or a cache is the browser's error page. The worker takes effect on a supported secure origin after a successful install. Local files operate independently.
- Version the worker cache again if the cache-first brand or share images change. HTML refreshes from the network on each online navigation.

## New switches, shipped on main

A second batch joined the collection: Needle Drop, Window Seat, Test Pattern, Under Cover, Pop Up and First Kiss, each with synthesized sound. Merged onto the states build. Paper Valley remains the default.

## Next

The full work list is in [NEXT-ROUND.md](NEXT-ROUND.md). In short: split the single file, finish Window Seat at night, full review of the new batch, refine the jam, sound for the original switches.


1. Refine the jammed state: render the fracture in Blender from the wedge point and inside the rail, re-render the bead truly tipped, add a resist interaction with the 404's spring feel and a haptic pulse, use one track-mark rule across 404 and jam, restyle Try again as a quiet text link like Take me back.
2. Reduce the initial transfer, working on main. The existing plan is to split the document, styles, scripts, WOFF2 fonts, images and on-demand audio. Carry offline support into that work.
3. Extend sound to the remaining switches.
4. Add new switches using the [toggle standard](TOGGLE-STANDARD.md).

## Conventions

Use `feat: add a new switch, handle with care` for a new toggle.

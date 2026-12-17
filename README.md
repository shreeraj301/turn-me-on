# Turn Me On

<!-- Copy in this README is written by Shreeraj. Agents: do not rewrite, reword or "tidy" any of it. You may only add rows to the folder table and lines to Credits. Read the README section in AGENTS.md. -->

Foreplay for people who care about easing curves.

**[turn-me-on.shreerajnarwade.com](https://turn-me-on.shreerajnarwade.com)**

![Turn Me On](og.png)

The name is a promise, and the promise is a switch. Turn Me On is a growing collection of tactile toggles that behave like real things, with weight, resistance and a satisfying finish. Slide a sun across a mountain valley, pull a lamp cord, twist a lens aperture open. Go on. Touch one.

No sign-up and no tracking. Load it once and it works offline. Nobody needs to know how long you spent on the pull cord, hon.

## Go on, touch it

Tap a switch to open it, drag to flip it. Want them all laid out? Open All toggles. The speed control runs at 1×, 0.5× and 0.25×. Use 0.25× when you want to watch every frame, slowly, the way it deserves to be watched.

## Still warming up

More switches are on the way. So are sound and haptics, which means the next time you pull that cord, you'll hear it and feel it too. That def got you excited ;)

## Take it home

    npx serve .

Open http://localhost:3000. No build step: plain static files, served as they are.

Changes ship like this:

1. Change it locally.
2. Check it on localhost, desktop and phone width.
3. Push to `main`. Vercel deploys it within a minute.

## What's under the hood

| Path | What it is |
| --- | --- |
| `index.html` | Markup, critical styles and the startup, no-script and recovery states |
| `js/` | The app: engine, switches and sound |
| `images/` | Switch artwork (`art/`), grid posters (`posters/`) and interface images (`ui/`), loaded on demand |
| `fonts/` | Title and interface faces as WOFF2 |
| `audio/` | Sound sample bank, fetched only when sound is switched on |
| `404.html` | The taped switch, fully self-contained |
| `sw.js` | Offline support |
| `og.png` | Share card |
| `brand/` | Kinetic Serif logo, icons and the identity guide |
| `docs/STATE.md` | Where things stand and what's next |
| `docs/history/` | Brief, decisions and lessons from the first version |
| `docs/TOGGLE-STANDARD.md` | The craft bar every toggle has to clear |
| `AGENTS.md` | Start here if you are an AI agent working on this repo |

## Credits

- Sound for Pull Cord and Living Tide: "Oculus Audio Pack 01" by [Oculus VR, LLC](https://developers.meta.com/vr/downloads/package/oculus-audio-pack-1/), 2015, licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Renamed, transcoded, cut, filtered, retuned and layered with synthesized resonance.
- Needle Drop, Aperture and Living Tide: [OLPC Berklee Sound Library](https://tonejs.github.io/audio/berklee/) by Berklee College of Music, and [Salamander Grand Piano V2](https://github.com/Tonejs/audio/tree/master/salamander) by Alexander Holm, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). The Berklee source files used are camera_1, click_1, fabric_rustling, key_on_metal_1, vinyl_hit_1, waves_small and watersplash1. Piano samples: A2, A3, A4, C4 and C5. The recordings were edited, filtered, retuned and layered; Needle Drop uses an original piano arrangement.
- Under Cover (Canvas): [Zipper Zipping Slow](https://freesound.org/people/bmacphail/sounds/569540/) by bmacphail and [zipper-01-01](https://freesound.org/people/pbimal/sounds/555161/) by pbimal, [CC0](https://creativecommons.org/publicdomain/zero/1.0/). Cut, time-stretched and mixed into pull, lining and tab cues.
- Speaker icons: [Phosphor Icons](https://phosphoricons.com), MIT.

Designed and built by [Shreeraj Narwade](https://shreerajnarwade.com). Thanks for turning it on.

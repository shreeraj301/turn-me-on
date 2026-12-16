# Turn Me On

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
- Speaker icons: [Phosphor Icons](https://phosphoricons.com), MIT.

Designed and built by [Shreeraj Narwade](https://shreerajnarwade.com). Thanks for turning it on.

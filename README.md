# Turn Me On

<!-- Copy in this README is written by Shreeraj. Agents: do not rewrite, reword or "tidy" any of it. You may only add rows to the folder table and lines to Credits. Read the README section in AGENTS.md. -->

Foreplay for people who care about easing curves.

**[turn-me-on.shreerajnarwade.com](https://turn-me-on.shreerajnarwade.com)**

![Turn Me On](og.jpg)

The name is a promise, and the promise is a switch. Turn Me On is a growing collection of tactile toggles that behave like real things, with weight, resistance and a satisfying finish. Slide a sun across a mountain valley, pull a lamp cord, twist a lens aperture open. Go on. Touch one.

No sign-up and no tracking. Load it once and it works offline. Nobody needs to know how long you spent on the pull cord, hon.

## Go on, touch it

Tap a switch to open it, drag to flip it. Want them all laid out? Open All toggles. The speed control runs at 1×, 0.5× and 0.25×. Use 0.25× when you want to watch every frame, slowly, the way it deserves to be watched.

## Still warming up

More switches are on the way. Sound and haptics have arrived, which means the next time you pull that cord, you'll hear it, and on Android you'll feel it too. That def got you excited ;)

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
| `og.jpg` | Share card |
| `favicon.ico`, `apple-touch-icon.png` | Main tab icon for older browsers, and the phone home screen icon |
| `brand/` | Kinetic Serif logo, icons and the identity guide |
| `docs/STATE.md` | Where things stand and what's next |
| `docs/history/` | Brief, decisions and lessons from the first version |
| `docs/TOGGLE-STANDARD.md` | The craft bar every toggle has to clear |
| `AGENTS.md` | Start here if you are an AI agent working on this repo |

## Credits

- Round five. Freesound public player excerpts, cut, band-filtered, faded, retuned and mixed. Stereo pairs are stored as separate mono channels. PaperSlide.wav by eyesonlegs https://freesound.org/people/eyesonlegs/sounds/464302/ CC0 1.0 http://creativecommons.org/publicdomain/zero/1.0/ | sliding paper on table.wav by 123jorre456 https://freesound.org/people/123jorre456/sounds/46631/ CC0 1.0 http://creativecommons.org/publicdomain/zero/1.0/ | drawer_wooden_small_sliding.wav by keus92 https://freesound.org/people/keus92/sounds/502771/ CC0 1.0 http://creativecommons.org/publicdomain/zero/1.0/ | blackbird-evening.wav by echobones https://freesound.org/people/echobones/sounds/521558/ CC0 1.0 http://creativecommons.org/publicdomain/zero/1.0/ | Split Flap Display by ngruber https://freesound.org/people/ngruber/sounds/261244/ CC0 1.0 http://creativecommons.org/publicdomain/zero/1.0/ | Paper Fan Open-Close by wolfdoctor https://freesound.org/people/wolfdoctor/sounds/555109/ CC0 1.0 http://creativecommons.org/publicdomain/zero/1.0/ | Closing a Paper Fan.wav by ryanharding95 https://freesound.org/people/ryanharding95/sounds/272428/ CC0 1.0 http://creativecommons.org/publicdomain/zero/1.0/ | Small metal chain jingle by cbrews https://freesound.org/people/cbrews/sounds/790544/ CC0 1.0 http://creativecommons.org/publicdomain/zero/1.0/ | Pull Chain Light Switch Desk Lamp  by mshahen https://freesound.org/people/mshahen/sounds/271108/ CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ | Calculator_Slide_Frontcover_Slow.wav by nodzSound https://freesound.org/people/nodzSound/sounds/506533/ CC0 1.0 http://creativecommons.org/publicdomain/zero/1.0/ | slide.wav by j1987 https://freesound.org/people/j1987/sounds/79389/ CC0 1.0 http://creativecommons.org/publicdomain/zero/1.0/ | Jet Cabin During Flight by CHallSmith https://freesound.org/people/CHallSmith/sounds/870467/ CC0 1.0 http://creativecommons.org/publicdomain/zero/1.0/ | Calculator_Slide_Frontcover_Fast.wav by nodzSound https://freesound.org/people/nodzSound/sounds/506534/ CC0 1.0 http://creativecommons.org/publicdomain/zero/1.0/ | CRT TV turn on and off by Sanderboah https://freesound.org/people/Sanderboah/sounds/838726/ CC0 1.0 http://creativecommons.org/publicdomain/zero/1.0/ | toaster by jordanielmills https://freesound.org/people/jordanielmills/sounds/652738/ CC0 1.0 http://creativecommons.org/publicdomain/zero/1.0/ | Toaster Start Then Pop by iainmccurdy https://freesound.org/people/iainmccurdy/sounds/726842/ CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ | sfx-toaster-1.wav by davilca https://freesound.org/people/davilca/sounds/159772/ CC BY 4.0 https://creativecommons.org/licenses/by/4.0/
- Sound for Pull Cord and Living Tide: "Oculus Audio Pack 01" by [Oculus VR, LLC](https://developers.meta.com/vr/downloads/package/oculus-audio-pack-1/), 2015, licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Renamed, transcoded, cut, filtered, retuned and layered with synthesized resonance.
- Needle Drop, Aperture and Living Tide: [OLPC Berklee Sound Library](https://tonejs.github.io/audio/berklee/) by Berklee College of Music, and [Salamander Grand Piano V2](https://github.com/Tonejs/audio/tree/master/salamander) by Alexander Holm, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). The Berklee source files used are camera_1, click_1, fabric_rustling, key_on_metal_1, vinyl_hit_1, waves_small and watersplash1. Piano samples: A2, A3, A4, C4 and C5. The recordings were edited, filtered, retuned and layered; Needle Drop uses an original piano arrangement.
- Under Cover (Canvas): [Zipper Zipping Slow](https://freesound.org/people/bmacphail/sounds/569540/) by bmacphail and [zipper-01-01](https://freesound.org/people/pbimal/sounds/555161/) by pbimal, [CC0](https://creativecommons.org/publicdomain/zero/1.0/). Cut, time-stretched and mixed into pull, lining and tab cues.
- Speaker icons: [Phosphor Icons](https://phosphoricons.com), MIT.
- Round six. Additional Freesound recordings, CC0 1.0 https://creativecommons.org/publicdomain/zero/1.0/ . Trimmed, filtered, layered, retuned and mixed with the credited recordings above. Evening meadow ambience by ali.g https://freesound.org/people/ali.g/sounds/855326/ | Pull Chain Light Switch on/off (variations) by ericnorcross81 https://freesound.org/people/ericnorcross81/sounds/573222/ | TV, CRT, turning on off, static, click (2012).wav by TRP https://freesound.org/people/TRP/sounds/616850/ | Plastic Blinds by VithorMoraes https://freesound.org/people/VithorMoraes/sounds/391356/ | Crunch by qubodup https://freesound.org/people/qubodup/sounds/816237/
- Clicks on the page controls and small mechanical clicks under Aperture, Test Pattern, Pop Up, Split Flap, Under Cover, Moonfold and Window Seat: [Button Sounds](https://github.com/joshwcomeau/button-sounds) by Josh Comeau, Copyright (c) 2026-present Josh Comeau, [MIT](https://github.com/joshwcomeau/button-sounds/blob/main/LICENSE). Selected takes trimmed, levelled and resampled.
- Soft Spot, Breeze, Flip Side, Slow Burn, Black Magic, Under Pressure, Domino Effect and Tidal Lock, with small parts in Jack In, Total Eclipse, Second Skin and First Kiss: [OLPC Berklee Sound Library](https://github.com/Tonejs/audio/tree/master/berklee) by Berklee College of Music, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Cut, filtered, retuned, layered and looped. Files used: mouth_pop_1, mouth_pop_2, plastic_bottle_pop1, plastic_bottle_pop2, plastic_bottle_pop3, balloonrubbing2, balloonrubbing3, thump1, thump2, misc_clicks_1, misc_click_1, motor_2, fan_1, fan_long_1, hair-dryer, glasshit1, glasshit2, glass_tone1, glass_harmonica_1, Electric_noise, nails_rolling, ballbearings, allen_wrench_2, water_bottle_1, water_bubbles3, water_balloon_1, water_balloon_2, scrabble_tiles_1, scrabble_tiles_2, brassbowlhit1, brassbowlhit2, brassbowlhit3, metal_roll_soft_1, water_tap_long, water_in_bucket1, water_hit1, water_hit2, water_hit3, water_hit4. Small switch, knock, water and cabin parts rendered with [Earshot](https://github.com/Leonxlnx/earshot) from public domain recordings, free to use: switch/power_strip, switch/panel, switch/light, toggle/rocker_on, toggle/rocker_off, toggle/key_down, knock/plastic, step/mud, drip/bubble, receive/cork, water/plop, tock/glass, thump/door, belt/buckle, cup/set, next/page, cafe/busy.
- Jack In, Total Eclipse, Blue Shift, Second Skin, First Kiss and the cabin in Window Seat. Freesound preview files, cut, filtered, retuned, looped and mixed. Jack In: Plug in audio jack by kywr https://freesound.org/people/kywr/sounds/188372/ CC0 1.0 | Jack In: cable noise unplug plug back in.wav by lyd4tuna https://freesound.org/people/lyd4tuna/sounds/453262/ CC0 1.0 | Total Eclipse and Window Seat: Plane Cabin.wav by richwise https://freesound.org/people/richwise/sounds/451741/ CC0 1.0 | Blue Shift: Real Water Drop Sound Effect (Blop) by olehenriksen https://freesound.org/people/olehenriksen/sounds/771257/ CC0 1.0 | Second Skin: SAND POUR.wav by nicoproson https://freesound.org/people/nicoproson/sounds/627070/ CC0 1.0 | Second Skin: sand slide on glass FF677.aif by martinimeniscus https://freesound.org/people/martinimeniscus/sounds/199396/ CC0 1.0 | First Kiss: Ceramic Dish and Lid 170430_1488.wav by megashroom https://freesound.org/people/megashroom/sounds/390538/ CC0 1.0 | Window Seat: Airplane, Seat Belt Beep, A.wav by InspectorJ https://freesound.org/people/InspectorJ/sounds/414976/ CC BY 4.0 | Window Seat: Qatar airlines - landing and announcements from inside aircraft.mp3 by evsecrets https://freesound.org/people/evsecrets/sounds/332273/ CC0 1.0. CC BY 4.0: https://creativecommons.org/licenses/by/4.0/ . CC0 1.0: https://creativecommons.org/publicdomain/zero/1.0/
- Paper Valley: slide/paper, paper/card, paper/page, thump/book, forest/morning, waves/sand, night/crickets, owl/hoot and tock/wood, rendered with [Earshot](https://github.com/Leonxlnx/earshot) from public domain recordings, free to use, with thump1 and thump2 from the OLPC Berklee Sound Library credited above. Cut, filtered, retuned, layered and looped.
- Title faces for the twelve switches added on 23 December: Caprasimo, Krona One, Pacifico, Righteous, Pinyon Script, Unbounded, Syne, Shrikhand, Manrope, Alfa Slab One, Bodoni Moda and Poiret One, all under the SIL Open Font License 1.1. Notices in `fonts/LICENSES.txt`.

Designed and built by [Shreeraj Narwade](https://shreerajnarwade.com). Thanks for turning it on.

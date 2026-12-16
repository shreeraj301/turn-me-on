# State

**16 Dec 2026.** Live at https://turn-me-on.shreerajnarwade.com (Vercel, DNS on Cloudflare, CNAME DNS only). Also at turn-me-on.vercel.app.

Brand: `brand/brand-kit.pdf` (Kinetic Serif identity guide). Share image `og.png`: wordmark above Paper Valley, 1200 x 630 (option D).

## Open questions
- Page background is #F4F1E9 and text #201F1D. Kit Paper is #F8F4EB and Ink #100F0E. Very close; decide whether to match exactly.
- Kit page 6 says the phone layout is open. Mobile C is approved, so the kit page is out of date.

## Scope change
Sound and haptics are now in scope (the old brief said silent). Haptics planned for tonight.

## Shipped
- Sound for Pull Cord and Living Tide (Oculus Audio Pack 01, CC BY 4.0, credited in the Feedback panel). Haptics on supporting phones. Links to single toggles (#/toggle/slug, #/all). Opens on Paper Valley.

## Next
1. Split index.html into html, css, js, fonts (woff2), images and on-demand audio, on its own branch.
2. Sound for the remaining toggles.
3. Add new toggles.

## Conventions
- Commit message for a new toggle: `feat: add a new switch, handle with care`

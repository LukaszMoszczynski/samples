# Sample: Onestore · Święta w biurze

**Brief, in general terms:** part 2 of a two-page photo story for a team: their Christmas party at the office, by day
(part 1, `company-party-circus`, is the evening out the day before). Funny, full of motion, in Polish, built from the
team's own photos in story order. Unlisted: online, but off the samples index and menu. More photos (the afternoon
ball) are added as new acts in `data/story.ts`.

**Stack:** Astro (no CMS needed), built from the design system (`ds/VERSION` names the commit).

**Visual direction:** Świąteczny sweter. An ugly-Christmas-sweater knit in daylight: knit red, bottle green, cream
wool and a bit of gold on a snowy cream ground. Titan One for the chunky sweater letters, Figtree for text, Patrick
Hand for the felt-tip captions.

**Motion (GSAP + ScrollTrigger, `scripts/sweater.js`):** the knit band knits itself row by row; the title's seam
stitches itself round a felt patch while the letters pop on; snow falls and settles; a gift bounces in and pops its
lid. Polaroids are hung on garlands with pegs and swing; the bulbs twinkle (blinking, not chasing) for a few seconds
each time a garland comes into view. The palm draws itself, a garland winds onto it, a star lands on top and gifts
drop underneath. The pirate's bubble pops and a treasure map draws its route to the gifts. Gags: „Rozpakuj” unwraps a
gift with a different surprise each time; „Wybierz danie” spins the menu and always lands on pizza; „Sypnij śniegiem”
throws snow and confetti. Reduced motion: everything drawn and still, the gags answer at once. Without JS the page is
complete and the gag buttons stay hidden.

## Design system parts
- Tokens (`ds/tokens/shared.css`), reset and base styles (`ds/components/base/base.css`).

## New in this sample
| Level | Component | What it does |
|---|---|---|
| atom | `knit-band` | Pixel knit strip (reindeer, snowflakes, trees) from `data/knit.ts`, one group per row |
| atom | `knit-button` | Felt patch button with a stitched seam; `patch` (red) and `wool` (cream) variants |
| molecule | `section-heading` | Woven label kicker, chunky title, lede |
| molecule | `polaroid` | Photo with felt-tip caption, hung by a peg on a thread, optional gold tag |
| molecule | `garland` | Sagging string of bulbs the polaroids hang from |
| molecule | `rosette` | Winner's rosette with title, score and detail |
| molecule | `palm-scene` | The office palm decorated as a Christmas tree |
| molecule | `treasure-map` | Pirate speech bubble and a parchment map with a dashed route |
| molecule | `gift-box` | Gift with a lid that comes off; hero tag or the unwrap gag |
| molecule | `menu-roulette` | Menu card whose spin always ends on pizza |
| section | `sweater-hero`, `act`, `finale`, `sweater-footer` | The page's sections |

## Client look
`brand.css` changes these values: palette (knit red, bottle green, cream wool, gold), fonts. Colours adjusted for
contrast: none needed (axe WCAG 2.2 AA clean at 400 and 1440 px).

## Photos
`assets/photos/NN.webp` (1600 px) and `NN-sm.webp` (800 px), no EXIF or GPS. In photo 06 the car's number plate and a
QR code on the table are blurred.

## Placeholders to replace
- None. The afternoon ball's photos are still to come: append them as a new act in `data/story.ts`.

## To Figma (after a win)
1. Add a brand mode in the Primitives collection with the values from `brand.css`.
2. Capture the page into Figma with the Figma connector.
3. Rebuild each "new" component as a Figma component bound to variables, then add it to the design system
   (template, CSS, PHP version, story).

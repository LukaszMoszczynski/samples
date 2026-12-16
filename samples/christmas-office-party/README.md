# Sample: Onestore · Święta w biurze

**Brief, in general terms:** part 2 of a two-page photo story for a team: their Christmas party, at the office by day
and at the ball in the evening (part 1, `company-party-circus`, is the evening out the day before). Funny, full of
motion, in Polish, built from the team's own photos in story order. Unlisted: online, but off the samples index and
menu. More photos are added as new acts in `data/story.ts`.

**Stack:** Astro (no CMS needed), built from the design system (`ds/VERSION` names the commit).

**Visual direction:** Świąteczny sweter. An ugly-Christmas-sweater knit in daylight: knit red, bottle green, cream
wool and a bit of gold on a snowy cream ground. Titan One for the chunky sweater letters, Figtree for text, Patrick
Hand for the felt-tip captions.

**Motion (GSAP + ScrollTrigger, `scripts/sweater.js`):** the knit band knits itself row by row; the title's seam
stitches itself round a felt patch while the letters pop on; a closed gift bounces in; pressing it (a native
<details>/<summary>, so it works without JS) pops the lid and Santa springs out on a spring with a „Ho ho ho!” and
tossed gifts, pressing again sends him back in. Page-wide snow on one canvas, with a pause button (`scripts/snowfall.js`). Polaroids are hung on garlands with pegs and swing; the bulbs twinkle (blinking, not chasing) for a few seconds
each time a garland comes into view. The palm draws itself, a garland winds onto it, a star lands on top and gifts
drop underneath. The pirate's bubble pops and a treasure map draws its route to the gifts. At the ball the red carpet rolls
out under camera flashes, an ornament is made bead by bead, the photo booth prints its strip in jerks, overheard
lines pop up in speech bubbles, and a clapperboard switches between two takes of the same moment (the polaroid flips). At the end the snow
gets heavier, a taxi drives off when „Zamów kurs do domu” is pressed, and the finale opens with a big burst. Gags:
„Wybierz danie” spins the menu and always lands on pizza; „Start: 20 sekund” draws a task and counts down 20 seconds;
„Sypnij śniegiem” throws snow and confetti. Reduced motion: everything drawn and still, the gift opens with Santa
already standing, the gags answer at once. Without JS the page is complete, the gift still opens and closes, and the
gag buttons stay hidden.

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
| atom | `santa` | Santa on a spring with a waving arm and three gifts to toss |
| atom | `snowfall` | Page-wide snow canvas with its pause button |
| molecule | `gift-box` | The hero gift: press to open (Santa springs out), press again to close |
| molecule | `menu-roulette` | Menu card whose spin always ends on pizza |
| molecule | `red-carpet` | Red carpet with posts, velvet ropes and camera flashes |
| molecule | `ornament-workshop` | A fir-twig ornament with beads and a bow, made step by step |
| molecule | `photo-booth` | Booth front with a print slot; the act's photo-booth strip prints out of it |
| atom | `speech-bubble` | Comic speech bubble class with a tail; tilt and tail position by custom properties |
| molecule | `table-talk` | Overheard lines as speech bubbles that pop in one by one |
| molecule | `retake-slate` | Clapperboard and take buttons that switch between the act's two polaroids |
| molecule | `taxi-call` | Night street with a red taxi that drives off and back on the button |
| molecule | `challenge-timer` | 20-second challenge card: a task, a countdown ring and a start/stop button |
| section | `sweater-hero`, `act`, `finale`, `sweater-footer` | The page's sections |

## Client look
`brand.css` changes these values: palette (knit red, bottle green, cream wool, gold), fonts. Colours adjusted for
contrast: none needed (axe WCAG 2.2 AA clean at 400 and 1440 px).

## Photos
`assets/photos/NN.webp` (1600 px) and `NN-sm.webp` (800 px), no EXIF or GPS. In photo 06 the car's number plate and a
QR code on the table are blurred. Ball photos (07–11): faces of other guests are blurred (07 background, 10 right side,
11 background and right edge, 09 faces cut off at the frame edges); company names on a folder, a bag and a pin are
blurred (10, 11); the photo-booth strip (09) is cropped above its printed logo. 12–16: other guests' faces (12 background, 14 a waiter
and the man at the right edge, 16 two men at the back and the man at the right edge), the printed wristbands (12, 13,
14, 16) and the table pins (12, 13) are blurred. 17–21: the tote bag's brand names (17, 18), both flags and the door sign
(20, flattened), the number plate (21) and other guests' faces (17, 18, 19, 20) are blurred.

## Placeholders to replace
- None. Later photos: append them as a new act in `data/story.ts`.

## To Figma (after a win)
1. Add a brand mode in the Primitives collection with the values from `brand.css`.
2. Capture the page into Figma with the Figma connector.
3. Rebuild each "new" component as a Figma component bound to variables, then add it to the design system
   (template, CSS, PHP version, story).

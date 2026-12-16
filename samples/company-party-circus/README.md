# Sample: Onestore · Witamy w cyrku

**Brief, in general terms:** a fun, animated page for a team's evening out in town (15.12.2026), not a trip: one evening told
in acts (the invitation on a mirror, the meeting point, bowling, the table afterwards, a teammate joining, then a walk
through the town's bars), with the team's own photos, a scoreboard with
the real scores of both lanes and a playful finale. Polish copy, short punchlines. More photos can be added as new acts.
Unlisted: it shows real people.

**Stack:** Astro (no CMS needed), built on the design system's tokens and base (`ds/VERSION` names the commit).

**Visual direction:** "cyrk po godzinach", a circus poster after hours: a deep ink-navy night, marquee letters on
sign tiles ringed with yellow bulbs, the bowling alley's neon pink, chalk-blue marker lines like the hand-drawn
mirror writing that started the evening. Rye for poster letters, Rubik for text, Caveat for marker captions.

## Motion (GSAP + ScrollTrigger + Draggable)
- Hero: a bowling ball rolls in and knocks the pins over, then the marquee lights up bulb by bulb with a short chase;
  the cloud from the mirror draws itself (sparkle eyes fill in), stars twinkle a few times. "Rzuć jeszcze raz" replays.
- Acts: polaroids drop in and land on their tilt; the bowling act is a draggable deck (drag or "Następne zdjęcie");
  the table shots flip like a photo booth with a flash, with a pause button; the bowling act closes with the lane
  screen's own message; "Dołączył Orzech" has a stage spotlight and a "+1" badge that pops in; "Wchodzą szoty" fills
  a tray of chalk-blue glasses one by one and clinks them on "Wznieś toast"; the knights' feast lights a row of
  lanterns that flicker and settle; the last stop's neon sign flickers on, frame first, then line by line.
- Scoreboard: crowns draw themselves over both lane winners, every game score and total counts up, each lane's best
  game is ringed, and "Sprawdź VAR" flips the lane 2 winner board before it settles, with a new verdict line.
- Finale: confetti from the button over the whole screen.
- Reduced motion: everything static and complete (marquee lit, photos side by side, booth as a strip); the VAR
  check, the deck button and the confetti still answer.

## Design system parts
- Tokens, reset and base styles; the page base (container, section rhythm).

## New in this sample
- Ticket button (`components/atoms/ticket-button/`): a ticket with punched notches, plus a neon outline variant.
- Marquee title (`components/atoms/marquee-title/`): letters on sign tiles with bulbs that light one by one.
- Section heading (`components/molecules/section-heading/`): ticket-stub kicker, poster title, lede.
- Polaroid (`components/molecules/polaroid/`): photo with a marker caption, tape and an evidence stamp.
- Polaroid deck (`components/molecules/polaroid-deck/`): a draggable pile, a grid without JS.
- Photo booth (`components/molecules/photo-booth/`): auto-flipping near-identical shots with a pause button.
- Shot tray (`components/molecules/shot-tray/`): drawn glasses that fill one by one and clink on a toast button.
- Lantern row (`components/molecules/lantern-row/`): drawn brass lanterns whose flames light and flicker.
- Neon sign (`components/molecules/neon-sign/`): pink tube letters in a chalk-blue tube frame that switch on.
- Circus hero, Act (single, pair, deck, booth, spotlight, toast, feast and neon layouts, optional outro), Scoreboard (score tables),
  Finale, Circus footer (`components/sections/`).
- The acts and their photos live in one place, `data/story.ts`: add a photo to `assets/photos/` (NN.webp at
  1600 px and NN-sm.webp at 800 px, no EXIF) and append it to an act, or append a new act.
- The scores live in `data/scores.ts` (two games per player); totals, winners, each lane's best game and the
  evening's counters are worked out from them.

## Client look
`brand.css` changes these values: palette (ink-navy secondary scale, neon pink primary, marquee yellow accent,
chalk blue in secondary 50/100, cream neutrals) and fonts (Rye, Rubik, Caveat in the mono slot). Colours adjusted
for contrast: none needed.

## Placeholders to replace
- None. The photos are the team's own; a QR sticker on the mirror photo is covered by a drawn star sticker, the
  lane record plaques are blurred, and so are the faces of other guests in the background of the bar photos.

## To Figma (after a win)
1. Add a brand mode in the Primitives collection with the values from `brand.css`.
2. Capture the page into Figma with the Figma connector.
3. Rebuild each "new" component as a Figma component bound to variables, then add it to the design system
   (template, CSS, PHP version, story).

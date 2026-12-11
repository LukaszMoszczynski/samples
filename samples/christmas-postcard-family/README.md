# Sample: Christmas postcard for family and friends

**Brief, in general terms:** a private family Christmas card, a variant of `christmas-postcard` with personal wishes
from one family to their family and friends, signed with first names. Unlisted: online but off the index and the
samples menu. Like the original, it is a seasonal greeting card as a small website, one screen with no page scroll. It opens as a
wrapped gift with a bow and a tag; a click bursts the box open and reveals the card, with a lit tree, falling snow,
twinkling stars and Santa's sleigh. All art is drawn in SVG for this card (no photos, no borrowed characters).

**Stack:** Astro (no CMS needed), tokens from the design system (`ds/VERSION` names the commit).

**Language:** Polish (`lang="pl"`), with Polish typography: non-breaking spaces after one-letter words. All three
fonts load with the latin-ext subset (ą ę ł ś ż ź ć ń ó). The floating samples menu is left out of this card, so it
stays one clean screen.

## Visual direction
Midnight gift (Prezent o północy): navy night sky, pine green, berry red, warm gold foil, cream card paper. Playfair Display (italic)
headings, Nunito text, Courier Prime for the tag and postmark.

## Motion (GSAP, `scripts/christmas-postcard-family.js`)
- Intro: the moon fades up, the gift drops in with a bounce, the hint rises.
- Idle gift: a wobble every few seconds, the bow loops and the tag sway, a gold glow pulses; the box tilts toward the
  pointer (read on the steady wrapper).
- Opening: the bow unties, the tag drops, the lid pops and spins away, confetti, smoke puffs and gold sparks burst from
  the box, the walls fall open, the card rises out and flips to face you, its lines rise in. Focus moves to the heading.
- On the card: each tree light blinks on its own random timing (fade on with a glow, hold, fade off), the star pulses, Santa waves from the stamp, the card tilts slightly.
- Winter landscape along the bottom: two forest layers drifting slowly, big pines at the edges and a small town with
  snowy roofs, flickering warm windows and smoking chimneys. On each pass the sleigh throws two or three gifts that arc
  down and land in chimneys with a small glow (a pool of three gifts, reused).
- Always: stars twinkle, snow falls on a canvas (45 flakes on phones, up to 130 on desktop, paused in background
  tabs), Santa's sleigh with two reindeer crosses the sky past the moon in a loop.
- "Zapakuj ponownie" (wrap it again) packs everything back and returns focus to the gift.
- Reduced motion: the gift opens and closes as a quick fade, snow and stars stand still, the sleigh rests in front of
  the moon, the town is still and no gifts fall. Without JS the postcard is simply there (the gift and the replay
  button are hidden).

## Design system parts
- Tokens (`ds/tokens/shared.css`) and base styles; no DS components (the card has its own look).

## New in this sample
- Stage (`components/sections/stage/`): the fixed one-screen stage, snow canvas and the clipped burst layer.
- Sky (`components/molecules/sky/`): night gradient, seeded stars, moon, the sleigh's flight path, the gift pool.
- Landscape (`components/molecules/landscape/`): forests, town (houses, church, windows, chimneys, smoke), snow.
- Gift box (`components/organisms/gift-box/`): the box as one button with bow, lid, walls and tag.
- Postcard (`components/organisms/postcard/`): picture side, greeting, stamp with postmark, replay button.
- Tree (`components/atoms/tree/`): pine with garlands, blinking bulbs, baubles and a star.
- Santa (`components/atoms/santa/`): sleigh with reindeer, and a waving bust for the stamp.

## Client look
`brand.css` changes these values: palette (primary = pine green, secondary = night navy, accent = gold, neutral = cream
paper to ink, danger = berry red, used for the ribbon, Santa and the headline), fonts, `--radius-xl`.
Signature slots, unused elsewhere: `--palette-neutral-400` = dark orange (the #eb6126 hue darkened to #bc4e1e for
AA on cream), `--palette-secondary-50` = dark gold (the accent-500 hue darkened to #896924). The four names use
berry red, pine green, dark gold and dark orange. Colours adjusted for contrast: the orange and gold names only (axe
clean, closed and open).

## Placeholders to replace
- The greeting is a warm family greeting to family and friends, written in the first person plural, addressing the
  readers as "Wy" (capitalised, letter style), signed with four first names, each in its own colour.

## To Figma (after a win)
1. Add a brand mode in the Primitives collection with the values from `brand.css`.
2. Capture the page into Figma with the Figma connector (closed gift and open card).
3. Rebuild each "new" component as a Figma component bound to variables, then add it to the design system
   (template, CSS, PHP version, story).

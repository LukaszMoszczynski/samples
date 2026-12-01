# Sample: Kapitan Plan B – komiks o poniedziałkowej awarii (2 odcinki)

**Brief, in general terms:** a one-page photo story of a Monday morning, told as a superhero comic: the villain
(the login screen) strikes, help is called, and the hero's "plan B" runs while the ticket waits. Unlisted: online for whoever
has the link, left out of the samples index and menu (the photos show the owner and his family at home).
Episode 2 (`pages/odcinek-2.astro`) is the next day: a walk with the baby, the call from work, the return to work, a
walking-app title won back and a film left for later. The two episodes link to each other at the end.

**Stack:** Astro (no CMS needed). The design system copy (`ds/VERSION`) gives the tokens only; every component is new.

**Visual direction:** superhero comic. Cream paper with faint red halftone dots, a hero-blue halftone band, alarm red,
burst yellow and black ink. Bangers for titles, times and captions (ink outline, hard drop shadow), Comic Relief for text.
Thick-framed tilted photo panels, caption boxes, speech balloons, BZZT!/POW! bursts.

## Motion (`scripts/incident.js`)
- Hero: the cover rises in line by line, the BZZT! burst spins in and keeps wobbling; status dots pulse.
- A live wait timer counts how long the ticket has been waiting since 08:37.
- The timeline rail fills from red through amber to green as you scroll.
- Each entry: the time slides in, the caption box stamps down, the photo panel slams in tilted and settles.
- The chat replays message by message with a typing indicator.
- Metrics count up.

## New in this sample
- Incident hero with status board (`components/sections/incident-hero/`)
- Status tag as a comic caption box (`components/atoms/status-tag/`), comic burst (`components/atoms/comic-burst/`)
- Timeline (`components/organisms/timeline/`), log entry (`components/molecules/log-entry/`)
- Chat thread (`components/molecules/chat-thread/`), metric grid (`components/molecules/metric-grid/`)
- Mission report (`components/sections/post-mortem/`), with its own status captions and an episode link
- Award card (`components/molecules/award-card/`): a title won back, retyped from an app e-mail without its branding

## Client look
`brand.css` changes the palette (primary = hero blue, accent = burst yellow, danger = alarm red, neutrals = cream paper and
ink) and the fonts (Bangers, Comic Relief: Comic Neue has no Polish letters on Google Fonts).

## Content
Photos are the owner's own. Number plates are blurred. The photos are given an old newspaper-comic look once, before they
go in (20 colours per photo picked by k-means, faded toward yellowed paper, brown-black ink lines and solid blacks, the
colour plate shifted a few pixels like a misprint, Ben-Day dots in the mid tones, light paper grain); the files in assets/photos are those comic versions. The three private Discord chats are retyped from screenshots: the owner
appears under the nicks shown in each screenshot (his wish) and the helpdesk person is shortened to an initial. No samples menu on
this page (owner's wish).

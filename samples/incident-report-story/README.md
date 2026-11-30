# Sample: Plan B – poniedziałkowy raport z incydentu

**Brief, in general terms:** a one-page photo story of a Monday morning, told as an IT incident report: the work
laptop refuses to log in, the problem is reported, and "plan B" runs while the ticket waits. Unlisted: online for whoever
has the link, left out of the samples index and menu (the photos show the owner and his family at home).

**Stack:** Astro (no CMS needed). The design system copy (`ds/VERSION`) gives the tokens only; every component is new.

**Visual direction:** incident report. Paper ground and graphite ink, status red / amber / green as the only colours,
IBM Plex Sans Condensed headlines, Plex Sans text, Plex Mono for times, tags and logs. A dark status board, a timeline
rail, photos in hard-shadowed frames.

## Motion (`scripts/incident.js`)
- Hero: the report header rises in line by line; status dots pulse.
- A live wait timer counts how long the ticket has been waiting since 09:59.
- "Spróbuj się zalogować" demo button: always fails with a shake and a growing attempt count (sends nothing).
- The timeline rail fills from red through amber to green as you scroll.
- Each entry: the time slides in, the status tag stamps down, the photo wipes open from the side.
- The chat replays message by message with a typing indicator.
- Metrics count up.

## New in this sample
- Incident hero with status board (`components/sections/incident-hero/`)
- Status tag (`components/atoms/status-tag/`)
- Timeline (`components/organisms/timeline/`), log entry (`components/molecules/log-entry/`)
- Chat thread (`components/molecules/chat-thread/`), metric grid (`components/molecules/metric-grid/`)
- Post mortem (`components/sections/post-mortem/`)

## Client look
`brand.css` changes the palette (primary = status green, accent = amber, danger = red, neutrals = paper and graphite)
and the fonts. Text-size amber uses the dark shade (accent-500) on paper; the bright shades are used on the dark board.

## Content
Photos are the owner's own. Number plates are blurred. The chat is retyped from a screenshot with a colleague's name
shortened to an initial.

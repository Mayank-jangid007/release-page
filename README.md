# Release Page — Monsoon Goodbye

A one-page release site for a new song, built as a studio tool for an AI film
& music studio: everything about one release in one place — cover, a working
preview player, listen links, the story and the full credits.

This page ships with fictional sample content: **"Monsoon Goodbye"** by
Aarav Mehta (The Moon Devs Studio). Swap the data arrays at the top of
`app/page.js` and the cover in `public/images` to publish a real release.

## What's on the page

- **Hero** — giant poster headline, artist name, and a print-style index of
  release facts (date, genre, label, format) next to the cover artwork with
  a rotating "Out now" stamp.
- **Player** — a working audio player (play/pause, seekable progress bar,
  time display, live equalizer bars). It streams a demo MP3 so playback
  works out of the box; point `TRACK_URL` in `app/page.js` at the real
  preview file for a live release.
- **Listen links** — Spotify / YouTube / Apple Music as a numbered index
  with hover inversions (demo `#` links — replace with the real URLs).
- **The story** — the song's background in two short paragraphs.
- **Credits** — the full team as a numbered print index.

## Design

A **Swiss poster** theme — the same design family as the studio's Idea
Machine tool: cream paper, black ink, one red accent, hairline rules,
scrolling marquee bands and numbered index lists instead of cards.
Animations run on **GSAP + ScrollTrigger**: a staged hero entrance (title
lines rise, cover slides in, meta rows stagger) and scroll-triggered
reveals, with the credits cascading in as they enter the viewport.

## Run it locally

```bash
npm install
npm run dev     # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Deploy

Import the repo in [Vercel](https://vercel.com) — no environment variables
needed — and deploy. Any static-friendly Next.js host works the same way.

## How I built this

- One Next.js (App Router) page, no backend and no database: the release
  is data at the top of the component, rendered as print-style sections.
- The player is a plain `<audio>` element with custom controls — progress
  and seek are computed from the element's own events, so there is no
  player library to maintain.
- GSAP drives the motion: one hero timeline on load, ScrollTrigger
  reveals for each section, and a staggered cascade for the credits.
- AI coding tools were used while building this (the brief allows it);
  the design system, layout and interaction details are my own.

## What I'd add next

- A real 30-second preview clip per release instead of the demo track
- A pre-save / countdown state for unreleased songs (same page, before
  the date flips it to "Out now")
- Lyrics section and a press-kit download (cover + one-sheet PDF)

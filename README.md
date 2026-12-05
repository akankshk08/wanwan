# Royal Wedding Invitation — animated digital invitation

A full-screen, cinematic South Indian royal wedding invitation built with React, Vite and Framer Motion.
It plays as eight connected scenes: welcome, palace doors opening, invitation card, ceremony details,
mandapam venue, the couple, save the date and a closing thank-you with replay.

## Personalise it (no coding needed)

Open **`src/config/weddingConfig.js`** and replace every value in `[square brackets]`:
names, parents, date, muhurtham time, venue, address, messages and scene timings.
Leave a value as `''` to hide that line.

* **Add to Calendar button** — fill `ceremony.calendarStart` / `calendarEnd` as `YYYY-MM-DDTHH:MM`.
* **Venue map button** — set `venue.mapUrl` to an `https://` map link.
* **Your own music** — put an MP3 in `public/assets/audio/` and set `music.src`
  (only use music you have the rights to). Without it, a gentle tanpura-and-bell ambience is generated in the browser.
  Music never starts until the guest presses *Open Invitation* (browser autoplay rules).

## Run it

```bash
npm install
npm run dev        # local preview at http://localhost:5173
npm run build      # production files in dist/
npm run preview    # serve the production build
```

## Artwork

All illustrations are original and drawn in code (`art-src/`), then rendered to WebP files in
`public/assets/` (landscape + portrait versions of each background, plus transparent sprites).
No text is baked into any image; all wording is HTML so it stays editable.

To change or regenerate the artwork (uses the Playwright Chromium and `sharp`):

```bash
npm run art              # render everything
npm run art -- couple    # render only files whose path contains "couple"
```

You can also replace any file in `public/assets/` with your own painting of the same name and size ratio.

## Deploy

Any static host works (Vercel, Netlify, Cloudflare Pages). Build command `npm run build`, output folder `dist`.
Security headers are already configured in `vercel.json` (Vercel) and `public/_headers` (Netlify / Cloudflare Pages).
`robots.txt` asks search engines not to index the invitation.

## Controls

Pause/resume, music on/off, replay, scene progress bar (click any scene), ← / → keys, Space to pause, M for music.
Animations respect the visitor's "reduce motion" setting.

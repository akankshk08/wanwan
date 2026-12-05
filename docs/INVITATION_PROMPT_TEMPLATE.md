# Animated Invitation — Reusable Prompt Template

**How to use next time**
1. Start a new chat and attach your **design image(s)** (storyboard, mood board or reference art).
2. Paste **everything below the line** into the message.
3. Fill in Part A only where you know the answer. Anything you leave blank is either worked out from your design or left as a clearly marked placeholder.
4. Send it. Claude will first write and show you the complete, design-specific build prompt (Part C), and then build, test and preview the website from it.

---

## PART A — My details (fill what you know, leave the rest blank)

```
Occasion type:        [wedding / engagement / reception / housewarming / naming ceremony / birthday / other]
Culture & region:     [e.g. South Indian Tamil, Punjabi, Bengali, Christian, Muslim Nikah — or "derive from design"]
Host / couple names:  [e.g. Bride: ___  Groom: ___ — or leave blank for placeholders]
Full names & parents: [optional]
Event(s):             [name · date · time/muhurtham · venue · address · city — repeat per event, e.g. Mehendi, Sangeet, Wedding, Reception]
Map link:             [optional https:// link]
Messages:             [blessing line, invitation line, closing thank-you — or "write tasteful defaults"]
Language(s):          [English only / bilingual, e.g. English + Tamil]
Music:                [built-in generative ambience / I will provide an MP3 / none]
Number of scenes:     [derive from design / a number]
Must include:         [e.g. RSVP button, countdown, add-to-calendar, dress code, gallery — or "none"]
Must avoid:           [e.g. no religious symbols, no couple illustration, no dark scenes]
Hosting:              [Vercel / Netlify / Cloudflare Pages / just a preview link]
```

## PART B — Instructions to Claude

Act as a senior creative director, illustrator, motion designer and React developer. Use my production-web-builder skill and follow it fully.

**Step 1 — Study the design.** Inspect every attached image carefully and write down:
- the storyboard: each scene or panel, what it shows, and the transition it implies
- the palette as hex codes (5–7 colours), the lighting and time of day, and the art style (watercolour, flat vector, realistic, line art, etc.)
- the architecture, motifs, flora, objects and clothing that carry the cultural identity
- the typography: serif, script and caps styles, and matching free fonts available through @fontsource
- the layout of the text on each scene, and anything that won't work on a phone in portrait

The design is creative direction only. Do not copy frames, logos or screenshots, and do not reuse any names, dates or venues shown in the design. Real details come only from Part A; everything else is a placeholder.

**Step 2 — Write the complete build prompt.** Fill in the PART C skeleton below with everything from Step 1 and Part A. Show me the finished prompt as one copy-able block, then carry it out immediately. Don't wait for approval unless something in Part A contradicts the design.

## PART C — Build-prompt skeleton (Claude fills every `{{…}}`)

```
PROJECT: Premium animated digital {{occasion}} invitation — {{culture/theme name}}

1. CREATIVE DIRECTION
Theme: {{one-line theme}}.
Visual identity: {{architecture}}, {{motifs & objects}}, {{flora}}, {{textiles/clothing}}.
Palette: {{hex list with names}}. Lighting: {{golden hour / dusk / night lamps…}}.
Art style: {{style}} — consistent across every scene.
Typography: script {{font}} for names, serif {{font}} for body, caps {{font}} for labels. All self-hosted.
Mood: an expensive, professionally produced invitation film. Elegant and calm, never busy.

2. SCENE SEQUENCE (one continuous experience, cross-faded)
Scene 1 — {{name}}: {{what is seen}} | motion: {{zoom/parallax/reveal}} | text: {{config fields}}
Scene 2 — {{name}}: … (repeat for every scene from the design, typically 6–9)
Always include: an opening/title scene, an invitation reveal with the names, a details scene
(date, time, venue, message, one card per event if there are several), a save-the-date scene,
and a closing scene with thank-you, names and Replay {{+ Add to Calendar / Map / RSVP if requested}}.

3. ANIMATION
Slow cinematic zooms on every background, layered foreground/midground/background parallax
(pointer-driven on desktop), {{signature reveal, e.g. doors opening / curtains parting / card unfolding}},
falling {{petals/confetti/leaves}} drawn in CSS, word-by-word text reveals, calligraphy "written"
with a pen-sweep clip reveal, line-art emblems that draw themselves, gently swinging hanging decor,
flickering lamp glows. Respect prefers-reduced-motion. No flicker between scenes.

4. ARTWORK
- First call the Higgsfield balance tool. If credits are available, generate one high-res, TEXT-FREE
  image per scene background plus transparent foreground sprites, with matching characters, lighting
  and palette. Tell me the credit cost before spending more than a small amount.
- If there are no credits, draw original layered illustrations procedurally in code (art-src/*.mjs,
  SVG with watercolour displacement filters) and render them to WebP with Playwright + sharp
  via `npm run art`.
- Every background gets a LANDSCAPE (2400×1500) and a PORTRAIT (1200×2100) version, each composed
  separately so the main subject stays visible on phones.
- Foreground pieces (pillars, doors, curtains, leaves, lamps, flowers, people) are separate transparent
  sprites anchored to the screen edges. Use different aspect versions where needed, e.g. wide doors for desktop.
- Never bake text into images. All assets go in public/assets/{backgrounds,sprites}.
- Never repeat the same background in two scenes.

5. FUNCTIONALITY
Loading screen with real progress (preload and decode the images for the current orientation)
→ "Open Invitation" button → automatic scene progression with per-scene timing from config.
HUD: clickable scene progress bar, prev/next, pause/resume, music on/off, replay.
Keyboard: ← → navigate, Space pauses, M toggles music.
Music starts only after the tap (autoplay rules): {{built-in Web Audio ambience in the culture's
style / user MP3 at /assets/audio/…}}. It pauses when the tab is hidden.
Mobile-first and responsive, tested on a 390×844 phone and a 1440×900 desktop.
Includes an error boundary, a 404 page, OG image, favicon, and noindex robots.txt.

6. TECHNOLOGY
React + Vite + JavaScript, Framer Motion, CSS animations, lucide-react, @fontsource fonts.
Modular: one component per scene in src/scenes, shared components (Plate, Layer/Parallax, Sprite,
Petals, RevealText, ornaments, Controls, Intro), hooks (useTimeline, usePreloader, useMusic,
useOrientation). Files ≤ 300 lines. ESLint + Prettier. GitHub Actions CI (lint, build, audit).

7. EDITABLE CONFIG — src/config/weddingConfig.js (or eventConfig.js)
All names, parents, events, dates, times, venues, map link, messages, music and per-scene
timings live here, with comments a non-programmer can follow. Values I gave: {{list}}.
Everything else uses [Bracketed Placeholders]. Never invent real details. All text renders as plain text.

8. SECURITY & QUALITY
Static site, no secrets. Map/RSVP links pass an https-only check and use rel="noopener noreferrer".
CSP + HSTS + nosniff + frame-ancestors + referrer-policy in vercel.json AND public/_headers, also
applied to `vite preview` so the CSP is tested locally. npm audit has 0 high findings. If RSVP or
email is requested, add a rate-limited serverless function with server-side validation.

9. PROCESS (do not stop at a static prototype)
a) Plan → b) scaffold → c) generate or draw the assets and review contact sheets of all backgrounds
(both orientations) and sprites; fix anything off-style → d) build each scene → e) build, then use
Playwright to screenshot every scene on desktop AND phone and fix overlaps, cropping, unreadable
text and console errors → f) test auto-advance, pause/resume, keyboard, music toggle and replay
→ g) run lint, the secret scan, XSS grep and npm audit → h) commit and push to my branch → i) publish
a private preview link (relative-path build) and send me a screenshot sheet of all scenes →
j) report in plain English: what was built, how it works, the checklist, what I need to do,
and how to check it myself.
```

---

### Tips for best results
- **Best quality:** first make the artwork with `docs/IMAGE_GENERATION_PROMPT.md` in ChatGPT, then attach those images here and add: *"Use my attached images as the artwork (file names match public/assets); don't generate or draw new ones."*
- A storyboard with one panel per scene (like the one used for this project) gives the most accurate result.
- If you want a specific person's look kept consistent (e.g. the couple), say so in "Must include". AI image credits on the connected generator help a lot here.
- To reuse this project's code as the starting point instead of building from scratch, add: *"Start from the akankshk08/wanwan repository and re-theme it."*

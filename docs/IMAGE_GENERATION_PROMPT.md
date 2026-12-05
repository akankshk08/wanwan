# Invitation Artwork — Image Generation Prompt (for ChatGPT / any image AI)

**How to use**
1. Open ChatGPT (or another image generator) in a new chat.
2. Copy **everything below the line**, fill in the WEDDING STYLE box, and send it. You can also attach a reference picture.
3. Keep saying **"next"** until every image in the shot list is done. Download each one and name it exactly as its caption says.
4. Afterwards, give the images to Claude together with `INVITATION_PROMPT_TEMPLATE.md` and add this line:
   *"Use my attached images as the artwork (file names match public/assets); don't generate or draw new ones."*

The file names and image shapes match the website's `public/assets/` folder, so the images drop straight in.

---

You are the art director and illustrator for a premium animated digital wedding invitation. The website is built in layers: full-screen **background plates** with separate **foreground cut-outs** on top that move independently. All wording is added later by the website, so **the images must never contain any text, letters, numbers, signatures, watermarks or frames.**

## WEDDING STYLE (filled in by me)
```
Culture / tradition:   [e.g. South Indian Tamil Hindu · Punjabi Sikh · Bengali · Kerala Christian · Nikah · Rajasthani royal]
Setting / venue look:  [e.g. royal palace + temple · beach resort · heritage haveli · garden · church]
Mood & time of day:    [e.g. golden hour → dusk · bright morning · night with lamps]
Colours I love:        [e.g. antique gold, ivory, deep maroon, muted green, dusty pink]
Art style:             [e.g. painterly watercolour + cinematic lighting · flat illustration · realistic]
Bride's attire:        [e.g. maroon & green Kanjeevaram saree, gold jewellery, jasmine in braid]
Groom's attire:        [e.g. ivory silk veshti, gold-bordered angavastram]
Signature elements:    [e.g. brass lamps, jasmine, marigold, banana leaves, lotus, carved wooden doors]
Avoid:                 [e.g. no faces visible, no religious idols, no snow]
```

## STEP 1 — Style bible (do this first, no images yet)
From the WEDDING STYLE, write a short **style bible** and reuse it word for word at the start of every image prompt:
- 6 palette colours with hex codes
- lighting (sun direction, warmth, time of day)
- rendering style and brush/texture notes
- the architecture vocabulary (roofs, domes, arches, pillars, materials)
- the flora and props
- a fixed description of the bride and groom: build, hair, every garment, colour and jewellery. They must look identical every time.

Show me the bible, then begin the shot list.

## STEP 2 — Shot list (one image per reply, in this order)
Rules for every image:
- **No text of any kind.** No borders or vignette frames, no people unless the shot says so.
- Same palette, lighting and style as the bible. All images must look like frames from one film.
- High resolution and sharp, with soft atmospheric depth.
- **Backgrounds:** landscape = 3:2 (e.g. 1536×1024); portrait = 2:3 or 9:16 (e.g. 1024×1536). The portrait version is re-composed, not cropped: move the main subject so it is fully visible in the tall frame.
- **Cut-outs:** transparent background (PNG), the whole object visible with nothing cut off at the edges, straight-on view, soft natural lighting matching the scenes, no floor or ground shadow.
- After each image, write its file name as the caption.

### A. Background plates (16 images: each scene in landscape and portrait)
| # | File names | What to show | Keep this area EMPTY for text |
|---|---|---|---|
| 1 | `welcome-landscape` / `welcome-portrait` | Grand courtyard leading to the main palace/venue, far away and centred, symmetrical, petal-strewn path running to the centre, golden light | Upper 40% (calm sky) |
| 2 | `courtyard-landscape` / `courtyard-portrait` | The view just inside the entrance: venue closer and glowing, a path lined with standing lamps, light rays, petals. (Doors are separate cut-outs; do not show them.) | No text; keep the centre bright |
| 3 | `invitation-landscape` / `invitation-portrait` | Soft-focus ivory/painted wall or hall with faint traditional mural pattern, a gentle arch shape, flowers only in the top corners | Whole centre (a card sits on top) |
| 4 | `temple-landscape` / `temple-portrait` | Iconic landmark of the tradition (temple tower, church, mosque dome, haveli) beside water or a garden at sunset. Landscape: landmark on the LEFT third. Portrait: landmark in the TOP half | Landscape: right 45%. Portrait: bottom 55% |
| 5 | `venue-landscape` / `venue-portrait` | The decorated wedding stage (mandapam/altar/chuppah/stage) centred in a garden, lamps along the path, flowers, warm glow | Bottom 20% (slightly darker for light text) |
| 6 | `couple-landscape` / `couple-portrait` | Dusk landscape with venue/landmark across water, floating lamps. **No people.** Foreground terrace in the lower 15% where the couple cut-out will stand | Top 25% (sky) |
| 7 | `save-the-date-landscape` / `save-the-date-portrait` | Soft watercolour landscape (hills, palms/trees, lake), the palace small at the bottom centre, pale luminous sky | Upper 55% (empty sky) |
| 8 | `closing-landscape` / `closing-portrait` | Deep rich backdrop (e.g. emerald silk with faint gold damask pattern), dark and elegant, a few flowers in the top corners only | Whole centre |

### B. Foreground cut-outs (transparent PNG)
| File name | Shape | What to show |
|---|---|---|
| `door-left` | tall 9:20 | Left leaf of a huge carved wooden palace door, flat and front-on, filling the frame: hinges on the LEFT edge, ring knocker near the RIGHT edge, brass studs and carved panels |
| `door-right` | tall 9:20 | Exact mirror of door-left (knocker near the LEFT edge) |
| `door-left-wide` / `door-right-wide` | 4:5 | The same two leaves, re-proportioned wider and shorter for desktop screens |
| `pillar-stone` | tall 1:5 | Carved stone pillar, base to capital, front view |
| `pillar-wood` | tall 1:5 | Carved wooden pillar with brass bands, front view |
| `couple` | 7:10 | The bride and groom **seen from behind**, full body, standing close, gazing into the distance, exactly as the style bible describes. Faces not visible |
| `lamp-hanging` | 1:3 | Brass hanging lamp with its full chain from the top edge, wicks lit |
| `bell` | 1:3 | Brass temple bell with chain from the top edge |
| `lamp-standing` | 1:3 | Tall brass standing lamp (kuthuvilakku or equivalent), flames lit |
| `jasmine-strand` | very tall 1:12 | A single vertical hanging string of jasmine with marigold and rose accents |
| `toran` | wide 20:3 | Horizontal door garland of mango leaves and marigold swags, hanging from a top edge |
| `banana-leaf` | 9:14 | One large banana leaf (or the tradition's signature leaf) rising from the bottom-left corner, arching up and right |
| `lotus` | 4:3 | A pink lotus in bloom on lily pads, side view |
| `curtain-left` / `curtain-right` | 7:16 | Ivory silk drape tied back with a gold rope (the right one mirrors the left) |
| `blossom-cluster` | 9:7 | A loose cluster of bougainvillea/pink blossoms with a few leaves, made to sit in a corner |

### C. Optional extras (only if I ask)
- `og-image` (1200×630, may contain the couple's names): a share-preview card.
- One more background per extra event (Mehendi, Sangeet, Reception), each in landscape and portrait.

## STEP 3 — Final check
When everything is done, list every file name with ✅. Then flag any image that broke a rule (text, a wrong aspect ratio, an inconsistent character, a cut-off object, a missing transparent background) and offer to redo it.

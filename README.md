# A small world for my wife

A private, mobile-first interactive website built for Ishika, a soft, handcrafted little world of
letters, stars, memories, a quiz, a distance, and a final letter, plus a notebook of quiet
observations, an emergency kit, a jar of 100 reasons, a future, the places she exists, a door, a
growing seed, and her digital garden.

> You’re not my girlfriend. You’re my wife. This is just our long-distance era.

## Tech

- React 19 + TypeScript + Vite
- Tailwind CSS (custom cream/blush/lavender/plum theme)
- GSAP + ScrollTrigger (scene transitions, scroll storytelling)
- anime.js (small decorative motion, star ripple)
- Lenis (smooth scroll, desktop only)
- Howler.js (optional sound, muted state persisted)
- canvas-confetti (one celebratory burst)
- LocalStorage (progress, discoveries, secrets, wife mode)

No heavy 3D, no autoplay audio, no external runtime dependencies beyond fonts (self-hosted).
The build uses a relative `base`, so the same `dist/` works at any URL, including a GitHub
Pages sub-path like `username.github.io/forwife/`.

## Run locally

```bash
npm install
npm run dev
```

Open the printed local URL. Test on phone widths (360/375/390/412 px) via DevTools.

## Build for production

```bash
npm run build
npm run preview   # serve the built dist/ locally
```

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository (e.g. `username/forwife`).
2. GitHub repo settings → **Settings → Pages → Build and deployment → Source**:
   choose **GitHub Actions**.
3. That’s it. The included workflow (`.github/workflows/deploy.yml`) runs on every push to
   `master`/`main`, builds `npm run build`, and publishes the `dist/` folder.
4. Your site is live at `https://username.github.io/forwife/`. Because the base is relative,
   it also works if you later move it to a custom domain or the Pages root.

Notes:

- No separate action is needed to “enable” Pages beyond selecting **GitHub Actions** as the
  source.
- Add `CNAME` in `public/` if you ever attach a custom domain.

## Deploy to Cloudflare Pages (alternative)

1. Push this folder to a git repo (or connect the folder directly in Cloudflare Pages).
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**
   (or **Direct Upload** with the `dist/` folder).
3. Build settings: **Build command** `npm run build`, **Output directory** `dist`.
4. Deploy. Every push to the connected branch redeploys.

## Add your personal content (no code changes needed)

Everything personal lives in `src/data/`. Open a file, replace the `REPLACE THIS …` / placeholder
values, save. Build again (or HMR updates instantly in `npm run dev`).

| File | What to edit |
| --- | --- |
| `src/data/siteContent.ts` | Names, opening line, every headline, the lock-screen date, the final letter wording, the important dates |
| `src/data/stars.ts` | The 24 “little things I love” in the Star Garden |
| `src/data/letters.ts` | The 8 “Open when…” letters (add image/voiceNote per letter) |
| `src/data/memories.ts` | The museum cards (photos, songs as title/artist only, stories) |
| `src/data/quiz.ts` | Quiz questions + answers (`correctIndex` is 0-based) |
| `src/data/notices.ts` | The notebook pages of quiet observations |
| `src/data/emergency.ts` | The emergency kit items |
| `src/data/jar.ts` | The 100 tiny reasons |
| `src/data/future.ts` | The future “ordinary moments” cards |
| `src/data/places.ts` | The bubbles of where she exists |
| `src/data/door.ts` | The “If I were there” door lines |
| `src/data/secrets.ts` | Easter-egg titles/rewards (33 secrets) |

### Photos & audio

- Drop images into `public/images/` and reference them with `assetUrl("/images/your-photo.webp")`.
- Drop sounds into `public/audio/`. Expected names:
  - SFX: `envelope-open.mp3`, `star-sparkle.mp3`, `soft-chime.mp3`, `paper.mp3`, `ambient.mp3`.
  - Music (looping, crossfaded): `love-of-akinci.mp3` (main), `golden-brown-lovestory.mp3`
    (emotional sections / final letter), `good-looking.mp3` (plays on the shared-song memory).
  If a file is missing, that sound is skipped silently, the site still works.
- Voice notes: put an `.mp3` in `public/audio/` and add
  `voiceNote: assetUrl("/audio/name.mp3")` to a letter.

Missing audio/images never break the experience; the app degrades gracefully.

## Scenes & unlock rules

1. **The Invitation**, enter, ambient starts (never autoplay).
2. **“Somehow, I Found You”**, name reveal.
3. **The Star Garden**, 24 tappable stars; discoveries persist.
4. **Open When…**, 8 envelopes; after all 8, the scared letter unlocks.
5. **Our Little Museum**, swipeable memory cards (the shared-song card plays *Good Looking*).
6. **How well do you know your husband?**, 6-question quiz.
7. **The Distance**, scroll to bring two lights together, then **REMOVE DISTANCE**
   (it will not teleport. It will try. It is sorry. It makes a website instead.)
   Includes the real dates: **8 October** (first talk) and **17 October** (confession).
8. **Things You Don’t Know I Notice**, a notebook of quiet observations.
9. **Your Husband’s Emergency Kit**, a virtual rescue kit.
10. **The 100 Tiny Reasons**, draw a reason from the jar.
11. **The Version of the Future**, ordinary moments, folded in a pocket.
12. **The Places You Exist**, bubbles of where she lives.
13. **If I Were There Right Now…**, a door that opens.
14. **How You Changed My World**, keep scrolling; something grows.
15. **Her Digital Garden**, blooms as she explores.
16. **The Final Letter**, unlocks when: 60% of stars, 3 letters opened, quiz done.

33 secrets reward curiosity. At 8 secrets, **Wife Mode** appears on the world map, a warmer
palette, falling petals, and a very specific legal disclaimer.

## Accessibility & performance

- Minimum 44 px tap targets, `100dvh`, safe-area insets, no horizontal overflow.
- `prefers-reduced-motion` is respected everywhere (no flashing, no strobing).
- Heavy scenes are lazy-loaded; images lazy-load and decode async; layout animated with
  transform/opacity only.
- `npm run build` runs `tsc` type-checking; `npm run lint` runs oxlint.

## QA scripts (optional)

`scripts/coretest.mjs` and `scripts/newscenes.mjs` are headless-Chromium smoke tests of the full
journey (unlock, stars persistence, final letter, wife mode, every new scene, no horizontal
overflow). They need `puppeteer-core` installed locally (it is not a project dependency):

```bash
npm run build && npm run preview &   # serve dist/ on :4173
npm i -D puppeteer-core
node scripts/coretest.mjs
node scripts/newscenes.mjs
```

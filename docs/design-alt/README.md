# Alternative design (for comparison only)

Live preview (sample data, no backend): https://vibecode-design-alt-hackathonvibe.vercel.app

This branch is an optional alternative to the frontend design on the `frontend` branch / `main`.
It does not replace that design. The team compares both and decides what to merge or delete.

Base: frontend commit `ca5f038` (before the dark glass styling). Logic and API calls are unchanged; only layout, styles and display effects differ.

## What is different
- Fonts: Unbounded (title, total, counters) + Golos Text (body), both with Cyrillic; base size 18px for projector readability; tabular digits.
- Hero: green gradient band with a slow glow, "Голосовой помощник · Финансы" badge, live status pill.
- Waiting state: animated voice equalizer and the VoiceOS phrase as a quote card.
- Report appears: panel highlight, total counts up from 0 (final frame is always the exact backend string), table rows slide in, per-row share bars.
- Styled upload drop zone and file cards.
- Fits 1280×720 without scrolling (total, counters, all 4 rows). Single column on mobile. Animations off with `prefers-reduced-motion`.
- Dark theme in the same palette as the current frontend (near-black #0C0C0D, light text #F5F3F1, orange accent #FF803D), chosen by the team over the light tokens in `docs/DESIGN.md`. Fonts deviate from the documented Inter: needs lead approval.
- Fonts load via `next/font/google`, so `npm run build` needs internet.

## Screenshots
| Waiting for VoiceOS | Report ready | Mobile |
|---|---|---|
| ![](1-waiting.png) | ![](2-report.png) | ![](3-mobile.png) |

## Try it
```sh
git switch design/alt-redesign
cd frontend && npm ci && npm run dev
```
Backend as usual on 127.0.0.1:8000.

## Ideas that could be ported onto the current design
Fonts, total count-up, row share bars, voice equalizer in the waiting state.

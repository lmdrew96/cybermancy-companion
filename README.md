# MATR1X 0VERL0AD: CYBERMANCY — Companion

A table-side companion app for the physical cyberpunk tarot solitaire game **MATR1X 0VERL0AD: CYBERMANCY** by Michael Elliott. You still play with real cards — this app is the deck-build guide, royal health/Firewall tracker, campaign progress tracker, and rules reference you'd otherwise dig out of the PDFs for.

Full rules live in `Rules/` (source PDFs, gitignored — copyrighted material, not distributed with the repo).

## Features

- **Deck builder** — mode select (Basic 54-card, Campaign 6-chapter, Advanced full 78-card tarot) with a build checklist and random challenge draw per mode
- **Royal tracker** — the Matrix board (8 zones around a center cell), royal placement and health/Firewall tracking, overload calculator, and Knight + Major Arcana tracking in Advanced mode
- **Campaign tracker** — chapter progress, narrative panel, unlocked-card list, win/loss logging, win-streak counter
- **Rules reference** — full rulebook browser with table of contents and card codex, rendered from structured content instead of raw PDF text
- **Settings** — app-wide preferences (reduced motion, etc.), all persisted on-device

## Stack

Next.js (App Router) + TypeScript + Tailwind CSS. Zustand (`persist` middleware, localStorage) for state — no backend, no login, everything runs on-device. PWA via Serwist, installable and offline-capable.

## Development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
pnpm build
```

Runs `next build`, then `serwist build` to bundle and precache the service worker (`public/sw.js` — generated, gitignored). Serwist runs in "configurator mode" via `@serwist/cli` since its webpack plugin doesn't support Next.js 16's default Turbopack build.

## Project structure

- `app/` — routes (App Router): `deck-builder/` (mode select + basic/campaign/advanced/random-challenge), `tracker/` (royal + Firewall tracker), `campaign/`, `rules/[section]/`, `settings/`
- `components/` — UI, grouped by feature (`royal-tracker/`, `campaign/`, `rules/`, `deck-builder/`, `layout/`, `ui/` for generic primitives)
- `lib/game/` — pure game-rules types and logic (`rules-engine.ts` has no UI/store dependencies, by design — reusable if a digital card table ever gets built)
- `lib/store/` — Zustand stores (`useTrackerStore`, `useCampaignStore`, `useSettingsStore`)
- `content/` — rulebook text, campaign chapter data, and card codex as structured data, not hardcoded into components

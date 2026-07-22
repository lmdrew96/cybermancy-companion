# MATR1X 0VERL0AD: CYBERMANCY — Companion

A table-side companion app for the physical cyberpunk tarot solitaire game **MATR1X 0VERL0AD: CYBERMANCY** by Michael Elliott. You still play with real cards — this app is the deck-build guide, royal health/ICE tracker, campaign progress tracker, and rules reference you'd otherwise dig out of the PDFs for.

Full rules live in `Rules/` (source PDFs).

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

- `app/` — routes (App Router)
- `components/` — UI, grouped by feature (`royal-tracker/`, `campaign/`, `rules/`, `deck-builder/`, `layout/`, `ui/` for generic primitives)
- `lib/game/` — pure game-rules types and logic (`rules-engine.ts` has no UI/store dependencies, by design — reusable if a digital card table ever gets built)
- `lib/store/` — Zustand stores
- `content/` — rulebook text, campaign chapter data, and card codex as structured data, not hardcoded into components

See `/Users/nae/.claude/plans/vast-moseying-lollipop.md` for the full phase-1 architecture plan.

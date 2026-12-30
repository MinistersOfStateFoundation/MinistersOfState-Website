# Ministers of State — Official Website (`Next.js 16.5.3`)

Official marketing showcase, Civic Codex, Modding SDK portal, and release verification center for **Ministers of State** (*Republic of Samyukta*) — a dedicated pure-Rust Bevy `0.20.1` parliamentary governance game publishing on **Steam, Apple App Store, Google Play Store, and as Standalone offline packages** (not played in the browser).

- **Framework:** Next.js `16.5.3` (App Router, `output: 'standalone'`) · React `19.2` · Tailwind CSS v4 · TypeScript `5.9`
- **Container:** Multi-stage non-root `node:22-alpine` (`uid 1001 nextjs:nodejs`) with `HEALTHCHECK` on `/api/health`
- **Target Dev URL:** `https://dev.ministersofstate.com` (Traefik v3 CNSA 2.0 TLS 1.3)
- **License:** Apache-2.0 (`MinistersOfStateFoundation` Open-Source)

## Local Setup & Verification

1. Install dependencies (Node `>= 22`):
   ```bash
   npm install
   ```
2. Run development server or standalone production verification:
   ```bash
   npm run dev
   # or verify lint + type-check + production standalone build:
   npm run verify
   ```

## Routes

- `/` — Official game showcase (Cabinet Obsidian Dark & Gazette Parchment Light modes, verified `109.55 FPS` Retina screenshot gallery, and **Steam / Apple App Store / Google Play Store / Standalone** platform roadmap)
- `/civic-codex` — Trilingual (`EN` / `മലയാളം` / `हिन्दी`) `Innvt.CivicConcepts.v1` reference & one-way read-only `rashtreeya://` links
- `/modding` — Declarative `Innvt.MosScenarioMod.v1` schema, sample federation packs, and CLI validator guide
- `/downloads` — **Steam, Apple App Store, Google Play Store** pre-launch overview, verified **Standalone** releases (`macOS arm64`, `Linux/Omega OS arm64`, `Windows x64` staged), SHA-256 / CNSA 2.0 verification, and `THIRD_PARTY_NOTICES` audit summary
- `/api/health` — Liveness JSON probe (`200 OK`)

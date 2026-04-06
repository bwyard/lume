# Lume — Claude Navigation

## Project

Functional lighting control platform. Thesis tool.
Full context: `ROADMAP.md`, `docs/adr/`

## Session Start

```bash
cd C:/Users/bwyar/development
node claude-resources/session.js start lume --verbose
node claude-resources/session.js signals
```

## Current Phase

**Phase 0 complete.** Phase 1 not started.
Next: planning session for `@lume/core` before any code is written.

## Session Protocol

Every package gets its own planning session before implementation.
No code is written without Bree walking through the design first.

## Code Style

- `const` everywhere — no `let`, no `var`
- Arrow functions only — no `function` declarations
- No classes — factory functions (`createX`) instead
- Full descriptive names — no abbreviations
- `// HARDWARE BOUNDARY` on every function crossing into physical hardware
- Full TSDoc on all exports
- Biome for lint + format (`pnpm lint`, `pnpm lint:fix`)

## Packages

| Package | Path | Status |
|---|---|---|
| `@lume/core` | `packages/core/` | ⬜ not started |
| `@lume/govee` | `packages/govee/` | ⬜ not started |
| `@lume/hardware` | `packages/hardware/` | ⬜ not started (Phase 2) |
| `@lume/dsl` | `packages/dsl/` | ⬜ not started (Phase 2) |
| `@lume/api` | `packages/api/` | ⬜ not started |
| `@lume/cli` | `packages/cli/` | ⬜ not started |
| `@lume/score` | `packages/score/` | ⬜ not started (Phase 3) |
| `@lume/app` | `packages/app/` | ⬜ not started (Phase 4) |

## Stack

- Node 24.14.1 (fnm, `.node-version` pins it)
- TypeScript 5.7+, strict
- Biome (lint + format)
- Vitest (testing)
- Turborepo (build pipeline)
- Hono (HTTP API, Phase 1+)
- SvelteKit (web app, Phase 4)
- Rust + NAPI-RS (hardware layer, Phase 2+)

## Key ADRs

- ADR-001: TypeScript DSL (not a custom language yet)
- ADR-002: LightingProvider = Gate's reference interface
- ADR-003: LightProgram = pure function of TemporalTick
- ADR-004: REST Phase 1 → LAN + BLE Phase 2 → Matter/DMX future
- ADR-005: Stack — Rust for hardware, TypeScript for everything else

## Thesis Claim

Lighting state is a pure function of time.
Audio-causal events (TemporalTick) drive hardware output.
Hardware boundary is explicit in the type system.

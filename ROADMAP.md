# Lume Roadmap

## What is Lume

Lume is a whole-house functional lighting control platform. Write light programs
as pure functions of time, assign them to devices and groups, and run them from
any surface — CLI, HTTP API, or web app. Syncs bidirectionally with Score for
live performance.

**Thesis claim:** lighting state is a pure function of time. Audio-causal events
drive hardware output. The hardware boundary is explicit in the type system.

---

## Packages

| Package | Purpose | Status |
|---|---|---|
| `@lume/core` | Interfaces, Color, LightState, DeviceCapabilities | ⬜ not started |
| `@lume/govee` | Govee REST + LAN adapters | ⬜ not started |
| `@lume/hardware` | Rust/NAPI-RS wrapper (btleplug, serialport-rs) | ⬜ not started |
| `@lume/dsl` | Functional DSL for light programs | ⬜ not started |
| `@lume/api` | Hono HTTP server + WebSocket | ⬜ not started |
| `@lume/cli` | CLI commands | ⬜ not started |
| `@lume/score` | Score/Conductor bridge (bidirectional) | ⬜ not started |
| `@lume/app` | SvelteKit web UI | ⬜ not started |

**External dependency:** `nimble` — standalone OSS BLE library (`github.com/bwyard/nimble`).
Lume imports it as a dependency. Not part of this monorepo.

---

## Phase 0 — Foundation ✅

Goal: ADRs written, repo scaffolded, ROADMAP committed. No application code.

- [x] ADR-001: DSL language choice
- [x] ADR-002: LightingProvider as Gate reference interface
- [x] ADR-003: Temporal model
- [x] ADR-004: Transport strategy
- [x] ADR-005: Stack decisions
- [x] pnpm monorepo + Turborepo scaffold
- [x] Biome, Vitest, TypeScript configured
- [x] CI/CD workflows
- [x] GitHub templates
- [x] ROADMAP, CLAUDE.md, CONTRIBUTING, SECURITY, CODE_OF_CONDUCT
- [x] Conventional commits hook
- [x] Renovate

---

## Phase 1 — REST + CLI ⬜

Goal: control Govee devices over REST from the CLI and HTTP API.
No BLE, no LAN, no DSL, no daemon. Just: send commands to lights.

**Each package requires its own planning session before implementation.**

Packages: `@lume/core`, `@lume/govee`, `@lume/api`, `@lume/cli`

Definition of done:
- `lume devices` lists real Govee devices
- `lume color #ff0080 --device basement-strip` sets a light
- `lume on --group basement` turns on a group
- HTTP API running locally, same commands via REST
- Config layer: devices.ts, groups.ts, .env

---

## Phase 2 — DSL + LAN + BLE ⬜

Goal: functional DSL for writing light programs. LAN transport. BLE via nimble.
Daemon process for persistent execution.

**Each package requires its own planning session before implementation.**
**Blocked on: nimble planning session completed.**

Packages: `@lume/dsl`, `@lume/hardware`, Govee LAN adapter, daemon runtime
External: nimble (own repo, own planning session)

Definition of done:
- Write a light program as a TS function, load it onto a device, it runs
- Daemon persists across CLI disconnects
- LAN transport working for capable devices
- BLE transport working for Bluetooth-only devices
- Scenes saveable as .ts files in scenes/

---

## Phase 3 — Score Bridge ⬜

Goal: bidirectional sync with Score. Lights react to TemporalTick.
Lume can send commands back to Score.

**Requires dedicated planning session before implementation.**
**Blocked on: Phase 2 complete.**

Packages: `@lume/score`

Definition of done:
- Score running a track → lights pulse with beat
- Lume lighting cue → triggers Score audio event
- Bridge stable across Score restarts

---

## Phase 4 — Web App ⬜

Goal: control everything from a browser. Mobile-first. Monaco script editor.

**Requires dedicated planning session before implementation.**
**Blocked on: Phase 2 complete.**

Packages: `@lume/app`

Definition of done:
- Device grid showing all lights + current state
- Color picker, brightness slider, scene browser
- Monaco editor for writing and loading DSL programs
- Works on phone from the basement

---

## Future Phases

Each needs a planning session when the time comes.

- **Matter transport** — for Matter-compatible devices
- **DMX/Art-Net** — pro venue, connects when Score does full DJ sets
- **Conductor bridge** — replace Score tick with Conductor when it exists
- **Chronicle integration** — record LightState stream for temporal storage
- **Custom Rust hardware library** — time as first-class citizen in the type system
- **nimble expansion** — broader hardware transport, feeds Gate

---

## External Projects

### nimble
Standalone OSS BLE library for Node.js. Fills the gap left by abandoned `noble`.
Built on `btleplug` (Rust) via NAPI-RS. Clean functional TypeScript API.

Repo: `github.com/bwyard/nimble`
Needed by: `@lume/hardware` (Phase 2)

---

## Ecosystem Dependencies

| When this exists | Lume can |
|---|---|
| Conductor | Replace Score tick with Conductor tick |
| Chronicle | Record LightState stream |
| Gate | Extract LightingProvider → Gate interface |
| Relay | Replace internal event bus with Relay |
| Pact | Formalise light event schemas |

---

## Decision Log

See `docs/adr/` for all architecture decisions.

Key settled decisions (lume s000, 2026-04-06):
- TypeScript for API/DSL/CLI/app — Rust/NAPI-RS for hardware I/O (Phase 2+)
- LightingProvider is Gate's reference prototype (ADR-002)
- LightProgram = pure function of TemporalTick (ADR-003)
- REST Phase 1, LAN + BLE Phase 2, Matter + DMX future (ADR-004)
- nimble is a standalone OSS library, not part of this monorepo (ADR-004)
- JSON only exists at boundaries — always typed before entering the application
- Every package requires a planning session before implementation

---

## Contributing

Every package is designed in a planning session before implementation begins.
Open an issue before writing code. Check `docs/adr/` first.

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup and code style.

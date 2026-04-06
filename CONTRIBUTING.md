# Contributing to Lume

## Before You Start

Every package is designed in a planning session before implementation begins.
Open an issue describing what you want to work on before writing code.
Check `docs/adr/` for settled architectural decisions.

## Code Style

- `const` everywhere — no `let`, no `var`
- Arrow functions only — no `function` declarations
- No classes — factory functions (`createX`) instead
- Full descriptive names — no abbreviations
- `// HARDWARE BOUNDARY` annotation on every function that crosses into physical hardware
- Full TSDoc on all exported functions and types

## Commits

This project uses [Conventional Commits](https://www.conventionalcommits.org/).

```
feat(core): add Color interpolation utility
fix(govee): handle device timeout correctly
docs(adr): add ADR-006 for LAN transport design
test(govee): add REST adapter unit tests
```

Types: `feat`, `fix`, `docs`, `test`, `refactor`, `chore`, `perf`, `ci`, `build`

A commit-msg hook enforces this format automatically.

## Pull Requests

- One concern per PR
- Tests required for all new behaviour
- No `any` types
- Reference the relevant ADR if implementing an architectural decision

## Setup

```bash
# Install Node 24 via fnm
fnm install 24 && fnm use 24

# Install dependencies
pnpm install

# Run tests
pnpm test

# Lint
pnpm lint
```

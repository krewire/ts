# AGENTS.md — Krewire TypeScript Monorepo

Agent guide for AI agents working inside `github.com/krewire/ts` ([https://github.com/krewire/ts](https://github.com/krewire/ts)).

## Architecture Rules & Invariants

- **Zero Third-Party Runtime Dependencies**: All `@krewire/*` packages must rely strictly on Web Standard APIs and Node.js built-ins (`node:*`).
- **Downward-Only Dependencies**:
  - `core/*` may depend only on Node/Web standard APIs and `@krewire/errors`.
  - `security/*` may depend on `core/*`.
  - `web/*`, `ai/*`, `mcp/*` may depend on `core/*` and `security/*`.
- **Strict TypeScript**: `strict: true`, ESM (`NodeNext`), and full `.d.ts` declaration output.
- **Language Standard**: Write all code, comments, documentation, and commit messages strictly in English. Do not use local filesystem paths in documentation; use GitHub URLs (`https://github.com/krewire/ts/...`).

## Quality Gates

Before completing any task:
```bash
npm run build
npm test
```

# AGENTS.md — Krewire TypeScript Monorepo

Agent guide for AI coding agents working inside `github.com/krewire/ts` ([https://github.com/krewire/ts](https://github.com/krewire/ts)).

`krewire/ts` provides modular, zero-runtime-dependency TypeScript/JavaScript libraries (`@krewire/*`) for the Krewire polyglot SDLC ecosystem.

## Language & Documentation Standards

- **Write all stored artifacts strictly in English** — code, comments, JSDoc, documentation, and commit messages.
- Never use local filesystem paths in documentation; use GitHub URLs (`https://github.com/krewire/ts/...`).
- If the human writes in Indonesian or another language, reply in the human's language in chat dialogue while keeping all repository files in English.

## Architecture Rules & Invariants

- **Zero Third-Party Runtime Dependencies**: All `@krewire/*` packages must rely strictly on Web Standard APIs (`fetch`, `URL`, `crypto`, `ReadableStream`) and Node.js built-ins (`node:*`).
- **Downward-Only Dependencies**:
  - `core/*` (`@krewire/config`, `@krewire/errors`, `@krewire/env`, `@krewire/log`) may depend only on Web/Node standard APIs and `@krewire/errors`.
  - `security/*` (`@krewire/security`, `@krewire/validation`) may depend on `core/*`.
  - `web/*`, `ai/*`, `mcp/*`, `tui/*`, `ui/*` may depend on `core/*`, `security/*`, and lower domain packages within their own layer without cycles.
- **Strict TypeScript**: `strict: true`, `exactOptionalPropertyTypes: true`, ESM (`NodeNext`), `rewriteRelativeImportExtensions: true`, and full `.d.ts` declaration output.

## Quality Gates

Before completing any task, run:
```bash
npm run build
npm test
```

## AI-Native Engineering & Krewire MCP

This repository ships with [`.mcp.json`](https://github.com/krewire/ts/blob/main/.mcp.json) and [`llms.txt`](https://github.com/krewire/ts/blob/main/llms.txt) for AI-Native Engineering workflows:
- **Remote MCP**: `https://krewire.com/mcp` (`get_ecosystem`, `get_architecture_rules`, `search_docs`, `list_components`)
- **Local Workspace MCP**: `krew mcp --stdio` (`kiw_ecosystem_topology`, `kiw_verify`, `kiw_run_tests`)

## Git Commit & Push Convention

- **Conventional Commits per Scope**: `<type>(<scope>): <description>` (e.g., `feat(tui): ...`, `fix(web): ...`, `docs(agents): ...`).
- **Auto Commit & Push**: Commit per scope and push to `main` once quality gates pass.

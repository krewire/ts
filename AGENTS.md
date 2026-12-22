# AGENTS.md — ts (`@krewire/*`)

Modular TypeScript/JavaScript monorepo (`@krewire/*`, zero third-party runtime deps, strict ESM, MIT).
Global rules and Git invariants live in root `../AGENTS.md` and `../CONVENTIONS.md`. See `llms.txt` and `.mcp.json` for AI tooling.

## Local Invariants

- **Zero Runtime Deps**: Use only Web Standard APIs and Node built-ins (`node:*`).
- **Downward-Only**: `core/*` = stdlib + `@krewire/errors`; `security/*` → `core/*`; `web/*`, `ai/*`, `mcp/*`, `tui/*`, `ui/*` → lower layers without cycles.
- **Strict TS**: `strict: true`, `exactOptionalPropertyTypes: true`, ESM (`NodeNext`), `rewriteRelativeImportExtensions: true`, full `.d.ts`.
- Never use local filesystem paths in docs; use GitHub URLs.

## Verify

```bash
npm run build && npm test
```

## Closing Replies

- End every task reply with a concise, actionable **Next Steps** recommendation (1–3 concrete follow-ups relevant to the completed work).

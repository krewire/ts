# Contributing to `krewire/ts`

This repository contains the 9 modular TypeScript packages (`@krewire/*`: `ai`, `app`, `core`, `mcp`, `security`, `test`, `tui`, `ui`, `web`).

## Rules

- Keep all stored code, comments, docs, and commit messages in **English**.
- Browser TypeScript/JS belongs in `ts/ui/`; Go (`go/ui/`) consumes it instead of duplicating inline JS.
- Libraries must remain independent and must not depend on `krew` or product apps.
- Respect per-module `LICENSE` files under the root **MIT License (Open-Core Default)**.
- One `package.json` per package. Never hardcode secrets, URLs, or tokens.

## Workflow & Quality Gates

1. Use Conventional Commits (`<type>(<scope>): <description>`).
2. Run typecheck, build, and tests for the touched package(s) before pushing:
   ```bash
   npm test
   ```
3. Open a pull request against `main` with a clear summary and verification output.

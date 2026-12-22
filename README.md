# Krewire TypeScript Libraries (`@krewire/*`)

> Layer 5 **Krewire Libraries** — 9 flat, zero-dependency ESM TypeScript workspace packages structured as `ts/<module>/`, MIT licensed.

## Packages (9 npm workspaces)

| Package | Directory | Subpath Exports | Description |
|---|---|---|---|
| `@krewire/core` | `core/` | `.`, `./config`, `./env`, `./errors`, `./log` | Config secret expansion, env parsing, structured errors, and leveled logger |
| `@krewire/security` | `security/` | `.`, `./http`, `./validation` | Path traversal guards (`safePath`), SSRF checks (`safeUrl`), and schema validation |
| `@krewire/web` | `web/` | `.` | Typed JSON `HttpClient` with SSRF protection |
| `@krewire/ai` | `ai/` | `.` | SSE event-stream parsing utilities |
| `@krewire/mcp` | `mcp/` | `.` | JSON-RPC 2.0 MCP client |
| `@krewire/ui` | `ui/` | `.`, `./styles`, `./runtime` | UI element builders, design tokens, CSS helpers, and browser reactive runtime |
| `@krewire/tui` | `tui/` | `.`, `./prompt`, `./term` | CLI/TUI router, interactive prompts, ANSI styling, sanitization, and wrapping |
| `@krewire/test` | `test/` | `.` | Vitest/Pest-style BDD test suite and fluent assertions |
| `@krewire/app` | `app/` | `.` | Composite application runtime unifying `@krewire/core`, `@krewire/tui`, `@krewire/ui`, and `@krewire/test` |

## Installation

Configure the Krewire unified registry for `@krewire`:

```ini
@krewire:registry=https://pkg.krewire.com/npm/
```

```bash
npm install @krewire/core @krewire/ui
```

## Build & Test

Requires Node.js `>= 22.0.0`.

```bash
npm install --no-audit --no-fund
npm run build
npm test
```

## Documentation

- [docs/index.md](docs/index.md) — Documentation hub
- [docs/getting-started.md](docs/getting-started.md) — Quick start
- [docs/modules/index.md](docs/modules/index.md) — Package reference
- [AGENTS.md](AGENTS.md) — AI agent guide
- [llms.txt](llms.txt) — Compact LLM context index

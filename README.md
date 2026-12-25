# Krewire TypeScript Libraries (`@krewire/*`)

> Layer 5 **Krewire Libraries** — 18 flat, zero-dependency ESM TypeScript workspace packages mirroring `go/`, MIT licensed.

## Packages (18 npm workspaces)

| Package | Directory | Description |
|---|---|---|
| `@krewire/ai` | `ai/` | SSE event-stream parsing utilities |
| `@krewire/app` | `app/` | Composite application runtime and framework-agnostic HTTP adapter |
| `@krewire/async` | `async/` | Retry backoff and feature flag helpers |
| `@krewire/cache` | `cache/` | In-memory TTL cache store |
| `@krewire/config` | `config/` | Typed configuration loader (`defaults < overrides < env`) |
| `@krewire/core` | `core/` | Bridge contract, config secret expansion, env parsing, errors, and logger |
| `@krewire/data` | `data/` | Repository interface and in-memory store |
| `@krewire/infra` | `infra/` | Declarative deployment plan and state drift diff |
| `@krewire/mcp` | `mcp/` | JSON-RPC 2.0 MCP client |
| `@krewire/messaging` | `messaging/` | In-process event bus and notification envelopes |
| `@krewire/observability` | `observability/` | Health check registry and metric counters |
| `@krewire/runtime` | `runtime/` | Deterministic DAG topological planner |
| `@krewire/security` | `security/` | Path traversal checks (`safePath`), SSRF checks (`safeUrl`), and validation |
| `@krewire/test` | `test/` | BDD test suite and fluent assertions (mirrors `go/testing`) |
| `@krewire/tui` | `tui/` | CLI/TUI router, prompts, ANSI styling, and wrapping |
| `@krewire/ui` | `ui/` | UI element builders, design tokens, CSS helpers, and reactive runtime |
| `@krewire/util` | `util/` | Slug, pagination, and currency helpers |
| `@krewire/web` | `web/` | Typed JSON `HttpClient` with SSRF protection |

## Build & Test

Requires Node.js `>= 22.0.0`.

```bash
npm run build
npm test
```

## Documentation

- [docs/index.md](docs/index.md) — Documentation hub
- [docs/getting-started.md](docs/getting-started.md) — Quick start
- [docs/modules/index.md](docs/modules/index.md) — Package reference
- [AGENTS.md](AGENTS.md) — AI agent guide
- [llms.txt](llms.txt) — Compact LLM context index

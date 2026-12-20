# Krewire TypeScript (`krewire/ts`)

> **Modular TypeScript/JavaScript libraries for the Krewire polyglot SDLC ecosystem.**

While [Krewire Go](https://github.com/krewire/go) (`pkg.krewire.com/go/*`) serves as the primary systems and backend foundation, `krewire/ts` (`@krewire/*`) provides lightweight, zero-dependency, tree-shakeable TypeScript/JavaScript packages for Node.js, edge runtimes, and browser clients.

## Design Philosophy

- **Modular Libraries, Not a Framework**: Import only the `@krewire/*` packages you need.
- **Zero Third-Party Runtime Dependencies**: Built strictly on Web Standard APIs (`fetch`, `URL`, `crypto`, `ReadableStream`) and Node.js built-ins.
- **Three Pillars**:
  - **Secure**: Directory traversal guards (`safePath`), SSRF defenses (`safeUrl`), and `${env:NAME}` secret resolution.
  - **Sustainable**: Strict ESM, zero runtime bloat, and MIT-licensed open-core foundation.
  - **Scalable**: Domain-categorized monorepo mirroring `krewire/go`.

## Packages

| Package | Directory | Description |
|---|---|---|
| `@krewire/config` | `core/config` | Typed JSON/env config loader with `${env:NAME}` expansion |
| `@krewire/errors` | `core/errors` | Structured `KrewireError`, error codes, and causal wrapping |
| `@krewire/env` | `core/env` | Typed environment reader and `${env:NAME}` secret resolver |
| `@krewire/log` | `core/log` | Structured JSON logger with levels and correlation IDs |
| `@krewire/security` | `security/http` | `safePath` traversal guard and `safeUrl` SSRF defense |
| `@krewire/validation` | `security/validation` | Schema and field validator (`required`, `minLength`, `isEmail`) |
| `@krewire/http` | `web/http` | Typed `fetch` HTTP client with timeout, retries, and SSRF guard |
| `@krewire/ai` | `ai/core` | Provider-agnostic LLM types and SSE stream parser |
| `@krewire/mcp` | `mcp/client` | Lightweight JSON-RPC 2.0 MCP client |
| `@krewire/tui-term` | `tui/term` | ANSI styling, `NO_COLOR` detection, sanitization, wrapping |
| `@krewire/tui` | `tui/core` | CLI/TUI `App` router and `PromptIO` components |
| `@krewire/ui-styles` | `ui/styles` | Design tokens, `cx`, `kuiClass`, `toCssVars` |
| `@krewire/ui` | `ui/core` | `el`, `render`, `escapeHtml`, and `button` primitives |
| `@krewire/ui-runtime` | `ui/runtime` | Browser/client runtime for `.kiw` UI components |

## Development

```bash
npm install
npm run build
npm test
```

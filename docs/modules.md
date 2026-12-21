# TypeScript Module Reference

All 8 workspace packages in `krewire/ts`:

## `@krewire/core` (`core/`)
- `.` — Re-exports all core helpers
- `./config` — `expandConfigSecrets` for `${env:NAME}` resolution
- `./env` — `getEnvInt`, `requireEnv`, `resolveSecretRefs`
- `./errors` — `KrewireError`, `createError`, `isErrorCode`
- `./log` — Leveled structured `Logger`

## `@krewire/security` (`security/`)
- `.` — Re-exports HTTP and validation guards
- `./http` — `safePath` (path traversal guard) and `safeUrl` (SSRF guard)
- `./validation` — `isEmail`, `minLength`, `required`, `validateObject`

## `@krewire/web` (`web/`)
- `.` — `HttpClient` with typed JSON requests and SSRF protection

## `@krewire/ai` (`ai/`)
- `.` — SSE event block parser for `ReadableStream`

## `@krewire/mcp` (`mcp/`)
- `.` — JSON-RPC 2.0 MCP client

## `@krewire/ui` (`ui/`)
- `.` — `el`, `render`, `button`, `card`, `statCard`, `badge`
- `./styles` — `cx`, `kuiClass`, `toCssVars`
- `./runtime` — Reactive signals, proxies, runtime banner, and spotlight/tilt effects

## `@krewire/tui` (`tui/`)
- `.` — Command router `App` with typo suggestions
- `./prompt` — `PromptIO` (intro, note, table, progress, prompts)
- `./term` — `bold`, `cyan`, `dim`, `sanitize`, `supportsColor`, `wrap`

## `@krewire/test` (`test/`)
- `.` — `describe`, `it`, `test`, `beforeEach`, `afterEach`, `Expectation`

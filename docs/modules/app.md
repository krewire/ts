# `@krewire/app`

Directory: `app/` · Subpath exports:

- `.` — `createApp`, `KrewireApp`, `Container`, `HttpKernel`, `FrameworkConfig`, `FrameworkModule`, `Provider`, and re-exported bridges (`TuiApp`, `el`, `render`, `describe`, `it`, `test`, `expect`, `type VNode`)

Composes `@krewire/core`, `@krewire/tui`, `@krewire/ui`, and `@krewire/test` into a zero-dependency application runtime with DI container, middleware-enabled HTTP kernel, health/readiness endpoints, config secret expansion, and module lifecycle hooks (`register`, `boot`, `shutdown`).

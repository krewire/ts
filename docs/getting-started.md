# Getting Started with `@krewire/*`

## Prerequisites

- Node.js `>= 22.0.0` (uses native TypeScript type-stripping for `node --test`).

## Registry Configuration

Add the unified Krewire package registry to `.npmrc`:

```ini
@krewire:registry=https://pkg.krewire.com/npm/
```

Install any package:

```bash
npm install @krewire/core @krewire/security @krewire/ui
```

## Local Development

```bash
npm install --no-audit --no-fund
npm run clean
npm run build
npm test
```

## Importing Subpaths

```ts
import { createError } from "@krewire/core/errors";
import { safeUrl, safePath } from "@krewire/security/http";
import { cx, toCssVars } from "@krewire/ui/styles";
import { App } from "@krewire/tui";
```

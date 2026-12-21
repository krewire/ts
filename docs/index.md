# Krewire TypeScript Libraries Documentation

Welcome to the documentation for **`@krewire/*`**, the zero-dependency ESM TypeScript library monorepo (Layer 5 of the 6-Layer Krewire Architecture).

## Guides

- [Getting Started](getting-started.md) — Registry setup, building, and running tests
- [Module Reference](modules/index.md) — All 8 packages and subpath exports

## Architecture

All packages live directly under `ts/<module>/` with a single `package.json` and `tsconfig.json` per module. Runtime dependencies are strictly limited to sibling `@krewire/*` packages and Node.js / Web standard APIs.

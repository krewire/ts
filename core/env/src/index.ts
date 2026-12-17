import { createError } from "@krewire/errors";

export type EnvSource = Record<string, string | undefined>;

const ENV_REF_PATTERN = /\$\{env:([A-Za-z_][A-Za-z0-9_]*)\}/g;

export function getEnv(
  key: string,
  fallback?: string,
  source: EnvSource = process.env,
): string | undefined {
  const val = source[key];
  return val !== undefined && val !== "" ? val : fallback;
}

export function requireEnv(key: string, source: EnvSource = process.env): string {
  const val = getEnv(key, undefined, source);
  if (val === undefined) {
    throw createError("INVALID_ARGUMENT", `missing required environment variable: ${key}`);
  }
  return val;
}

export function getEnvInt(
  key: string,
  fallback: number,
  source: EnvSource = process.env,
): number {
  const raw = getEnv(key, undefined, source);
  if (raw === undefined) return fallback;
  const parsed = Number.parseInt(raw, 10);
  if (Number.isNaN(parsed)) {
    throw createError("INVALID_ARGUMENT", `invalid integer for ${key}: ${raw}`);
  }
  return parsed;
}

/**
 * resolveSecretRefs expands ${env:NAME} placeholders using source without
 * leaking unresolved references silently.
 */
export function resolveSecretRefs(input: string, source: EnvSource = process.env): string {
  return input.replace(ENV_REF_PATTERN, (_match, name: string) => {
    const val = source[name];
    if (val === undefined || val === "") {
      throw createError("INVALID_ARGUMENT", `unresolved secret reference: ${name}`);
    }
    return val;
  });
}

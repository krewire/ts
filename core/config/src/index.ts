import { readFile } from "node:fs/promises";
import { resolveSecretRefs, type EnvSource } from "@krewire/env";
import { createError } from "@krewire/errors";

export function expandConfigSecrets<T>(value: T, source: EnvSource = process.env): T {
  if (typeof value === "string") {
    return resolveSecretRefs(value, source) as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => expandConfigSecrets(item, source)) as T;
  }
  if (value !== null && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = expandConfigSecrets(v, source);
    }
    return out as T;
  }
  return value;
}

export async function loadJsonConfig<T>(
  filePath: string,
  source: EnvSource = process.env,
): Promise<T> {
  let raw: string;
  try {
    raw = await readFile(filePath, "utf8");
  } catch (err) {
    throw createError("NOT_FOUND", `unable to read config file: ${filePath}`, err);
  }
  let parsed: T;
  try {
    parsed = JSON.parse(raw) as T;
  } catch (err) {
    throw createError("INVALID_ARGUMENT", `invalid JSON config: ${filePath}`, err);
  }
  return expandConfigSecrets(parsed, source);
}

export function loadConfig<T extends Record<string, string | number | boolean>>(
  defaults: T,
  overrides: Partial<T> = {},
  env: Record<string, string | undefined> = typeof process !== "undefined" ? process.env : {},
  prefix = "KRW_",
): T {
  const out: Record<string, string | number | boolean> = { ...defaults, ...overrides };
  for (const key of Object.keys(defaults)) {
    const raw = env[prefix + key.toUpperCase()];
    if (raw === undefined || raw === "") continue;
    const def = defaults[key];
    if (typeof def === "boolean") out[key] = raw === "1" || raw.toLowerCase() === "true";
    else if (typeof def === "number") {
      const n = Number(raw);
      if (Number.isFinite(n)) out[key] = n;
    } else {
      out[key] = raw;
    }
  }
  return out as T;
}

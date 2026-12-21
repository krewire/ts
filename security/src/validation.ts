import { createError } from "@krewire/core/errors";

export type FieldRule<T = unknown> = (value: T, field: string) => string | undefined;

export function required(): FieldRule {
  return (value, field) => {
    if (value === undefined || value === null || value === "") {
      return `${field} is required`;
    }
    return undefined;
  };
}

export function minLength(min: number): FieldRule<string> {
  return (value, field) => {
    if (typeof value !== "string" || value.length < min) {
      return `${field} must be at least ${min} characters`;
    }
    return undefined;
  };
}

export function isEmail(): FieldRule<string> {
  return (value, field) => {
    if (typeof value !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return `${field} must be a valid email address`;
    }
    return undefined;
  };
}

export function validateObject(
  input: Record<string, unknown>,
  schema: Record<string, Array<FieldRule<any>>>,
): void {
  const issues: Record<string, string> = {};
  for (const [field, rules] of Object.entries(schema)) {
    const val = input[field];
    for (const rule of rules) {
      const msg = rule(val, field);
      if (msg) {
        issues[field] = msg;
        break;
      }
    }
  }
  if (Object.keys(issues).length > 0) {
    throw createError("INVALID_ARGUMENT", "validation failed", undefined, { issues });
  }
}

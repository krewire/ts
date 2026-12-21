export type ErrorCode =
  | "INVALID_ARGUMENT"
  | "NOT_FOUND"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "CONFLICT"
  | "TIMEOUT"
  | "UNAVAILABLE"
  | "INTERNAL";

export interface ErrorOptions {
  code: ErrorCode;
  message: string;
  cause?: unknown;
  metadata?: Record<string, unknown>;
}

/**
 * KrewireError is a structured, serializable error type carrying a canonical
 * ErrorCode, optional cause, and structured metadata.
 */
export class KrewireError extends Error {
  readonly code: ErrorCode;
  readonly metadata?: Record<string, unknown>;

  constructor(opts: ErrorOptions) {
    super(opts.message, opts.cause !== undefined ? { cause: opts.cause } : undefined);
    this.name = "KrewireError";
    this.code = opts.code;
    if (opts.metadata !== undefined) {
      this.metadata = opts.metadata;
    }
  }

  toJSON(): Record<string, unknown> {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      ...(this.metadata ? { metadata: this.metadata } : {}),
    };
  }
}

export function createError(
  code: ErrorCode,
  message: string,
  cause?: unknown,
  metadata?: Record<string, unknown>,
): KrewireError {
  return new KrewireError({
    code,
    message,
    ...(cause !== undefined ? { cause } : {}),
    ...(metadata !== undefined ? { metadata } : {}),
  });
}

export function isErrorCode(err: unknown, code: ErrorCode): boolean {
  return err instanceof KrewireError && err.code === code;
}

export interface RetryOptions {
  attempts?: number;
  baseDelayMs?: number;
  sleep?: (ms: number) => Promise<void>;
}

export async function retry<T>(fn: () => Promise<T>, opts: RetryOptions = {}): Promise<T> {
  const attempts = Math.max(1, opts.attempts ?? 3);
  const baseDelayMs = Math.max(0, opts.baseDelayMs ?? 10);
  const sleep = opts.sleep ?? ((ms: number) => new Promise((r) => setTimeout(r, ms)));
  let lastErr: unknown;
  for (let i = 0; i < attempts; i++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      if (i + 1 < attempts && baseDelayMs > 0) await sleep(baseDelayMs * 2 ** i);
    }
  }
  throw lastErr;
}

export class FeatureFlags {
  private readonly flags = new Map<string, boolean>();
  set(name: string, enabled: boolean): void { this.flags.set(name, enabled); }
  isEnabled(name: string, fallback = false): boolean { return this.flags.get(name) ?? fallback; }
}

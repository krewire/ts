export interface CacheStore<V = unknown> {
  get(key: string): V | undefined;
  set(key: string, value: V, ttlMs?: number): void;
  delete(key: string): boolean;
  clear(): void;
}

export class MemoryCache<V = unknown> implements CacheStore<V> {
  private readonly entries = new Map<string, { value: V; expiresAt?: number }>();
  private readonly now: () => number;

  constructor(now: () => number = () => Date.now()) {
    this.now = now;
  }

  get(key: string): V | undefined {
    const entry = this.entries.get(key);
    if (!entry) return undefined;
    if (entry.expiresAt !== undefined && this.now() >= entry.expiresAt) {
      this.entries.delete(key);
      return undefined;
    }
    return entry.value;
  }

  set(key: string, value: V, ttlMs?: number): void {
    const entry: { value: V; expiresAt?: number } = { value };
    if (ttlMs !== undefined && ttlMs > 0) entry.expiresAt = this.now() + ttlMs;
    this.entries.set(key, entry);
  }

  delete(key: string): boolean {
    return this.entries.delete(key);
  }

  clear(): void {
    this.entries.clear();
  }
}

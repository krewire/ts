export interface HealthResult {
  status: "ok" | "degraded";
  checks: Record<string, { ok: boolean; detail?: string }>;
}

export class HealthRegistry {
  private readonly checks = new Map<string, () => boolean>();
  register(name: string, check: () => boolean): void { this.checks.set(name, check); }
  evaluate(): HealthResult {
    const out: Record<string, { ok: boolean }> = {};
    let allOk = true;
    for (const [name, fn] of this.checks) {
      const ok = Boolean(fn());
      out[name] = { ok };
      if (!ok) allOk = false;
    }
    return { status: allOk ? "ok" : "degraded", checks: out };
  }
}

export class MetricCounter {
  private readonly counts = new Map<string, number>();
  inc(name: string, by = 1): number {
    const next = (this.counts.get(name) ?? 0) + by;
    this.counts.set(name, next);
    return next;
  }
  get(name: string): number { return this.counts.get(name) ?? 0; }
}

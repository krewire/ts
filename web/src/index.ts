import { createError } from "@krewire/core/errors";
import { safeUrl } from "@krewire/security";

export interface HttpClientOptions {
  baseUrl?: string;
  timeoutMs?: number;
  retries?: number;
  allowPrivate?: boolean;
  headers?: Record<string, string>;
  fetchImpl?: typeof fetch;
}

export class HttpClient {
  private readonly baseUrl?: string;
  private readonly timeoutMs: number;
  private readonly retries: number;
  private readonly allowPrivate: boolean;
  private readonly headers: Record<string, string>;
  private readonly fetchImpl: typeof fetch;

  constructor(opts: HttpClientOptions = {}) {
    if (opts.baseUrl !== undefined) {
      this.baseUrl = opts.baseUrl.replace(/\/+$/, "");
    }
    this.timeoutMs = opts.timeoutMs ?? 10_000;
    this.retries = opts.retries ?? 0;
    this.allowPrivate = opts.allowPrivate ?? false;
    this.headers = opts.headers ?? {};
    this.fetchImpl = opts.fetchImpl ?? fetch;
  }

  async getJson<T>(pathOrUrl: string, init: RequestInit = {}): Promise<T> {
    const res = await this.request(pathOrUrl, { ...init, method: "GET" });
    return (await res.json()) as T;
  }

  async postJson<T>(pathOrUrl: string, body: unknown, init: RequestInit = {}): Promise<T> {
    const res = await this.request(pathOrUrl, {
      ...init,
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...((init.headers as Record<string, string> | undefined) ?? {}),
      },
      body: JSON.stringify(body),
    });
    return (await res.json()) as T;
  }

  async request(pathOrUrl: string, init: RequestInit = {}): Promise<Response> {
    const rawUrl = this.baseUrl && !/^https?:\/\//i.test(pathOrUrl)
      ? `${this.baseUrl}/${pathOrUrl.replace(/^\/+/, "")}`
      : pathOrUrl;
    const url = safeUrl(rawUrl, { allowPrivate: this.allowPrivate });

    let lastErr: unknown;
    for (let attempt = 0; attempt <= this.retries; attempt++) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), this.timeoutMs);
      try {
        const res = await this.fetchImpl(url, {
          ...init,
          headers: { ...this.headers, ...((init.headers as Record<string, string> | undefined) ?? {}) },
          signal: init.signal ?? controller.signal,
        });
        if (!res.ok) {
          throw createError("UNAVAILABLE", `HTTP ${res.status} ${res.statusText}`, undefined, {
            status: res.status,
            url: url.toString(),
          });
        }
        return res;
      } catch (err) {
        lastErr = err;
        if (attempt === this.retries) break;
      } finally {
        clearTimeout(timer);
      }
    }
    throw createError("UNAVAILABLE", `request failed for ${url.toString()}`, lastErr);
  }
}

import { createError } from "@krewire/core/errors";
import { HttpClient } from "@krewire/web";

export interface JsonRpcRequest {
  jsonrpc: "2.0";
  id: number | string;
  method: string;
  params?: Record<string, unknown>;
}

export interface JsonRpcResponse<T = unknown> {
  jsonrpc: "2.0";
  id: number | string | null;
  result?: T;
  error?: {
    code: number;
    message: string;
    data?: unknown;
  };
}

export interface McpTool {
  name: string;
  description?: string;
  inputSchema?: Record<string, unknown>;
}

export interface McpClientOptions {
  endpoint: string;
  allowPrivate?: boolean;
  fetchImpl?: typeof fetch;
}

/**
 * McpClient calls JSON-RPC 2.0 MCP endpoints over HTTP.
 */
export class McpClient {
  private readonly http: HttpClient;
  private nextId = 1;

  constructor(opts: McpClientOptions) {
    this.http = new HttpClient({
      ...(opts.allowPrivate !== undefined ? { allowPrivate: opts.allowPrivate } : {}),
      ...(opts.fetchImpl !== undefined ? { fetchImpl: opts.fetchImpl } : {}),
    });
    this.endpoint = opts.endpoint;
  }

  private readonly endpoint: string;

  async call<T>(method: string, params?: Record<string, unknown>): Promise<T> {
    const req: JsonRpcRequest = {
      jsonrpc: "2.0",
      id: this.nextId++,
      method,
      ...(params !== undefined ? { params } : {}),
    };
    const res = await this.http.postJson<JsonRpcResponse<T>>(this.endpoint, req);
    if (res.error) {
      throw createError("UNAVAILABLE", `MCP error ${res.error.code}: ${res.error.message}`, undefined, {
        code: res.error.code,
        data: res.error.data,
      });
    }
    return res.result as T;
  }

  async listTools(): Promise<McpTool[]> {
    const out = await this.call<{ tools: McpTool[] }>("tools/list");
    return out.tools;
  }

  async callTool<T = unknown>(name: string, args: Record<string, unknown> = {}): Promise<T> {
    return this.call<T>("tools/call", { name, arguments: args });
  }
}

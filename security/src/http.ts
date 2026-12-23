import path from "node:path";
import { createError } from "@krewire/core/errors";

/**
 * safePath resolves target relative to root and rejects directory traversal
 * attempts outside root.
 */
export function safePath(root: string, target: string): string {
  if (!root || target.includes("\0")) {
    throw createError("FORBIDDEN", "invalid path input");
  }
  const absRoot = path.resolve(root);
  const absTarget = path.resolve(absRoot, target);
  const rel = path.relative(absRoot, absTarget);
  if (rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel)) {
    throw createError("FORBIDDEN", `path escapes root: ${target}`);
  }
  return absTarget;
}

const PRIVATE_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "0.0.0.0", "169.254.169.254"]);

/**
 * isPrivateHost checks whether a URL hostname resolves to a private, loopback,
 * or link-local target. Hostnames are normalized to lowercase with surrounding
 * IPv6 brackets removed.
 */
export function isPrivateHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (PRIVATE_HOSTS.has(host) || host.endsWith(".local") || host.endsWith(".internal")) {
    return true;
  }
  if (/^10\./.test(host) || /^192\.168\./.test(host) || /^127\./.test(host)) {
    return true;
  }
  const m172 = /^172\.(\d+)\./.exec(host);
  if (m172) {
    const second = Number.parseInt(m172[1]!, 10);
    if (second >= 16 && second <= 31) return true;
  }
  return host.startsWith("fc") || host.startsWith("fd") || host.startsWith("fe80:");
}

export interface SafeUrlOptions {
  allowPrivate?: boolean;
  allowedSchemes?: string[];
}

/**
 * safeUrl validates an outbound URL against allowed schemes and SSRF private
 * network targets.
 */
export function safeUrl(raw: string, opts: SafeUrlOptions = {}): URL {
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch (err) {
    throw createError("INVALID_ARGUMENT", `invalid URL: ${raw}`, err);
  }
  const schemes = opts.allowedSchemes ?? ["https:", "http:"];
  if (!schemes.includes(parsed.protocol)) {
    throw createError("FORBIDDEN", `disallowed URL scheme: ${parsed.protocol}`);
  }
  if (!opts.allowPrivate && isPrivateHost(parsed.hostname)) {
    throw createError("FORBIDDEN", `SSRF blocked for private host: ${parsed.hostname}`);
  }
  return parsed;
}

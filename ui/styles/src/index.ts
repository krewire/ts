export interface DesignTokens {
  colors: Record<string, string>;
  spacing: Record<string, string>;
  radii: Record<string, string>;
  glows: Record<string, string>;
}

/**
 * Canonical Krewire design token references.
 *
 * Values are intentionally not declared here. Every entry resolves to a
 * custom property owned by the unified Krewire UI design system
 * (`pkg.krewire.com/go/ui/styles`), which keeps Go, TypeScript, and every
 * workload on a single source of truth.
 */
export const defaultTokens: DesignTokens = {
  colors: {
    bg: "var(--bg)",
    bg2: "var(--bg-2)",
    fg: "var(--fg)",
    primary: "var(--primary)",
    secondary: "var(--secondary)",
    accent: "var(--accent)",
    border: "var(--border)",
  },
  spacing: {
    xs: "var(--ui-space-1)",
    sm: "var(--ui-space-2)",
    md: "var(--ui-space-4)",
    lg: "var(--ui-space-6)",
  },
  radii: {
    sm: "var(--ui-radius-sm)",
    md: "var(--ui-radius)",
    lg: "var(--ui-radius-md)",
  },
  glows: {
    primary: "var(--kui-glow-primary)",
    secondary: "var(--kui-glow-secondary)",
    accent: "var(--kui-glow-accent)",
  },
};

export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter((c): c is string => typeof c === "string" && c.trim() !== "").join(" ");
}

export function kuiClass(name: string, prefix = "kui"): string {
  const clean = name.trim().replace(/[^a-zA-Z0-9_-]/g, "-");
  return `${prefix}-${clean}`;
}

export function toCssVars(tokens: DesignTokens = defaultTokens, prefix = "kui"): string {
  const lines: string[] = [":root {"];
  for (const [group, entries] of Object.entries(tokens) as Array<[string, Record<string, string>]>) {
    for (const [k, v] of Object.entries(entries)) {
      lines.push(`  --${prefix}-${group}-${k}: ${v};`);
    }
  }
  lines.push("}");
  return lines.join("\n");
}

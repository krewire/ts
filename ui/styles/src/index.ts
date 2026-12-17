export interface DesignTokens {
  colors: Record<string, string>;
  spacing: Record<string, string>;
  radii: Record<string, string>;
}

export const defaultTokens: DesignTokens = {
  colors: {
    bg: "#ffffff",
    fg: "#111827",
    primary: "#2563eb",
    border: "#e5e7eb",
  },
  spacing: {
    xs: "0.25rem",
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
  },
  radii: {
    sm: "0.25rem",
    md: "0.5rem",
    lg: "0.75rem",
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

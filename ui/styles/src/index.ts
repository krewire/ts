export interface DesignTokens {
  colors: Record<string, string>;
  spacing: Record<string, string>;
  radii: Record<string, string>;
  glows: Record<string, string>;
}

/** Canonical Krewire Brand Palette & Futuristic Design Tokens. */
export const defaultTokens: DesignTokens = {
  colors: {
    bg: "#FAF8F4",
    bg2: "#F2EDE4",
    fg: "#0B1F3B",
    primary: "#39D353",
    secondary: "#00D1C1",
    accent: "#FF3B2E",
    border: "rgba(11, 31, 59, 0.12)",
  },
  spacing: {
    xs: "0.25rem",
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
  },
  radii: {
    sm: "6px",
    md: "10px",
    lg: "14px",
  },
  glows: {
    primary: "0 0 24px rgba(57, 211, 83, 0.28)",
    secondary: "0 0 24px rgba(0, 209, 193, 0.24)",
    accent: "0 0 20px rgba(255, 59, 46, 0.22)",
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

// ANSI escape sequence sanitization & terminal styling primitives.

// eslint-disable-next-line no-control-regex
const ANSI_CSI_OSC_C1 = /\x1b\[[0-9;?]*[ -/]*[@-~]|\x1b\][^\x07\x1b]*(?:\x07|\x1b\\)|[\x00-\x08\x0b\x0c\x0e-\x1f\x7f-\x9f]/g;

export function sanitize(input: string): string {
  return input.replace(ANSI_CSI_OSC_C1, "");
}

export function supportsColor(env: Record<string, string | undefined> = process.env): boolean {
  if (env.NO_COLOR !== undefined && env.NO_COLOR !== "") return false;
  if (env.TERM === "dumb") return false;
  return true;
}

export function style(text: string, code: string, color = supportsColor()): string {
  if (!color) return text;
  return `\x1b[${code}m${text}\x1b[0m`;
}

export const bold = (s: string, color = supportsColor()): string => style(s, "1", color);
export const dim = (s: string, color = supportsColor()): string => style(s, "2", color);
export const green = (s: string, color = supportsColor()): string => style(s, "32", color);
export const yellow = (s: string, color = supportsColor()): string => style(s, "33", color);
export const red = (s: string, color = supportsColor()): string => style(s, "31", color);
export const cyan = (s: string, color = supportsColor()): string => style(s, "36", color);
export const white = (s: string, color = supportsColor()): string => style(s, "37", color);
export const gray = (s: string, color = supportsColor()): string => style(s, "90", color);
export const brightGreen = (s: string, color = supportsColor()): string => style(s, "92", color);
export const brightCyan = (s: string, color = supportsColor()): string => style(s, "96", color);

export function rgb(text: string, r: number, g: number, b: number, color = supportsColor()): string {
  return style(text, `38;2;${r};${g};${b}`, color);
}

/** Canonical Krewire brand RGB values for true-color terminals. */
export const BRAND_GREEN: readonly [number, number, number] = [57, 211, 83];
export const BRAND_CYAN: readonly [number, number, number] = [0, 209, 193];
export const BRAND_ACCENT: readonly [number, number, number] = [255, 59, 46];

export function wrap(text: string, width: number): string[] {
  if (width <= 0) return [text];
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return [""];
  const lines: string[] = [];
  let current = "";
  for (const w of words) {
    if (!current) {
      current = w;
    } else if (current.length + 1 + w.length <= width) {
      current += ` ${w}`;
    } else {
      lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  return lines;
}

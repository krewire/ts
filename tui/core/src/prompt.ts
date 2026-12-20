import {
  bold,
  brightCyan,
  brightGreen,
  cyan,
  dim,
  gray,
  green,
  red,
  sanitize,
  white,
  yellow,
} from "@krewire/tui-term";

export interface PromptOption {
  value: string;
  label: string;
}

export interface TextPromptOptions {
  label: string;
  placeholder?: string;
  defaultValue?: string;
  required?: boolean;
  validate?: (value: string) => string | undefined;
}

export interface PromptIOOptions {
  readLine?: () => Promise<string | null>;
  write?: (line: string) => void;
  color?: boolean;
}

/**
 * PromptIO provides Laravel-Prompts-style interactive and non-interactive
 * terminal UI components (intro, outro, note, text, confirm, select,
 * multiselect, table, progress).
 */
export class PromptIO {
  private readonly write: (line: string) => void;
  private readonly color: boolean;
  private readonly readLineImpl?: () => Promise<string | null>;

  constructor(opts: PromptIOOptions = {}) {
    this.write = opts.write ?? ((line) => console.log(line));
    this.color = opts.color ?? false;
    if (opts.readLine !== undefined) {
      this.readLineImpl = opts.readLine;
    }
  }

  intro(title: string): void {
    const clean = sanitize(title);
    const bar = "─".repeat(clean.length + 4);
    this.write(`\n ${dim(cyan("╭" + bar + "╮", this.color), this.color)}`);
    this.write(
      ` ${dim(cyan("│", this.color), this.color)} ${brightGreen(bold("◈", this.color), this.color)} ${brightCyan(bold(clean, this.color), this.color)} ${dim(cyan("│", this.color), this.color)}`,
    );
    this.write(` ${dim(cyan("╰" + bar + "╯", this.color), this.color)}`);
  }

  outro(message: string): void {
    this.write(`\n ${brightGreen(bold("✦", this.color), this.color)} ${brightGreen(bold(sanitize(message), this.color), this.color)}\n`);
  }

  note(message: string, title?: string): void {
    if (title) {
      this.write(` ${dim(cyan("╭─", this.color), this.color)} ${brightCyan(bold(sanitize(title), this.color), this.color)}`);
    }
    for (const line of message.split("\n")) {
      this.write(` ${dim(cyan("│", this.color), this.color)} ${sanitize(line)}`);
    }
    this.write(` ${dim(cyan("╰─", this.color), this.color)}`);
  }

  divider(label = ""): void {
    const clean = sanitize(label);
    if (!clean) {
      this.write(` ${dim(cyan("─".repeat(40), this.color), this.color)}`);
      return;
    }
    this.write(
      ` ${dim(cyan("──", this.color), this.color)} ${brightGreen(bold(clean, this.color), this.color)} ${dim(cyan("─".repeat(24), this.color), this.color)}`,
    );
  }

  statusBadge(label: string, status: string): void {
    this.write(
      ` ${brightGreen(bold("▸", this.color), this.color)} ${white(bold(sanitize(label), this.color), this.color)} ${brightCyan(bold(`[${sanitize(status)}]`, this.color), this.color)}`,
    );
  }

  info(message: string): void {
    this.write(` ${brightCyan(bold("◈", this.color), this.color)} ${sanitize(message)}`);
  }

  warning(message: string): void {
    this.write(` ${yellow(bold("▲", this.color), this.color)} ${sanitize(message)}`);
  }

  error(message: string): void {
    this.write(` ${red(bold("✖", this.color), this.color)} ${sanitize(message)}`);
  }

  async text(opts: TextPromptOptions): Promise<string> {
    while (true) {
      const hint = opts.defaultValue ? `default: ${opts.defaultValue}` : opts.placeholder;
      const hintPart = hint ? ` (${gray(sanitize(hint), this.color)})` : "";
      this.write(` ${brightCyan(bold("▸", this.color), this.color)} ${white(bold(sanitize(opts.label), this.color), this.color)}${hintPart}:`);

      const line = await this.nextLine();
      const val = (line ?? "").trim() || opts.defaultValue || "";
      if (opts.required && !val) {
        this.error("This field is required.");
        if (line === null) throw new Error("unexpected EOF");
        continue;
      }
      if (opts.validate) {
        const err = opts.validate(val);
        if (err) {
          this.error(err);
          if (line === null) throw new Error(err);
          continue;
        }
      }
      return val;
    }
  }

  async confirm(label: string, defaultValue = false): Promise<boolean> {
    const hint = defaultValue ? "Y/n" : "y/N";
    while (true) {
      this.write(` ${brightCyan(bold("▸", this.color), this.color)} ${white(bold(sanitize(label), this.color), this.color)} (${gray(hint, this.color)}):`);
      const line = await this.nextLine();
      const raw = (line ?? "").trim().toLowerCase();
      if (raw === "") return defaultValue;
      if (raw === "y" || raw === "yes") return true;
      if (raw === "n" || raw === "no") return false;
      this.error("Please enter yes or no.");
      if (line === null) throw new Error("unexpected EOF");
    }
  }

  async select(label: string, options: PromptOption[], defaultValue?: string): Promise<string> {
    if (options.length === 0) throw new Error("select requires at least one option");
    this.write(` ${brightCyan(bold("◈", this.color), this.color)} ${white(bold(sanitize(label), this.color), this.color)}`);
    options.forEach((opt, i) => {
      const mark = opt.value === defaultValue
        ? brightGreen(bold("●", this.color), this.color)
        : dim(gray("○", this.color), this.color);
      this.write(`  ${mark} ${brightCyan(`${i + 1})`, this.color)} ${sanitize(opt.label)}`);
    });

    while (true) {
      const line = await this.nextLine();
      const raw = (line ?? "").trim();
      if (!raw && defaultValue !== undefined) return defaultValue;
      const idx = Number.parseInt(raw, 10);
      if (!Number.isNaN(idx) && idx >= 1 && idx <= options.length) {
        return options[idx - 1]!.value;
      }
      const matched = options.find(
        (o) => o.value.toLowerCase() === raw.toLowerCase() || o.label.toLowerCase() === raw.toLowerCase(),
      );
      if (matched) return matched.value;
      this.error("Invalid selection.");
      if (line === null) throw new Error("unexpected EOF");
    }
  }

  async multiselect(
    label: string,
    options: PromptOption[],
    defaults: string[] = [],
  ): Promise<string[]> {
    if (options.length === 0) throw new Error("multiselect requires at least one option");
    const defSet = new Set(defaults);
    this.write(` ${brightCyan(bold("◈", this.color), this.color)} ${white(bold(sanitize(label), this.color), this.color)}`);
    options.forEach((opt, i) => {
      const box = defSet.has(opt.value)
        ? brightGreen(bold("[■]", this.color), this.color)
        : dim(gray("[ ]", this.color), this.color);
      this.write(`  ${box} ${brightCyan(`${i + 1})`, this.color)} ${sanitize(opt.label)}`);
    });

    while (true) {
      const line = await this.nextLine();
      const raw = (line ?? "").trim();
      if (!raw) return [...defaults];

      const out: string[] = [];
      const seen = new Set<string>();
      let valid = true;
      for (const part of raw.split(",")) {
        const tok = part.trim();
        if (!tok) continue;
        let val: string | undefined;
        const idx = Number.parseInt(tok, 10);
        if (!Number.isNaN(idx) && idx >= 1 && idx <= options.length) {
          val = options[idx - 1]!.value;
        } else {
          val = options.find(
            (o) => o.value.toLowerCase() === tok.toLowerCase() || o.label.toLowerCase() === tok.toLowerCase(),
          )?.value;
        }
        if (!val) {
          valid = false;
          break;
        }
        if (!seen.has(val)) {
          seen.add(val);
          out.push(val);
        }
      }
      if (valid) return out;
      this.error("Invalid selection.");
      if (line === null) throw new Error("unexpected EOF");
    }
  }

  table(headers: string[], rows: string[][]): void {
    const cols = Math.max(headers.length, ...rows.map((r) => r.length), 0);
    if (cols === 0) return;

    const widths = new Array<number>(cols).fill(0);
    headers.forEach((h, i) => {
      widths[i] = Math.max(widths[i]!, sanitize(h).length);
    });
    for (const r of rows) {
      r.forEach((c, i) => {
        widths[i] = Math.max(widths[i]!, sanitize(c).length);
      });
    }

    const formatRow = (cells: string[], isHeader: boolean): string => {
      const parts: string[] = [];
      for (let i = 0; i < cols; i++) {
        const cell = sanitize(cells[i] ?? "").padEnd(widths[i]!);
        parts.push(isHeader ? brightCyan(bold(cell, this.color), this.color) : cell);
      }
      const sep = dim(cyan("│", this.color), this.color);
      return ` ${sep} ${parts.join(` ${sep} `)} ${sep}`;
    };

    const border = (left: string, mid: string, right: string): void => {
      this.write(dim(cyan(` ${left}${widths.map((w) => "─".repeat(w + 2)).join(mid)}${right}`, this.color), this.color));
    };

    border("╭", "┬", "╮");
    if (headers.length > 0) {
      this.write(formatRow(headers, true));
      border("├", "┼", "┤");
    }
    for (const r of rows) {
      this.write(formatRow(r, false));
    }
    border("╰", "┴", "╯");
  }

  progress(label: string, current: number, total: number, width = 24): void {
    const safeTotal = total <= 0 ? 1 : total;
    const clamped = Math.max(0, Math.min(current, safeTotal));
    const filled = Math.floor((clamped * width) / safeTotal);
    const pct = Math.floor((clamped * 100) / safeTotal);
    const bar = brightGreen(bold("━".repeat(filled), this.color), this.color)
      + dim(gray("─".repeat(width - filled), this.color), this.color);
    this.write(
      ` ${brightCyan(bold("◈", this.color), this.color)} ${sanitize(label)} [${bar}] ${brightCyan(bold(`${String(pct).padStart(3)}%`, this.color), this.color)}`,
    );
  }

  async password(opts: TextPromptOptions): Promise<string> {
    return await this.text(opts);
  }

  async spinner<T>(label: string, fn: () => Promise<T> | T): Promise<T> {
    const clean = sanitize(label);
    this.write(` ${brightCyan(bold("◌", this.color), this.color)} ${clean}...`);
    try {
      const res = await fn();
      this.write(` ${brightGreen(bold("✔", this.color), this.color)} ${clean}`);
      return res;
    } catch (err) {
      this.error(`${clean}: ${err instanceof Error ? err.message : String(err)}`);
      throw err;
    }
  }

  private async nextLine(): Promise<string | null> {
    if (this.readLineImpl) return await this.readLineImpl();
    const chunks: Buffer[] = [];
    for await (const chunk of process.stdin) {
      const buf = Buffer.from(chunk as Uint8Array);
      const nl = buf.indexOf(0x0a);
      if (nl !== -1) {
        chunks.push(buf.subarray(0, nl));
        return Buffer.concat(chunks).toString("utf8");
      }
      chunks.push(buf);
    }
    return chunks.length > 0 ? Buffer.concat(chunks).toString("utf8") : null;
  }
}

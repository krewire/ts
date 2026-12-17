import { bold, cyan, green, red, sanitize, yellow } from "@krewire/tui-term";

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
    this.write(`\n ${cyan(bold(` ${sanitize(title)} `, this.color), this.color)}`);
  }

  outro(message: string): void {
    this.write(`\n ${green(bold(sanitize(message), this.color), this.color)}\n`);
  }

  note(message: string, title?: string): void {
    if (title) {
      this.write(` ${cyan(bold(sanitize(title), this.color), this.color)}`);
    }
    for (const line of message.split("\n")) {
      this.write(` │ ${sanitize(line)}`);
    }
  }

  info(message: string): void {
    this.write(` ${cyan("ℹ", this.color)} ${sanitize(message)}`);
  }

  warning(message: string): void {
    this.write(` ${yellow("⚠", this.color)} ${sanitize(message)}`);
  }

  error(message: string): void {
    this.write(` ${red("✖", this.color)} ${sanitize(message)}`);
  }

  async text(opts: TextPromptOptions): Promise<string> {
    while (true) {
      const hint = opts.defaultValue ? `default: ${opts.defaultValue}` : opts.placeholder;
      const label = hint ? `${sanitize(opts.label)} (${sanitize(hint)})` : sanitize(opts.label);
      this.write(` ${cyan("?", this.color)} ${label}:`);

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
      this.write(` ${cyan("?", this.color)} ${sanitize(label)} (${hint}):`);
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
    this.write(` ${cyan("?", this.color)} ${sanitize(label)}`);
    options.forEach((opt, i) => {
      const mark = opt.value === defaultValue ? "*" : " ";
      this.write(`  ${mark} ${i + 1}) ${sanitize(opt.label)}`);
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
    this.write(` ${cyan("?", this.color)} ${sanitize(label)}`);
    options.forEach((opt, i) => {
      const box = defSet.has(opt.value) ? "[x]" : "[ ]";
      this.write(`  ${box} ${i + 1}) ${sanitize(opt.label)}`);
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
        parts.push(isHeader ? cyan(bold(cell, this.color), this.color) : cell);
      }
      return ` │ ${parts.join(" │ ")} │`;
    };

    if (headers.length > 0) {
      this.write(formatRow(headers, true));
      this.write(` ├${widths.map((w) => "─".repeat(w + 2)).join("┼")}┤`);
    }
    for (const r of rows) {
      this.write(formatRow(r, false));
    }
  }

  progress(label: string, current: number, total: number, width = 24): void {
    const safeTotal = total <= 0 ? 1 : total;
    const clamped = Math.max(0, Math.min(current, safeTotal));
    const filled = Math.floor((clamped * width) / safeTotal);
    const pct = Math.floor((clamped * 100) / safeTotal);
    const bar = "█".repeat(filled) + "░".repeat(width - filled);
    this.write(` ${sanitize(label)} [${green(bar, this.color)}] ${String(pct).padStart(3)}%`);
  }

  async password(opts: TextPromptOptions): Promise<string> {
    return await this.text(opts);
  }

  async spinner<T>(label: string, fn: () => Promise<T> | T): Promise<T> {
    const clean = sanitize(label);
    this.write(` ${cyan("◌", this.color)} ${clean}...`);
    try {
      const res = await fn();
      this.write(` ${green(bold("✔", this.color), this.color)} ${clean}`);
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

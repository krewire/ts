import { createError } from "@krewire/errors";
import { bold, cyan, dim } from "@krewire/tui-term";

export * from "./prompt.ts";

export interface CommandContext {
  args: string[];
  flags: Record<string, string | boolean>;
  write: (line: string) => void;
}

export interface Command {
  name: string;
  summary: string;
  run: (ctx: CommandContext) => Promise<number> | number;
}

export interface AppOptions {
  name: string;
  summary: string;
  version?: string;
  write?: (line: string) => void;
}

/**
 * App provides a lightweight, zero-dependency CLI/TUI command dispatcher.
 */
export class App {
  private readonly name: string;
  private readonly summary: string;
  private readonly version: string;
  private readonly write: (line: string) => void;
  private readonly commands = new Map<string, Command>();

  constructor(opts: AppOptions) {
    this.name = opts.name;
    this.summary = opts.summary;
    this.version = opts.version ?? "0.1.0";
    this.write = opts.write ?? ((line) => console.log(line));
  }

  register(cmd: Command): this {
    this.commands.set(cmd.name, cmd);
    return this;
  }

  async run(argv: string[]): Promise<number> {
    if (argv.length === 0 || argv[0] === "--help" || argv[0] === "-h") {
      this.printHelp();
      return 0;
    }
    if (argv[0] === "--version" || argv[0] === "-v") {
      this.write(`${this.name} ${this.version}`);
      return 0;
    }

    const [cmdName, ...rest] = argv;
    const cmd = this.commands.get(cmdName!);
    if (!cmd) {
      const suggestion = closestMatch(cmdName!, [...this.commands.keys()]);
      const hint = suggestion ? ` (did you mean "${suggestion}"?)` : "";
      throw createError("NOT_FOUND", `unknown command: ${cmdName}${hint}`);
    }

    const { args, flags } = parseFlags(rest);
    return await cmd.run({ args, flags, write: this.write });
  }

  printHelp(): void {
    const title = `${this.name} — ${this.summary}`;
    const bar = "─".repeat(title.length + 4);
    this.write(` ╭${bar}╮`);
    this.write(` │ ${cyan("◈")} ${bold(title)} │`);
    this.write(` ╰${bar}╯`);
    this.write("");
    this.write(` ${dim("COMMANDS")}`);
    for (const cmd of this.commands.values()) {
      this.write(`   ${cyan("▸")} ${bold(cmd.name.padEnd(14))} ${cmd.summary}`);
    }
  }
}

function parseFlags(tokens: string[]): { args: string[]; flags: Record<string, string | boolean> } {
  const args: string[] = [];
  const flags: Record<string, string | boolean> = {};
  for (const tok of tokens) {
    if (tok.startsWith("--")) {
      const eq = tok.indexOf("=");
      if (eq !== -1) {
        flags[tok.slice(2, eq)] = tok.slice(eq + 1);
      } else {
        flags[tok.slice(2)] = true;
      }
    } else {
      args.push(tok);
    }
  }
  return { args, flags };
}

function closestMatch(input: string, candidates: string[]): string | undefined {
  let best: string | undefined;
  let bestDist = 3;
  for (const c of candidates) {
    const d = levenshtein(input, c);
    if (d < bestDist) {
      bestDist = d;
      best = c;
    }
  }
  return best;
}

function levenshtein(a: string, b: string): number {
  const dp = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) dp[i]![0] = i;
  for (let j = 0; j <= b.length; j++) dp[0]![j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i]![j] = Math.min(dp[i - 1]![j]! + 1, dp[i]![j - 1]! + 1, dp[i - 1]![j - 1]! + cost);
    }
  }
  return dp[a.length]![b.length]!;
}

export type LogLevel = "debug" | "info" | "warn" | "error";

const LEVEL_RANK: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
};

export interface LoggerOptions {
  level?: LogLevel;
  service?: string;
  sink?: (line: string) => void;
  baseFields?: Record<string, unknown>;
}

/**
 * Logger writes structured single-line JSON log records.
 */
export class Logger {
  private readonly minRank: number;
  private readonly service?: string;
  private readonly sink: (line: string) => void;
  private readonly baseFields: Record<string, unknown>;

  constructor(opts: LoggerOptions = {}) {
    this.minRank = LEVEL_RANK[opts.level ?? "info"];
    if (opts.service !== undefined) {
      this.service = opts.service;
    }
    this.sink = opts.sink ?? ((line) => console.log(line));
    this.baseFields = opts.baseFields ?? {};
  }

  child(fields: Record<string, unknown>): Logger {
    const level = (Object.entries(LEVEL_RANK).find(([, r]) => r === this.minRank)?.[0] ?? "info") as LogLevel;
    return new Logger({
      level,
      ...(this.service !== undefined ? { service: this.service } : {}),
      sink: this.sink,
      baseFields: { ...this.baseFields, ...fields },
    });
  }

  debug(msg: string, fields?: Record<string, unknown>): void {
    this.emit("debug", msg, fields);
  }

  info(msg: string, fields?: Record<string, unknown>): void {
    this.emit("info", msg, fields);
  }

  warn(msg: string, fields?: Record<string, unknown>): void {
    this.emit("warn", msg, fields);
  }

  error(msg: string, fields?: Record<string, unknown>): void {
    this.emit("error", msg, fields);
  }

  private emit(level: LogLevel, msg: string, fields?: Record<string, unknown>): void {
    if (LEVEL_RANK[level] < this.minRank) return;
    const record: Record<string, unknown> = {
      ts: new Date().toISOString(),
      level,
      msg,
      ...(this.service !== undefined ? { service: this.service } : {}),
      ...this.baseFields,
      ...fields,
    };
    this.sink(JSON.stringify(record));
  }
}

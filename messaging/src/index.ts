export type EventHandler<T = unknown> = (payload: T) => void;

export class EventBus {
  private readonly handlers = new Map<string, EventHandler[]>();
  subscribe<T>(topic: string, handler: EventHandler<T>): () => void {
    const list = this.handlers.get(topic) ?? [];
    list.push(handler as EventHandler);
    this.handlers.set(topic, list);
    return () => {
      const next = (this.handlers.get(topic) ?? []).filter((h) => h !== handler);
      this.handlers.set(topic, next);
    };
  }
  publish<T>(topic: string, payload: T): void {
    for (const h of this.handlers.get(topic) ?? []) h(payload);
  }
}

export interface NotificationEnvelope {
  channel: "mail" | "database" | "webhook";
  recipient: string;
  subject: string;
  body: string;
}

export interface Repository<T extends { id: string }> {
  get(id: string): T | undefined;
  put(item: T): void;
  delete(id: string): boolean;
  list(): T[];
}

export class MemoryRepository<T extends { id: string }> implements Repository<T> {
  private readonly items = new Map<string, T>();
  get(id: string): T | undefined { return this.items.get(id); }
  put(item: T): void { this.items.set(item.id, item); }
  delete(id: string): boolean { return this.items.delete(id); }
  list(): T[] { return Array.from(this.items.values()); }
}

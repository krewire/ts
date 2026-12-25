export type PlanAction = "create" | "update" | "delete" | "noop";

export interface ResourceChange {
  id: string;
  action: PlanAction;
}

export function diffState(desired: readonly string[], current: readonly string[]): ResourceChange[] {
  const curSet = new Set(current);
  const desSet = new Set(desired);
  const changes: ResourceChange[] = [];
  for (const id of desired) changes.push({ id, action: curSet.has(id) ? "noop" : "create" });
  for (const id of current) if (!desSet.has(id)) changes.push({ id, action: "delete" });
  return changes;
}

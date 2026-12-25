export interface GraphNode {
  id: string;
  deps: readonly string[];
}

export function topoSort(nodes: readonly GraphNode[]): string[] {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const state = new Map<string, 1 | 2>();
  const order: string[] = [];
  const visit = (id: string): void => {
    const s = state.get(id);
    if (s === 2) return;
    if (s === 1) throw new Error(`cycle detected at node "${id}"`);
    state.set(id, 1);
    const node = byId.get(id);
    if (node) for (const dep of node.deps) visit(dep);
    state.set(id, 2);
    order.push(id);
  };
  for (const n of nodes) visit(n.id);
  return order;
}

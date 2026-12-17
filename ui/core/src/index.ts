import { createError } from "@krewire/errors";
import { cx, kuiClass } from "@krewire/ui-styles";

export type AttrValue = string | number | boolean | undefined | null;
export type Child = string | VNode | Array<string | VNode>;

export interface VNode {
  tag: string;
  attrs: Record<string, AttrValue>;
  children: Array<string | VNode>;
}

const VOID_TAGS = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);

export function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function el(
  tag: string,
  attrs: Record<string, AttrValue> = {},
  ...children: Child[]
): VNode {
  if (!/^[a-zA-Z][a-zA-Z0-9-]*$/.test(tag)) {
    throw createError("INVALID_ARGUMENT", `invalid HTML tag: ${tag}`);
  }
  const flat: Array<string | VNode> = [];
  for (const c of children) {
    if (Array.isArray(c)) {
      flat.push(...c);
    } else {
      flat.push(c);
    }
  }
  return { tag, attrs, children: flat };
}

export function render(node: VNode | string): string {
  if (typeof node === "string") return escapeHtml(node);
  const attrParts: string[] = [];
  for (const [k, v] of Object.entries(node.attrs)) {
    if (v === undefined || v === null || v === false) continue;
    if (v === true) {
      attrParts.push(k);
    } else {
      attrParts.push(`${k}="${escapeHtml(String(v))}"`);
    }
  }
  const open = attrParts.length > 0 ? `<${node.tag} ${attrParts.join(" ")}>` : `<${node.tag}>`;
  if (VOID_TAGS.has(node.tag.toLowerCase())) return open;
  const body = node.children.map((c) => render(c)).join("");
  return `${open}${body}</${node.tag}>`;
}

export function button(label: string, variant: "primary" | "ghost" = "primary"): VNode {
  return el(
    "button",
    { class: cx(kuiClass("btn"), kuiClass(`btn-${variant}`)), type: "button" },
    label,
  );
}

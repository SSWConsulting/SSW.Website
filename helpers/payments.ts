import type { TinaMarkdownContent } from "tinacms/dist/rich-text";

type Node = {
  type?: string;
  text?: string;
  url?: string;
  children?: Node[];
};

export type PaymentFooterSections = {
  card: TinaMarkdownContent | null;
  bankTransfer: TinaMarkdownContent | null;
  safety: TinaMarkdownContent | null;
};

// Everything a paragraph says, link targets included, lower-cased.
const textOf = (node: Node): string =>
  [node.text, node.url, ...(node.children ?? []).map(textOf)]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

const sectionOf = (node: Node): keyof PaymentFooterSections => {
  const text = textOf(node);
  if (/phishing|fraud|scam/.test(text)) return "safety";
  if (/deposit|remittance|bank transfer|\beft\b/.test(text))
    return "bankTransfer";
  return "card";
};

const root = (children: Node[]) =>
  children.length
    ? ({ type: "root", children } as unknown as TinaMarkdownContent)
    : null;

// The payment block's footer is one rich-text field. The contact page shows it
// as three cards, so each top-level paragraph goes to the card it talks about:
// fraud warnings to "safety", direct deposits to "bankTransfer", and the rest
// (card payments, surcharges, anything new) to "card", so nothing is dropped.
export const splitPaymentFooter = (footer: unknown): PaymentFooterSections => {
  const children: Node[] = (footer as Node)?.children ?? [];
  const groups: Record<keyof PaymentFooterSections, Node[]> = {
    card: [],
    bankTransfer: [],
    safety: [],
  };
  for (const child of children) {
    if (!textOf(child).trim()) continue;
    groups[sectionOf(child)].push(child);
  }
  return {
    card: root(groups.card),
    bankTransfer: root(groups.bankTransfer),
    safety: root(groups.safety),
  };
};

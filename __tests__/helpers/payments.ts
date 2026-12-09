import { describe, expect, it } from "@jest/globals";
import { splitPaymentFooter } from "@/helpers/payments";

const text = (t: string) => ({ type: "text", text: t });
const link = (url: string, t: string) => ({
  type: "a",
  url,
  children: [text(t)],
});
const p = (...children: object[]) => ({ type: "p", children });

// Mirrors the footer in content/company/contact-us.mdx.
const phishing = p(
  text("To avoid cyber fraud, see "),
  link(
    "https://www.ssw.com.au/rules/phishing-for-payments",
    "Do you know how to prevent phishing for payments?"
  )
);
const deposit = p(
  text(
    "If you have made a direct deposit, please send the remittance advice via "
  ),
  link("mailto:sswaccounts@ssw.com.au", "email"),
  text(".")
);
const cards = p(
  text(
    "SSW also accepts payments by Visa, MasterCard, American Express and Diners Club. There is an "
  ),
  link(
    "/terms-and-conditions",
    "additional charge for payments made by credit card"
  ),
  text(".")
);
const footer = { type: "root", children: [phishing, deposit, cards] };

const childrenOf = (content) => content?.children;

describe("splitPaymentFooter", () => {
  it("puts each paragraph in the card it talks about", () => {
    const sections = splitPaymentFooter(footer);
    expect(childrenOf(sections.safety)).toEqual([phishing]);
    expect(childrenOf(sections.bankTransfer)).toEqual([deposit]);
    expect(childrenOf(sections.card)).toEqual([cards]);
  });

  it("keeps paragraphs it doesn't recognise, under card payments", () => {
    const other = p(text("Cheques are no longer accepted."));
    const sections = splitPaymentFooter({
      type: "root",
      children: [cards, other],
    });
    expect(childrenOf(sections.card)).toEqual([cards, other]);
  });

  it("skips empty paragraphs and leaves empty sections as null", () => {
    const sections = splitPaymentFooter({
      type: "root",
      children: [p(text("  ")), deposit],
    });
    expect(sections.card).toBeNull();
    expect(sections.safety).toBeNull();
    expect(childrenOf(sections.bankTransfer)).toEqual([deposit]);
  });

  it("copes with a missing footer", () => {
    expect(splitPaymentFooter(undefined)).toEqual({
      card: null,
      bankTransfer: null,
      safety: null,
    });
  });
});

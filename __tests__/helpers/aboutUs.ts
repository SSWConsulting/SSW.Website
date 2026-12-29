import { describe, expect, it } from "@jest/globals";
import { splitAboutUsPage } from "@/helpers/aboutUs";

const text = (value: string) => ({ type: "text", text: value });
const heading = (type: string, value: string) => ({
  type,
  children: [text(value)],
});
const video = (url: string) => ({
  type: "mdxJsxFlowElement",
  name: "VideoEmbed",
  props: { url, caption: "The people behind SSW", duration: "3 min" },
  children: [text("")],
});
const paragraph = (value: string) => ({ type: "p", children: [text(value)] });
const page = (...children: object[]) => ({ type: "root", children }) as never;

describe("splitAboutUsPage", () => {
  it("lifts the h1, lead question and its video into the hero", () => {
    const result = splitAboutUsPage(
      page(
        heading("h1", "Australia's Leading Software Consultants"),
        heading("h2", "Why should you choose SSW?"),
        video("https://www.youtube.com/watch?v=Jveq6VFjWTA"),
        heading("h2", "Enterprise Software Development"),
        paragraph("Body copy")
      )
    );

    expect(result.heading).toBe("Australia's Leading Software Consultants");
    expect(result.lead).toBe("Why should you choose SSW?");
    expect(result.video).toEqual({
      url: "https://www.youtube.com/watch?v=Jveq6VFjWTA",
      caption: "The people behind SSW",
      duration: "3 min",
    });
    expect((result.body as unknown as { children: object[] }).children).toEqual(
      [heading("h2", "Enterprise Software Development"), paragraph("Body copy")]
    );
  });

  it("keeps a leading h2 in the article when no video follows it", () => {
    const result = splitAboutUsPage(
      page(
        heading("h1", "About"),
        heading("h2", "Our mission statement"),
        paragraph("Body copy")
      )
    );

    expect(result.lead).toBeNull();
    expect(result.video).toBeNull();
    expect(
      (result.body as unknown as { children: object[] }).children
    ).toHaveLength(2);
  });

  it("copes with empty content", () => {
    expect(splitAboutUsPage(null)).toEqual({
      heading: null,
      lead: null,
      video: null,
      body: { type: "root", children: [] },
    });
  });
});

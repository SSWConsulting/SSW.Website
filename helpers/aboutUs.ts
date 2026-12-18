import type { TinaMarkdownContent } from "tinacms/dist/rich-text";
import { storyText } from "./clients";

export type AboutUsVideo = {
  url: string;
  caption?: string;
  duration?: string;
};

type MarkdownNode = {
  type?: string;
  name?: string;
  props?: Partial<AboutUsVideo>;
  children?: MarkdownNode[];
};

export type AboutUsPage = {
  heading: string | null;
  lead: string | null;
  video: AboutUsVideo | null;
  body: TinaMarkdownContent;
};

const root = (children: MarkdownNode[]) =>
  ({ type: "root", children }) as TinaMarkdownContent;

// The About Us page keeps everything in one markdown field: an h1, then an h2
// question answered by a video, then the h2 sections. The h1, question and
// video become the hero; everything else stays in the article, in order, so no
// content is dropped. If the page stops starting that way, the parts it doesn't
// match stay in the article too.
export const splitAboutUsPage = (
  content?: TinaMarkdownContent | null
): AboutUsPage => {
  let nodes = [
    ...((content as { children?: MarkdownNode[] } | null)?.children ?? []),
  ];

  let heading: string | null = null;
  const h1 = nodes.findIndex((node) => node?.type === "h1");
  if (h1 >= 0) {
    heading = storyText(root([nodes[h1]])) || null;
    nodes = nodes.filter((_, index) => index !== h1);
  }

  let lead: string | null = null;
  let video: AboutUsVideo | null = null;
  const [first, second] = nodes;
  const { url, caption, duration } =
    (second?.name === "VideoEmbed" && second.props) || {};
  if (first?.type === "h2" && url) {
    lead = storyText(root([first])) || null;
    video = { url, caption, duration };
    nodes = nodes.slice(2);
  }

  return { heading, lead, video, body: root(nodes) };
};

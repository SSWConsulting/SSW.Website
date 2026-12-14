import type { TinaMarkdownContent } from "tinacms/dist/rich-text";
import { findVideo, storyText, type StoryVideo } from "./clients";

type MarkdownNode = {
  type?: string;
  name?: string;
  children?: MarkdownNode[];
};

export type AboutUsPage = {
  heading: string | null;
  lead: string | null;
  video: StoryVideo | null;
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
  let video: StoryVideo | null = null;
  const [first, second] = nodes;
  const heroVideo = second?.name === "VideoEmbed" ? findVideo(second) : null;
  if (first?.type === "h2" && heroVideo) {
    lead = storyText(root([first])) || null;
    video = heroVideo;
    nodes = nodes.slice(2);
  }

  return { heading, lead, video, body: root(nodes) };
};

"use client";

import { componentRenderer } from "@/components/blocks/mdxComponentRenderer";
import { VideoEmbed } from "@/components/blocks/videoEmbed";
import { VideoCaption } from "@/components/videoCaption";
import { HomeThemeShell } from "@/components/layout/homeTheme";
import { sidebarPageContainer } from "@/components/layout/stickySidebar";
import MicrosoftPanel from "@/components/offices/microsoftPanel";
import { splitAboutUsPage } from "@/helpers/aboutUs";
import { storyHeadings, storyText } from "@/helpers/clients";
import { getYouTubeId } from "@/helpers/embeds";
import {
  getTestimonialByName,
  type TestimonialType,
} from "@/helpers/getTestimonials";
import { cn } from "@/lib/utils";
import { removeExtension } from "@/services/client/utils.service";
import { Breadcrumbs } from "app/components/breadcrumb";
import { MotionConfig, motion, type MotionProps } from "framer-motion";
import { useMemo, type ReactNode } from "react";
import { tinaField } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import { CardVideo } from "./clientCard";
import {
  articleProse,
  headingContent,
  ReadingProgress,
  StoryH2,
} from "./clientStory";
import { CLIENT_STORY_ID, ClientStoryHero } from "./clientStoryHero";
import { ClientStoryToc } from "./clientStoryToc";
import { ClientsClosing } from "./clientsClosing";
import { RDPanel } from "./rdPanel";
import { TestimonialCard } from "./testimonialCard";

const WORDS_PER_MINUTE = 220;

// Fades a section up the first time it scrolls into view, after `delay`.
const reveal = (delay = 0): MotionProps => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -10% 0px" },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

// The page's sidebar field holds MDX panels; MicrosoftPanel gets its themed
// card here, the others render as they do elsewhere.
const sidebarComponents = {
  ...componentRenderer,
  MicrosoftPanel: () => <MicrosoftPanel themed />,
};

// A video inside the article. YouTube videos are framed like the hero's; the
// field also takes Vimeo URLs, which keep the site's standard player.
const ArticleVideo = (props: {
  url?: string;
  caption?: string;
  duration?: string;
}) => {
  const { url, caption, duration } = props;
  const id = getYouTubeId(url);
  if (!id) return <VideoEmbed data={{ ...props, url: url ?? "" }} />;
  return (
    <figure className="not-prose my-10">
      <div className="relative aspect-video overflow-hidden rounded-card border-0.75 border-stroke-weak bg-card shadow-xl dark:border-hairline">
        <CardVideo video={{ id, caption, duration }} name={caption ?? ""} />
      </div>
      <VideoCaption
        caption={caption}
        duration={duration}
        className="text-muted-foreground"
      />
    </figure>
  );
};

type AboutUsProps = {
  company: {
    subTitle?: unknown;
    sidebar?: unknown;
    sidebarTestimonial?: string | null;
    showRdPanel?: boolean | null;
    seo?: { title?: string; showBreadcrumb?: boolean | null } | null;
  };
  relativePath: string;
};

export const AboutUs = ({ company, relativePath }: AboutUsProps) => {
  const page = useMemo(
    () => splitAboutUsPage(company.subTitle as never),
    [company.subTitle]
  );
  const headings = useMemo(() => storyHeadings(page.body), [page.body]);
  const headingIds = useMemo(
    () => new Map(headings.map(({ content, id }) => [content, id])),
    [headings]
  );
  const testimonial = useMemo(
    () =>
      company.sidebarTestimonial
        ? (getTestimonialByName(company.sidebarTestimonial) as TestimonialType)
        : null,
    [company.sidebarTestimonial]
  );

  const components = useMemo(
    () => ({
      ...componentRenderer,
      VideoEmbed: (props) => <ArticleVideo {...props} />,
      h2: ({ children }: { children?: ReactNode }) => (
        <StoryH2 id={headingIds.get(headingContent(children))}>
          {children}
        </StoryH2>
      ),
    }),
    [headingIds]
  );

  const showBreadcrumb = company.seo?.showBreadcrumb !== false;
  const words = storyText(page.body).split(" ").length;
  const readMinutes = Math.max(1, Math.round(words / WORDS_PER_MINUTE));
  const subTitleField = tinaField(company as never, "subTitle");
  const hasPanels = !!(company.sidebar || testimonial || company.showRdPanel);

  return (
    <MotionConfig reducedMotion="user">
      {/* min-h-screen: PageLayout's <main> is bg-white and would show below.
          overflow-x-clip: the hero glow spills past the window edge, and clip
          (unlike hidden) keeps the sticky contents working. */}
      <HomeThemeShell className="min-h-screen overflow-x-clip bg-sunken-glow">
        <ReadingProgress />
        <div className={sidebarPageContainer}>
          <div className="min-h-12">
            {showBreadcrumb && (
              <Breadcrumbs
                path={removeExtension(relativePath)}
                title={company.seo?.title}
                seoSchema={company.seo}
              />
            )}
          </div>

          <div className="mt-6 md:mt-10">
            <ClientStoryHero
              caseStudy={{ heading: page.heading, subHeading: page.lead }}
              story={null}
              video={page.video}
              readMinutes={readMinutes}
              eyebrow="About SSW"
              readLabel="Read about us"
              editField={subTitleField}
            />
          </div>

          <div
            id={CLIENT_STORY_ID}
            className="mt-16 grid scroll-mt-28 gap-10 lg:grid-cols-12 lg:gap-12"
          >
            <aside className="max-lg:hidden lg:col-span-3">
              <div className="sticky top-28">
                {headings.length > 1 && <ClientStoryToc headings={headings} />}
              </div>
            </aside>

            <article className="min-w-0 lg:col-span-9 xl:col-span-8">
              <div
                data-tina-field={subTitleField}
                className={cn(
                  articleProse,
                  // The team photo spans the column like the videos do.
                  "prose-img:rounded-card"
                )}
              >
                <TinaMarkdown content={page.body} components={components} />
              </div>
            </article>
          </div>

          {hasPanels && (
            <section
              aria-label="Partners and testimonials"
              className="mt-20 grid items-start gap-6 lg:grid-cols-2"
            >
              {/* Two columns: the short testimonial and Microsoft cards stack
                  beside the long Regional Director card, so neither stretches. */}
              {(testimonial || company.sidebar) && (
                <div className="flex flex-col gap-6">
                  {testimonial && (
                    <motion.div {...reveal()}>
                      <TestimonialCard testimonial={testimonial} />
                    </motion.div>
                  )}
                  {company.sidebar && (
                    <motion.div
                      {...reveal(0.1)}
                      data-tina-field={tinaField(company as never, "sidebar")}
                    >
                      <TinaMarkdown
                        content={company.sidebar as never}
                        components={sidebarComponents}
                      />
                    </motion.div>
                  )}
                </div>
              )}
              {company.showRdPanel && (
                <motion.div {...reveal(0.2)}>
                  <RDPanel />
                </motion.div>
              )}
            </section>
          )}

          <motion.div {...reveal()} className="mt-20">
            <ClientsClosing />
          </motion.div>
        </div>
      </HomeThemeShell>
    </MotionConfig>
  );
};

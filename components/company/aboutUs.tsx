"use client";

import { componentRenderer } from "@/components/blocks/mdxComponentRenderer";
import RippleButton from "@/components/button/rippleButtonV2";
import { HomeThemeShell } from "@/components/layout/homeTheme";
import {
  sidebarNavItem,
  sidebarPageContainer,
  StickySidebarLayout,
} from "@/components/layout/stickySidebar";
import MicrosoftPanel from "@/components/offices/microsoftPanel";
import { ProductHero } from "@/components/products/template/productHero";
import { ProductVideo } from "@/components/products/template/productVideo";
import { splitAboutUsPage } from "@/helpers/aboutUs";
import { storyHeadings, type StoryHeading } from "@/helpers/clients";
import {
  getTestimonialByName,
  type TestimonialType,
} from "@/helpers/getTestimonials";
import { cn } from "@/lib/utils";
import { removeExtension } from "@/services/client/utils.service";
import { Breadcrumbs } from "app/components/breadcrumb";
import { MotionConfig, motion, type MotionProps } from "framer-motion";
import { useMemo, type ReactNode } from "react";
import { FiArrowRight } from "react-icons/fi";
import { tinaField } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import { headingContent } from "./clientStory";
import { themedProse } from "./clientStoryDialog";
import { useActiveHeading } from "./clientStoryToc";
import { ClientsClosing } from "./clientsClosing";
import { RDPanel } from "./rdPanel";
import { TestimonialCard } from "./testimonialCard";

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

// The same list /consulting uses, following the section being read.
const SectionNav = ({ headings }: { headings: StoryHeading[] }) => {
  const active = useActiveHeading(headings);
  return (
    <nav aria-label="On this page">
      <ul className="m-0 mt-5 flex list-none flex-col gap-0.5 p-0 max-md:mt-0 max-md:flex-row max-md:gap-2 max-md:overflow-x-auto max-md:whitespace-nowrap max-md:pb-0.5">
        {headings.map(({ id, text }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={id === active ? "location" : undefined}
              className={sidebarNavItem(id === active)}
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

// A paragraph that is nothing but bold text is a statement, not body copy. On
// this page that is the mission statement, so editors can change it in Tina
// and it keeps its look.
const isStatement = (children: ReactNode) => {
  const nodes = (headingContent(children) ?? []) as {
    text?: string;
    bold?: boolean;
  }[];
  const written = nodes.filter((node) => node.text?.trim() !== "");
  return written.length > 0 && written.every((node) => node.bold);
};

// The red rule of the site's pull quotes, on the glowing card the testimonials
// page uses for its featured quote.
const Statement = ({ children }: { children?: ReactNode }) => (
  <div className="not-prose relative isolate my-8 overflow-hidden rounded-card border-0.75 border-stroke-weak bg-card p-8 md:p-10 dark:border-hairline">
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -right-20 -top-20 -z-10 size-72 rounded-full bg-red-radial opacity-25 blur-3xl"
    />
    <p className="m-0 border-l-2 border-sswRed py-1 pl-5 text-3xl font-medium leading-tight tracking-tight text-foreground md:pl-6 lg:text-4xl [&_strong]:font-medium">
      {children}
    </p>
  </div>
);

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
      VideoEmbed: (props) => (
        <ProductVideo data={props} className="not-prose my-6" />
      ),
      p: ({ children }: { children?: ReactNode }) =>
        isStatement(children) ? (
          <Statement>{children}</Statement>
        ) : (
          <p>{children}</p>
        ),
      // Sized like the product pages' section headings.
      h2: ({ children }: { children?: ReactNode }) => (
        <h2
          id={headingIds.get(headingContent(children))}
          className="m-0 mb-4 mt-12 scroll-mt-28 p-0 text-2xl leading-tight text-foreground first:mt-0 max-md:scroll-mt-32 lg:text-3xl"
        >
          {children}
        </h2>
      ),
    }),
    [headingIds]
  );

  const showBreadcrumb = company.seo?.showBreadcrumb !== false;
  const subTitleField = tinaField(company as never, "subTitle");
  const hasPanels = !!(company.sidebar || testimonial || company.showRdPanel);

  return (
    <MotionConfig reducedMotion="user">
      {/* min-h-screen: PageLayout's <main> is bg-white and would show below. */}
      <HomeThemeShell className="min-h-screen bg-sunken-glow">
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

          <section
            data-tina-field={subTitleField}
            className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12 lg:pt-8"
          >
            <div>
              <ProductHero data={{ title: page.heading, tagline: page.lead }} />
              <RippleButton
                variant="primary"
                href="/company/contact-us"
                className="mt-6 inline-block w-full text-base font-semibold sm:w-auto"
              >
                <span>Talk to our team</span>
                <FiArrowRight aria-hidden className="size-4" />
              </RippleButton>
            </div>
            <ProductVideo data={page.video} priority />
          </section>

          <div className="mt-12 md:mt-16">
            <StickySidebarLayout
              title="About SSW"
              titleAs="h2"
              sidebar={<SectionNav headings={headings} />}
            >
              <article
                data-tina-field={subTitleField}
                className={cn(
                  themedProse,
                  // Links carry the body weight; the underline marks them.
                  "max-w-4xl prose-a:font-light prose-li:marker:text-brand prose-img:rounded-card"
                )}
              >
                <TinaMarkdown content={page.body} components={components} />
              </article>
            </StickySidebarLayout>
          </div>

          {hasPanels && (
            <section
              aria-label="Partners and testimonials"
              className="mt-20 grid gap-6 lg:grid-cols-2"
            >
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
              {company.showRdPanel && (
                <motion.div {...reveal(0.2)} className="lg:col-span-2">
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

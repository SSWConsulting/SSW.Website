"use client";

import { componentRenderer } from "@/components/blocks/mdxComponentRenderer";
import { Flag } from "@/components/blocks/flag";
import { ClientsClosing } from "@/components/company/clientsClosing";
import { themedProse } from "@/components/company/clientStoryDialog";
import { HomeThemeShell } from "@/components/layout/homeTheme";
import { ContentLink } from "@/components/contentLink";
import { newTabProps } from "@/components/products/template/externalLink";
import {
  productPageContainer,
  productSectionStack,
} from "@/components/products/template/productShell";
import { ProductVideo } from "@/components/products/template/productVideo";
import { TikTokEmbed } from "@/components/embeds/tiktokEmbed";
import type { Countries } from "@/components/util/constants/country";
import { cn } from "@/lib/utils";
import { removeExtension } from "@/services/client/utils.service";
import { Breadcrumbs } from "app/components/breadcrumb";
import Image from "next/image";
import type { ReactNode } from "react";
import { FiExternalLink, FiMapPin, FiNavigation } from "react-icons/fi";
import { MdDirectionsBus, MdFlight, MdLocalParking } from "react-icons/md";
import { tinaField } from "tinacms/dist/react";
import { TinaMarkdown, type TinaMarkdownContent } from "tinacms/dist/rich-text";
import { OfficeGallery, type GalleryItem } from "./officeGallery";
import { OFFICE_SECTIONS, OfficeSection, officeCard } from "./officeSection";
import {
  OfficeSidebar,
  formatAddress,
  officeLinkClass,
  type OfficeContact,
} from "./officeSidebar";

type RichText = TinaMarkdownContent & { children?: unknown[] };

type Office = OfficeContact & {
  seo?: { title?: string | null } | null;
  thumbnail?: string | null;
  map?: string | null;
  mapWide?: string | null;
  mapCaption?: string | null;
  aboutUs?: RichText | null;
  directions?: RichText | null;
  parking?: RichText | null;
  publicTransport?: RichText | null;
  flyingIn?: RichText | null;
  team?: RichText | null;
  photos?: RichText | null;
  _body?: RichText | null;
};

const hasContent = (content?: RichText | null) =>
  Boolean(content?.children?.length);

// Videos in any office field get the template's click-to-play card, with its
// duration chip, instead of the legacy embed. Every video, YouTube or TikTok,
// gets the same bold, left-aligned "Video: {caption} ({duration})" caption.
const videoComponents = {
  VideoEmbed: (props) => (
    <ProductVideo
      data={props}
      captionStyle="figure"
      className="not-first:mt-8"
    />
  ),
  TikTokEmbed: (props) => (
    <TikTokEmbed
      {...props}
      className="mx-0 mb-0 mt-8 lg:w-full"
      captionClassName="mt-4 text-left text-foreground"
    />
  ),
};

// Body text at the size and line height of the product pages' body (18px,
// leading-relaxed), so prose reads the same across the themed pages.
const aboutProse = cn(
  themedProse,
  "prose-p:leading-relaxed prose-li:leading-relaxed",
  "prose-h2:mb-4 prose-h2:mt-12 prose-h2:text-2xl prose-h2:font-semibold prose-h2:tracking-tight",
  "prose-a:underline-offset-4 prose-li:marker:text-brand"
);

// Body copy inside a card: one size down from the article, no stray margins.
const cardProse = cn(
  themedProse,
  "prose-sm space-y-3 prose-p:my-0 prose-p:leading-relaxed",
  "prose-ul:my-0 prose-ul:pl-4 prose-li:my-2 prose-li:marker:text-brand",
  "prose-h3:mb-2 prose-h3:mt-6 prose-h3:text-base"
);

// Landmark photos in the Directions field, shown whole: h-auto keeps each
// photo's own shape, whatever the width and height here.
const landmarkImage = ({ url, alt }: { url: string; alt?: string }) => (
  <Image
    src={url}
    alt={alt ?? ""}
    width={1200}
    height={800}
    sizes="(min-width: 768px) 600px, 100vw"
    className="!my-0 block h-auto w-full rounded-xl"
  />
);

// The photos field is a Carousel plus an album button; both get the
// template's own treatment.
const photoComponents = {
  Carousel: (props: { items?: GalleryItem[] }) => (
    <OfficeGallery items={props.items} />
  ),
  UtilityButton: (props: { link?: string; buttonText?: string }) =>
    props.link ? (
      <p className="m-0 mt-6 text-sm">
        <ContentLink url={props.link} className={officeLinkClass}>
          {props.buttonText || "View the photo album"}
        </ContentLink>
      </p>
    ) : null,
};

const cardComponents = {
  ...componentRenderer,
  ...videoComponents,
  img: landmarkImage,
};

export const OfficePage = ({
  office,
  relativePath,
}: {
  office: Office;
  relativePath: string;
}) => {
  const hasTour = hasContent(office._body);
  const hasPhotos = hasContent(office.photos);

  return (
    // min-h-screen: PageLayout's <main> is bg-white and would show below.
    <HomeThemeShell className="min-h-screen overflow-x-clip bg-sunken-glow">
      <div className={productPageContainer}>
        <div className="min-h-12">
          <Breadcrumbs
            path={removeExtension(relativePath)}
            title={office.name ?? office.seo?.title}
            seoSchema={office.seo}
          />
        </div>

        <OfficeShell
          hero={<OfficeHero office={office} />}
          sidebar={<OfficeSidebar office={office} />}
        >
          <div className="flex flex-col gap-20">
            <AboutSection office={office} />
            <DirectionsSection office={office} />

            {hasTour && (
              <OfficeSection
                id={OFFICE_SECTIONS.tour}
                eyebrow="Office tour"
                title="Take a look inside"
              >
                <div
                  data-tina-field={tinaField(office, "_body")}
                  className={cn(
                    aboutProse,
                    "prose-h2:text-xl md:prose-h2:text-2xl",
                    // The walkthrough runs full width; any further videos
                    // pair up two to a row under their own headings.
                    "md:grid md:grid-cols-2 md:gap-x-6 md:prose-h2:col-span-2 md:[&>*:first-child]:col-span-2"
                  )}
                >
                  <TinaMarkdown
                    content={office._body}
                    components={{ ...componentRenderer, ...videoComponents }}
                  />
                </div>
              </OfficeSection>
            )}

            {hasPhotos && (
              <OfficeSection
                id={OFFICE_SECTIONS.photos}
                eyebrow="Gallery"
                title="Life at the office"
              >
                <div data-tina-field={tinaField(office, "photos")}>
                  <TinaMarkdown
                    content={office.photos}
                    components={photoComponents}
                  />
                </div>
              </OfficeSection>
            )}

            <ClientsClosing />
          </div>
        </OfficeShell>
      </div>
    </HomeThemeShell>
  );
};

// The hero and body beside a sidebar 3/10 of the width from lg, so the main
// column has room for the Getting here cards side by side. On a phone the
// sidebar comes between the hero and the body. The aside stretches the full height of the page so the sidebar's cards
// can stick (see OfficeSidebar).
const OfficeShell = ({
  hero,
  sidebar,
  children,
}: {
  hero: ReactNode;
  sidebar: ReactNode;
  children: ReactNode;
}) => (
  <div className="grid grid-cols-1 items-start gap-x-10 gap-y-8 lg:grid-cols-10 lg:gap-x-12 xl:gap-x-16">
    <div className="min-w-0 lg:col-span-7 lg:col-start-1 lg:row-start-1">
      {hero}
    </div>

    <aside className="min-w-0 lg:col-span-3 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:self-stretch">
      {sidebar}
    </aside>

    <div
      className={cn(
        "min-w-0 lg:col-span-7 lg:col-start-1 lg:row-start-2",
        productSectionStack
      )}
    >
      {children}
    </div>
  </div>
);

// The office's photo from the /offices index across the main column, with
// the title on it. (coverImg isn't used: those files have the city name drawn in.)
const OfficeHero = ({ office }: { office: Office }) => {
  const place = [office.suburb, office.addressRegion]
    .filter(Boolean)
    .join(", ");

  return (
    // The full photo from md up; taller on phones to leave room for the title.
    <header className="relative isolate flex aspect-4/3 items-end overflow-hidden rounded-card bg-gray-900 sm:aspect-video md:aspect-office-banner">
      {office.thumbnail && (
        <div
          data-tina-field={tinaField(office, "thumbnail")}
          className="absolute inset-0 -z-10"
        >
          <Image
            src={office.thumbnail}
            alt=""
            fill
            priority
            // On phones the photo is cropped, so it is wider than the screen.
            sizes="(min-width: 1024px) 940px, (min-width: 768px) 100vw, 210vw"
            className="!my-0 object-cover"
          />
          {/* Keeps the white title readable on any photo, in both themes. Darker
              below xl, where the title reaches up into the sky. */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/20 xl:via-black/30 xl:to-transparent" />
        </div>
      )}
      <div className="flex min-w-0 flex-col gap-3 p-5 sm:p-8">
        <p className="m-0 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white">
          {office.addressCountry && (
            <Flag
              country={office.addressCountry as Countries}
              width={20}
              height={20}
              className="rounded-sm"
            />
          )}
          SSW offices &middot; {office.addressCountry}
        </p>

        {/* The title is sized exactly as ProductHero sizes it. */}
        {office.name && (
          <h1
            data-tina-field={tinaField(office, "name")}
            // m-0 p-0: styles.css gives every h1 `my-4 pb-5 pt-15`.
            className="m-0 p-0 text-4xl font-medium leading-tight tracking-tight text-white lg:text-5xl"
          >
            {office.name}
          </h1>
        )}
        {place && (
          <p className="m-0 flex items-center gap-2 text-base text-white">
            <FiMapPin aria-hidden className="size-4" />
            {place}
          </p>
        )}
      </div>
    </header>
  );
};

const AboutSection = ({ office }: { office: Office }) => {
  if (!hasContent(office.aboutUs)) return null;

  return (
    // No heading of its own: the page title above introduces it, so the copy
    // follows straight on.
    <section
      id={OFFICE_SECTIONS.about}
      aria-label="About the office"
      className="scroll-mt-28"
    >
      <div
        data-tina-field={tinaField(office, "aboutUs")}
        className={aboutProse}
      >
        <TinaMarkdown
          content={office.aboutUs}
          components={{ ...componentRenderer, ...videoComponents }}
        />
      </div>

      {hasContent(office.team) && (
        <div
          data-tina-field={tinaField(office, "team")}
          className={cn(officeCard, "mt-10 md:p-8")}
        >
          <p className="m-0 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            In the community
          </p>
          <div className={cn(cardProse, "mt-3 prose-p:text-base")}>
            <TinaMarkdown content={office.team} components={cardComponents} />
          </div>
        </div>
      )}
    </section>
  );
};

const CardTitle = ({ icon, title }: { icon: ReactNode; title: string }) => (
  <div className="flex items-center gap-3">
    <span
      aria-hidden
      className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-subtle text-xl text-brand"
    >
      {icon}
    </span>
    <h3 className="m-0 p-0 text-lg font-semibold text-foreground">{title}</h3>
  </div>
);

const InfoCard = ({
  icon,
  title,
  field,
  content,
}: {
  icon: ReactNode;
  title: string;
  field: string;
  content: RichText;
}) => (
  <div data-tina-field={field} className={officeCard}>
    <CardTitle icon={icon} title={title} />
    <div className={cn(cardProse, "mt-4")}>
      <TinaMarkdown content={content} components={cardComponents} />
    </div>
  </div>
);

type RichTextNode = { type?: string; children?: RichTextNode[] };

const isPhoto = (node: RichTextNode): boolean =>
  node.type === "img" ||
  (node.type === "p" &&
    Boolean(node.children?.length) &&
    node.children.every(isPhoto));

// The local tip takes the whole row: its text on the left and its landmark
// photo, twice as wide, on the right, stacked on a phone.
const LocalTipCard = ({ office }: { office: Office }) => {
  const nodes = (office.directions.children ?? []) as RichTextNode[];
  const part = (children: RichTextNode[]) =>
    ({ ...office.directions, children }) as RichText;
  const photos = nodes.filter(isPhoto);

  return (
    <div
      data-tina-field={tinaField(office, "directions")}
      className={cn(
        officeCard,
        "grid items-center gap-6",
        photos.length > 0 && "md:grid-cols-3"
      )}
    >
      <div>
        <CardTitle icon={<FiNavigation />} title="Local tip" />
        <div className={cn(cardProse, "mt-4 prose-p:text-base")}>
          <TinaMarkdown
            content={part(nodes.filter((node) => !isPhoto(node)))}
            components={cardComponents}
          />
        </div>
      </div>
      {photos.length > 0 && (
        <div className={cn(cardProse, "md:col-span-2")}>
          <TinaMarkdown content={part(photos)} components={cardComponents} />
        </div>
      )}
    </div>
  );
};

const DirectionsSection = ({ office }: { office: Office }) => {
  const cards = [
    hasContent(office.publicTransport) && {
      key: "transport",
      icon: <MdDirectionsBus />,
      title: "Public transport",
      field: tinaField(office, "publicTransport"),
      content: office.publicTransport,
    },
    hasContent(office.parking) && {
      key: "parking",
      icon: <MdLocalParking />,
      title: "Parking",
      field: tinaField(office, "parking"),
      content: office.parking,
    },
    hasContent(office.flyingIn) && {
      key: "flying",
      icon: <MdFlight />,
      title: "Flying in",
      field: tinaField(office, "flyingIn"),
      content: office.flyingIn,
    },
  ].filter(Boolean) as {
    key: string;
    icon: ReactNode;
    title: string;
    field: string;
    content: RichText;
  }[];

  // These cards share one row under the local tip, one column each, wherever the main
  // column is wide enough: md (no sidebar yet) and xl up. At lg the sidebar
  // leaves ~150px a card, so they stack there instead.
  const columns =
    [
      "",
      "md:grid-cols-1",
      "md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2",
      "md:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3",
    ][cards.length] ?? "md:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3";

  return (
    <OfficeSection
      id={OFFICE_SECTIONS.directions}
      eyebrow="Getting here"
      title="Find us"
    >
      <div className="flex flex-col gap-4">
        {/* Where the city is first, then the streets around the office. */}
        {office.mapWide && (
          <div
            data-tina-field={tinaField(office, "mapWide")}
            className="relative aspect-video overflow-hidden rounded-card border-0.75 border-stroke-weak bg-white dark:border-hairline"
          >
            <Image
              src={office.mapWide}
              alt={`Map of the region around SSW ${office.addressLocality}`}
              fill
              sizes="(min-width: 1024px) 900px, 100vw"
              className="!my-0 object-cover"
            />
          </div>
        )}
        {office.map && (
          <a
            href={office.directionsUrl ?? undefined}
            {...newTabProps(office.directionsUrl)}
            data-tina-field={tinaField(office, "map")}
            className="unstyled relative block overflow-hidden rounded-card border-0.75 border-stroke-weak bg-white no-underline dark:border-hairline dark:bg-sswCard"
          >
            <span className="relative block aspect-video">
              <Image
                src={office.map}
                alt={`Street map showing SSW ${office.addressLocality}`}
                fill
                sizes="(min-width: 1024px) 900px, 100vw"
                className="!my-0 object-cover"
              />
            </span>
            {/* Below the map on phones and tablets, where floating it would hide
                streets and parking spots; over the map's foot from xl up. */}
            <span className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm text-foreground xl:absolute xl:inset-x-4 xl:bottom-4 xl:rounded-xl xl:bg-white/90 xl:text-gray-900 xl:shadow-md xl:backdrop-blur xl:dark:bg-black/80 xl:dark:text-white">
              <span className="flex items-center gap-2">
                <FiMapPin aria-hidden className="size-4 shrink-0 text-sswRed" />
                {formatAddress(office)}
              </span>
              {office.directionsUrl && (
                // The site's external-link icon (as ContentLink draws it):
                // Google Maps opens in a new tab.
                <span className="inline-flex items-center gap-1.5 font-semibold text-sswRed dark:text-white">
                  Open in Google Maps
                  <FiExternalLink aria-hidden className="size-4" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              )}
            </span>
          </a>
        )}
        {office.map && office.mapCaption && (
          <p
            data-tina-field={tinaField(office, "mapCaption")}
            className="m-0 text-sm font-semibold leading-relaxed text-foreground"
          >
            {office.mapCaption}
          </p>
        )}

        {hasContent(office.directions) && <LocalTipCard office={office} />}
        {cards.length > 0 && (
          <div className={cn("grid items-start gap-4", columns)}>
            {cards.map((card) => (
              <InfoCard
                key={card.key}
                icon={card.icon}
                title={card.title}
                field={card.field}
                content={card.content}
              />
            ))}
          </div>
        )}
      </div>
    </OfficeSection>
  );
};

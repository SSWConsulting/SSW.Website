"use client";

import RippleButton from "@/components/button/rippleButtonV2";
import { ContentLink } from "@/components/contentLink";
import {
  getLinkKind,
  getLinkRel,
  opensInNewTab,
  safeHref,
} from "@/helpers/links";
import { newTabProps } from "@/components/products/template/externalLink";
import { TestimonialCard } from "@/components/company/testimonialCard";
import {
  testimonialsExcludingCategories,
  type TestimonialType,
} from "@/helpers/getTestimonials";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  FiClock,
  FiExternalLink,
  FiHome,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";
import { tinaField } from "tinacms/dist/react";
import { officeCard } from "./officeSection";

export type OfficeContact = {
  name?: string | null;
  phone?: string | null;
  streetAddress?: string | null;
  suburb?: string | null;
  addressLocality?: string | null;
  addressRegion?: string | null;
  postalCode?: number | string | null;
  addressCountry?: string | null;
  hours?: string | null;
  days?: string | null;
  directionsUrl?: string | null;
  sideImg?: string | null;
  chapelLink?: string | null;
  sidebarSecondaryPlace?: { name?: string | null; url?: string | null } | null;
  localWebsiteLink?: { title?: string | null; url?: string | null } | null;
};

// A standalone link on the office page (not inside prose): bold, no underline,
// red on hover. Used with ContentLink so its icons and new-tab rules apply.
export const officeLinkClass =
  "unstyled font-semibold text-foreground no-underline transition-colors duration-300 hover:text-brand motion-reduce:transition-none";

const label =
  "px-2.5 font-mono text-xs uppercase tracking-wider text-muted-foreground";

// Australian addresses run "Neutral Bay NSW 2089"; elsewhere the city and
// region are separated by a comma ("Hangzhou, Zhejiang 310000").
export const formatAddress = (office: OfficeContact) => {
  const region = [office.addressRegion, office.postalCode]
    .filter(Boolean)
    .join(" ");
  const locality = [office.suburb, region]
    .filter(Boolean)
    .join(office.addressCountry === "Australia" ? " " : ", ");

  return [office.streetAddress, locality, office.addressCountry]
    .filter(Boolean)
    .join(", ");
};

const DetailRow = ({
  icon,
  children,
  tinaFieldName,
}: {
  icon: ReactNode;
  children: ReactNode;
  tinaFieldName?: string;
}) => (
  <div
    data-tina-field={tinaFieldName}
    className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
  >
    <span
      aria-hidden
      className="mt-0.5 flex size-5 shrink-0 items-center justify-center text-brand"
    >
      {icon}
    </span>
    <div className="min-w-0">{children}</div>
  </div>
);

// Matches the `headerOffset` spacing token: the height of the sticky site header.
const HEADER_OFFSET = 104;
const BOTTOM_GAP = 24;

// The sticky offset for a block that may be taller than the window. When it
// fits, it sticks just under the header. When it doesn't, the offset goes
// negative: the block scrolls with the page until its last card is in view,
// then all of it sticks there together, so no card is ever out of reach.
// Re-measured whenever the block or the window changes size (e.g. once the
// random testimonial has loaded).
const useStickyTop = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(HEADER_OFFSET);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const update = () =>
      setTop(
        Math.min(
          HEADER_OFFSET,
          window.innerHeight - element.offsetHeight - BOTTOM_GAP
        )
      );
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return { ref, top };
};

// The outlined secondary button from the product sidebar. The shared secondary
// variant is tuned for dark backgrounds, so it is recoloured for the card.
const secondaryButton = cn(
  "flex min-h-12 w-full px-5 py-3.5 text-base font-semibold",
  "border-1.5 border-stroke-strong text-foreground",
  "hover:border-brand hover:bg-transparent hover:text-brand"
);

// A secondary button that follows ContentLink's rules: SSW's own sites (Chapel,
// ssw.com.cn, ssw.fr) stay in the tab, outside ones open a new tab with the
// external-link icon.
const SecondaryLinkButton = ({
  url,
  label,
  field,
}: {
  url: string;
  label: string;
  field: string;
}) => {
  const href = safeHref(url);
  const newTab = opensInNewTab(getLinkKind(href));

  return (
    <RippleButton
      variant="secondary"
      href={href}
      {...(newTab ? { target: "_blank", rel: getLinkRel(href) } : {})}
      textTinaField={field}
      className={secondaryButton}
    >
      {label}
      {newTab && (
        <>
          <FiExternalLink aria-hidden className="size-4" />
          <span className="sr-only"> (opens in a new tab)</span>
        </>
      )}
    </RippleButton>
  );
};

export const OfficeSidebar = ({ office }: { office: OfficeContact }) => {
  const buttons = [
    office.chapelLink && {
      label: "SSW Chapel",
      href: office.chapelLink,
      field: tinaField(office, "chapelLink"),
    },
    office.localWebsiteLink?.url && {
      label: office.localWebsiteLink.title || "Local website",
      href: office.localWebsiteLink.url,
      field: tinaField(office, "localWebsiteLink"),
    },
  ].filter(Boolean) as { label: string; href: string; field: string }[];

  const building = office.sidebarSecondaryPlace?.url
    ? office.sidebarSecondaryPlace
    : null;

  const { ref: stickyRef, top: stickyTop } = useStickyTop();

  const telHref = office.phone
    ? `tel:${office.phone.replace(/[^\d+]/g, "")}`
    : undefined;

  return (
    // The cards stick as one block (the aside stretches the full height of the
    // page, so it has room to travel). See useStickyTop for the offset.
    <div
      ref={stickyRef}
      style={{ top: stickyTop }}
      className="flex flex-col gap-6 lg:sticky"
    >
      <div className={cn(officeCard, "flex flex-col gap-5 p-0")}>
        {office.sideImg && (
          <div
            data-tina-field={tinaField(office, "sideImg")}
            className="relative aspect-video overflow-hidden rounded-t-card"
          >
            <Image
              src={office.sideImg}
              alt={`Outside ${office.name ?? "the office"}`}
              fill
              sizes="(min-width: 1024px) 360px, 100vw"
              className="!my-0 object-cover"
            />
          </div>
        )}

        <div
          className={cn(
            "flex flex-col gap-4 px-6 pb-6",
            !office.sideImg && "pt-6"
          )}
        >
          <h2 className="m-0 p-0 text-xl font-semibold leading-tight text-foreground">
            Visit us
          </h2>

          <p className="m-0 text-sm leading-relaxed text-muted-foreground">
            Whether you&rsquo;re having trouble with your development process or
            you just need us to write some awesome software, our team of experts
            is ready to help.
          </p>

          <DetailRow
            icon={<FiMapPin />}
            tinaFieldName={tinaField(office, "streetAddress")}
          >
            {formatAddress(office)}
          </DetailRow>

          {/* The building the office is in, named so the link has context. */}
          {building && (
            <DetailRow
              icon={<FiHome />}
              tinaFieldName={tinaField(office, "sidebarSecondaryPlace")}
            >
              Our office is in the{" "}
              <ContentLink url={building.url} className={officeLinkClass}>
                {building.name || "building's website"}
              </ContentLink>{" "}
              building.
            </DetailRow>
          )}

          {office.phone && (
            <DetailRow
              icon={<FiPhone />}
              tinaFieldName={tinaField(office, "phone")}
            >
              <a
                href={telHref}
                className="unstyled font-semibold text-foreground no-underline hover:text-brand"
              >
                {office.phone}
              </a>
            </DetailRow>
          )}

          {(office.days || office.hours) && (
            <DetailRow
              icon={<FiClock />}
              tinaFieldName={tinaField(office, "hours")}
            >
              {[office.days, office.hours].filter(Boolean).join(", ")}
            </DetailRow>
          )}

          {office.directionsUrl && (
            <RippleButton
              variant="primary"
              href={office.directionsUrl}
              {...newTabProps(office.directionsUrl)}
              className="mt-2 flex min-h-12 w-full px-5 py-3.5 text-base font-semibold"
            >
              Get directions
              <FiExternalLink aria-hidden className="size-4" />
              <span className="sr-only"> (opens in a new tab)</span>
            </RippleButton>
          )}
          {/* No booking button here: the page closes with the shared
              "Book a free initial call" card. */}

          {buttons.map((button) => (
            <SecondaryLinkButton
              key={button.href}
              url={button.href}
              label={button.label}
              field={button.field}
            />
          ))}
        </div>
      </div>

      <PartnerCard />
      <OfficeTestimonial />
    </div>
  );
};

// Replaces the old "We ❤️ Microsoft" panel's paragraph with the one line that
// matters to a visitor.
export const PartnerCard = () => (
  <div className={cn(officeCard, "flex flex-col gap-4")}>
    <span className={cn(label, "px-0")}>Microsoft partner</span>
    <Image
      className="!my-0 mx-auto h-auto w-52"
      src="/images/company/microsoft-solutions-partner-ai-apps-azure.png"
      width={400}
      height={339}
      alt="Microsoft Solutions Partner - Cloud & AI Platforms, Specialist in AI Apps on Microsoft Azure"
    />
    <p className="m-0 text-sm leading-relaxed text-muted-foreground">
      We are a Solutions Partner for Cloud &amp; AI Platforms, with the AI Apps
      on Microsoft Azure specialization.
    </p>
  </div>
);

// Uses the same card as /company/testimonials, so a quote looks the same
// wherever it appears. Internal (internship, brainstorming) quotes are left out,
// as the old office panel did.
const OFFICE_EXCLUDED_CATEGORIES = [
  { categoryName: "internship" },
  { categoryName: "brainstorming" },
];

// The quote sits in the narrow sidebar, where a long one would make the card
// very tall; 260 characters keeps it to about eight lines there (about half
// the quotes qualify).
const MAX_QUOTE_LENGTH = 260;

export const OfficeTestimonial = () => {
  const [testimonial, setTestimonial] = useState<TestimonialType | null>(null);

  // Picked after mount, so the server and first client render agree.
  useEffect(() => {
    const pool = testimonialsExcludingCategories(
      OFFICE_EXCLUDED_CATEGORIES
    ).filter((item) => item.body && item.body.length <= MAX_QUOTE_LENGTH);
    setTestimonial(pool[Math.floor(Math.random() * pool.length)] ?? null);
  }, []);

  if (!testimonial) return null;

  return (
    <TestimonialCard
      testimonial={testimonial}
      className="transition-colors duration-300 hover:border-brand motion-reduce:transition-none dark:hover:border-brand"
    />
  );
};

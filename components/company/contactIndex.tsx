"use client";

import { australiaStates } from "@/components/blocks/australiaStates";
import { componentRenderer } from "@/components/blocks/mdxComponentRenderer";
import RippleButton from "@/components/button/rippleButtonV2";
import { BOOKING_CTA } from "@/components/button/templateButton.constants";
import { HomeThemeShell } from "@/components/layout/homeTheme";
import { sidebarPageContainer } from "@/components/layout/stickySidebar";
import Popup from "@/components/popup/popup";
import { SESSION_STORAGE_KEYS } from "@/components/util/constants";
import {
  isOfficeOpen,
  officeAddressLines,
  officeMapState,
  officeTimeZone,
  telHref,
  type Office,
} from "@/helpers/offices";
import { cn } from "@/lib/utils";
import { removeExtension } from "@/services/client/utils.service";
import { Breadcrumbs } from "app/components/breadcrumb";
import dayjs from "dayjs";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";
import { MotionConfig, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import Jotform from "react-jotform";
import {
  FiArrowUpRight,
  FiCalendar,
  FiClock,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";
import { tinaField } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import { useSessionStorage } from "usehooks-ts";
import globals from "../../content/global/index.json";
import { themedProse } from "./clientStoryDialog";
import { rise } from "./rise";
import {
  eyebrow,
  reveal,
  secondaryCtaClassName,
  themedCard,
} from "./themedStyles";

dayjs.extend(utc);
dayjs.extend(timezone);

type StateKey = keyof typeof australiaStates;

// The ACT is drawn on top of NSW, whose outline already covers it. The fills
// are translucent, so drawing both would leave a darker patch.
const mapStates = (Object.keys(australiaStates) as StateKey[]).filter(
  (key) => !("inland" in australiaStates[key])
);

const offices: Office[] = globals.homePageOfficeList;
const headOffice =
  offices.find((office) => office.addressLocality === "Sydney") ?? offices[0];
const officeStates = new Set(offices.map(officeMapState).filter(Boolean));

// The current time, refreshed each minute. Null until mounted: the page is
// statically rendered, so open/closed can only be worked out in the browser.
const useNow = () => {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(timer);
  }, []);
  return now;
};

const OfficeStatus = ({
  office,
  now,
}: {
  office: Office;
  now: Date | null;
}) => {
  const timeZone = officeTimeZone(office);
  if (!timeZone) return null;

  // Keep the pill's space before hydration so the card doesn't jump.
  if (!now) {
    return (
      <span aria-hidden className="invisible text-xs">
        Open now
      </span>
    );
  }

  const open = isOfficeOpen(timeZone, now);
  const localTime = dayjs(now).tz(timeZone).format("h:mma");

  return (
    <span
      className={cn(
        "inline-flex flex-none items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        open
          ? "bg-green-500/10 text-green-700 dark:text-green-400"
          : "bg-stroke-weak text-muted-foreground"
      )}
    >
      <span
        aria-hidden
        className={cn(
          "size-1.5 rounded-full",
          open ? "bg-green-500 motion-safe:animate-pulse" : "bg-stroke-strong"
        )}
      />
      {open ? "Open now" : "Closed"}
      <span className="text-muted-foreground">· {localTime}</span>
    </span>
  );
};

const BookMeetingButton = ({ block }) => {
  const [open, setOpen] = useState(false);
  // The landing page is added in session storage from the layout.
  const [landingPage] = useSessionStorage<string>(
    SESSION_STORAGE_KEYS.LANDING_PAGE,
    ""
  );
  const jotFormId = globals.forms.bookingJotFormId;
  if (!jotFormId) return null;

  return (
    <>
      <RippleButton
        type="button"
        variant="primary"
        onClick={() => setOpen(true)}
        data-cta={BOOKING_CTA}
        textTinaField={block ? tinaField(block, "buttonText") : undefined}
        className="inline-block text-base font-semibold"
      >
        <FiCalendar aria-hidden className="size-4" />
        <span>{block?.buttonText || globals.bookingButtonText}</span>
      </RippleButton>
      <Popup isVisible={open} showCloseIcon onClose={() => setOpen(false)}>
        {open && (
          <Jotform
            defaults={{ landingPage }}
            src={`https://www.jotform.com/${jotFormId}`}
          />
        )}
      </Popup>
    </>
  );
};

const HeadOfficeCard = ({ now }: { now: Date | null }) => (
  <div {...rise(2, "relative lg:col-span-5")}>
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-red-radial opacity-25 blur-3xl motion-safe:animate-slight-pulse"
    />
    <div className={cn(themedCard, "p-8 md:p-10 dark:shadow-2xl")}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className={eyebrow}>Head office</p>
        <OfficeStatus office={headOffice} now={now} />
      </div>
      <h2 className="m-0 mt-4 p-0 text-3xl font-semibold tracking-tight text-foreground">
        {headOffice.addressLocality}
      </h2>
      <a
        href={telHref(headOffice.phone)}
        className="unstyled mt-6 flex items-center gap-3 whitespace-nowrap text-2xl font-semibold text-foreground no-underline transition-colors hover:text-brand md:text-3xl"
      >
        <FiPhone aria-hidden className="size-6 flex-none text-brand" />
        {headOffice.phone}
      </a>
      <dl className="m-0 mt-6 space-y-3 border-t-0.75 border-stroke-weak pt-6 text-muted-foreground dark:border-hairline">
        <div className="flex gap-3">
          <dt>
            <FiMapPin aria-hidden className="mt-1 size-4 text-brand" />
            <span className="sr-only">Address</span>
          </dt>
          <dd className="m-0">{officeAddressLines(headOffice).join(", ")}</dd>
        </div>
        <div className="flex gap-3">
          <dt>
            <FiClock aria-hidden className="mt-1 size-4 text-brand" />
            <span className="sr-only">Hours</span>
          </dt>
          <dd className="m-0">
            {headOffice.days}, {headOffice.hours}
          </dd>
        </div>
      </dl>
    </div>
  </div>
);

const OfficeMap = ({
  activeState,
  onHoverState,
}: {
  activeState: StateKey | null;
  onHoverState: (state: StateKey | null) => void;
}) => (
  <svg
    viewBox="0 0 250 250"
    role="img"
    aria-label="Map of Australia showing the states with an SSW office"
    className="w-full"
  >
    {mapStates.map((key) => {
      const state = australiaStates[key];
      const hasOffice = officeStates.has(key);
      const active = key === activeState;
      return (
        <g
          key={key}
          className={cn(
            "transition-colors duration-300",
            active
              ? "fill-brand"
              : hasOffice
                ? "fill-stroke-strong"
                : "fill-stroke-weak"
          )}
          onMouseEnter={hasOffice ? () => onHoverState(key) : undefined}
          onMouseLeave={hasOffice ? () => onHoverState(null) : undefined}
        >
          {state.path.map((d) => (
            <path
              key={d}
              d={d}
              className={cn(
                "stroke-card stroke-1",
                hasOffice && "cursor-pointer"
              )}
            />
          ))}
          {"label" in state && hasOffice && (
            <text
              x={state.label.x}
              y={state.label.y}
              fontSize={9}
              className={cn(
                "pointer-events-none font-semibold",
                active ? "fill-white" : "fill-background"
              )}
            >
              {key}
            </text>
          )}
        </g>
      );
    })}
  </svg>
);

const OfficeCard = ({
  office,
  now,
  highlighted,
  onHoverState,
}: {
  office: Office;
  now: Date | null;
  highlighted: boolean;
  onHoverState: (state: StateKey | null) => void;
}) => {
  const state = officeMapState(office);
  const [city, country] = office.addressLocality.split(", ");
  // The US entry points at the home page; it has no office page of its own.
  const hasPage = !/^https:\/\/www\.ssw\.com\.au\/?$/.test(office.url);
  const external = office.url.startsWith("http");

  return (
    <article
      className={cn(
        themedCard,
        "flex h-full flex-col p-6 transition-colors duration-300",
        highlighted && "border-brand dark:border-brand"
      )}
      onMouseEnter={state ? () => onHoverState(state) : undefined}
      onMouseLeave={state ? () => onHoverState(null) : undefined}
      onFocus={state ? () => onHoverState(state) : undefined}
      onBlur={state ? () => onHoverState(null) : undefined}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="m-0 p-0 text-xl font-semibold tracking-tight text-foreground">
            {city}
          </h3>
          <p className="m-0 mt-1 text-sm text-muted-foreground">
            {country ?? office.addressCountry}
          </p>
        </div>
        <OfficeStatus office={office} now={now} />
      </div>

      <address className="mt-5 text-sm not-italic leading-relaxed text-muted-foreground">
        {officeAddressLines(office).map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </address>

      <div className="mt-5 space-y-1.5 text-sm">
        <a
          href={telHref(office.phone)}
          className="unstyled flex items-center gap-2 font-medium text-foreground no-underline transition-colors hover:text-brand"
        >
          <FiPhone aria-hidden className="size-3.5 text-brand" />
          {office.phone}
        </a>
        <p className="m-0 flex items-center gap-2 text-muted-foreground">
          <FiClock aria-hidden className="size-3.5 text-brand" />
          {office.hours}
        </p>
      </div>

      {hasPage && (
        <a
          href={office.url}
          {...(external && { target: "_blank", rel: "noopener noreferrer" })}
          className="unstyled mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-foreground no-underline transition-colors hover:text-brand"
        >
          {external ? `Visit ${office.name}` : `About the ${city} office`}
          <FiArrowUpRight aria-hidden className="size-4" />
        </a>
      )}
    </article>
  );
};

const PAYMENT_ROWS = [
  ["bankName", "Bank name"],
  ["accountName", "Account name"],
  ["bsbNumber", "BSB number"],
  ["accountNumber", "Account number"],
  ["swiftNumber", "SWIFT number"],
  ["abn", "ABN"],
  ["acn", "ACN"],
] as const;

const PaymentCard = ({ block }) => {
  const payments = !block.hidePayments && block.payments;
  return (
    <motion.section
      {...reveal()}
      aria-labelledby="payment-heading"
      className={cn(
        themedCard,
        "mt-24 grid gap-10 p-8 md:p-12 lg:grid-cols-12 lg:gap-14"
      )}
    >
      <div className="lg:col-span-5">
        <p className={eyebrow}>Paying an invoice</p>
        <h2
          id="payment-heading"
          className="m-0 mt-4 p-0 text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl"
          data-tina-field={tinaField(block, "title")}
        >
          {block.title}
        </h2>
        {block.subTitle && (
          <p
            className="m-0 mt-4 text-muted-foreground"
            data-tina-field={tinaField(block, "subTitle")}
          >
            {block.subTitle}
          </p>
        )}
        {block.creditImgSrc && (
          // The card logos are drawn for a light background.
          <div
            className="mt-6 inline-flex rounded-control bg-white px-4 py-3"
            data-tina-field={tinaField(block, "creditImgSrc")}
          >
            <Image
              src={block.creditImgSrc}
              alt={block.altTxt || "Accepted credit cards"}
              width={158}
              height={23}
            />
          </div>
        )}
      </div>

      <div className="min-w-0 lg:col-span-7">
        {payments && (
          <dl className="m-0 mb-8 grid grid-cols-1 overflow-hidden rounded-control border-0.75 border-stroke-weak text-sm sm:grid-cols-3 dark:border-hairline">
            {PAYMENT_ROWS.filter(([key]) => payments[key]).map(
              ([key, label]) => (
                <div key={key} className="contents">
                  <dt className="border-stroke-weak bg-card-hover px-4 py-2.5 font-semibold text-foreground sm:border-t-0.75 dark:border-hairline">
                    {label}
                  </dt>
                  <dd
                    className="m-0 border-stroke-weak px-4 py-2.5 text-muted-foreground sm:col-span-2 sm:border-t-0.75 dark:border-hairline"
                    data-tina-field={tinaField(payments, key)}
                  >
                    {payments[key]}
                  </dd>
                </div>
              )
            )}
          </dl>
        )}
        {block.footer && (
          <div
            className={cn(themedProse, "prose-p:my-3 first:prose-p:mt-0")}
            data-tina-field={tinaField(block, "footer")}
          >
            <TinaMarkdown
              content={block.footer}
              components={componentRenderer}
            />
          </div>
        )}
      </div>
    </motion.section>
  );
};

export const ContactIndex = ({ company, relativePath }) => {
  const now = useNow();
  const [activeState, setActiveState] = useState<StateKey | null>(null);

  const blocks = company._body ?? [];
  const booking = blocks.find((block) =>
    block?.__typename?.endsWith("BookingButton")
  );
  const payment = blocks.find((block) =>
    block?.__typename?.endsWith("PaymentBlock")
  );

  const showBreadcrumb = company.seo?.showBreadcrumb !== false;

  return (
    <MotionConfig reducedMotion="user">
      {/* min-h-screen: PageLayout's <main> is bg-white and would show below.
          overflow-x-clip: the hero glow spills past the window edge. */}
      <HomeThemeShell className="min-h-screen overflow-x-clip bg-sunken-glow">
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

          <section className="mt-6 grid items-center gap-12 md:mt-10 lg:grid-cols-12 lg:gap-14">
            <div className="min-w-0 lg:col-span-7">
              <p
                {...rise(0, eyebrow)}
                data-tina-field={tinaField(company, "title")}
              >
                {company.title}
              </p>
              <h1
                {...rise(
                  1,
                  "m-0 mt-5 p-0 text-4xl font-semibold leading-none tracking-tighter text-foreground sm:text-5xl xl:text-6xl"
                )}
              >
                How can we help?
              </h1>
              {company.subTitle && (
                <div
                  {...rise(
                    2,
                    cn(
                      themedProse,
                      "mt-6 max-w-xl text-lg leading-relaxed prose-p:my-0 prose-p:mt-4 first:prose-p:mt-0 md:text-xl"
                    )
                  )}
                  data-tina-field={tinaField(company, "subTitle")}
                >
                  <TinaMarkdown
                    content={company.subTitle}
                    components={componentRenderer}
                  />
                </div>
              )}

              <div {...rise(3, "mt-8 flex flex-wrap items-center gap-3")}>
                <BookMeetingButton block={booking} />
                <RippleButton
                  variant="secondary"
                  href={telHref(globals.bookingPhone)}
                  className={secondaryCtaClassName}
                >
                  <FiPhone aria-hidden className="size-4" />
                  <span>Call {globals.bookingPhone}</span>
                </RippleButton>
              </div>
            </div>

            <HeadOfficeCard now={now} />
          </section>

          <section aria-labelledby="offices-heading" className="mt-24">
            <motion.div {...reveal()}>
              <p className={eyebrow}>Our offices</p>
              <h2
                id="offices-heading"
                className="m-0 mt-4 p-0 text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl"
              >
                Come and say hello
              </h2>
            </motion.div>

            <div className="mt-8 grid gap-6 lg:grid-cols-12">
              <motion.div
                {...reveal(0.1)}
                className={cn(
                  themedCard,
                  "hidden p-8 sm:block lg:sticky lg:top-28 lg:col-span-5 lg:self-start"
                )}
              >
                <OfficeMap
                  activeState={activeState}
                  onHoverState={setActiveState}
                />
                <p className="m-0 mt-4 text-sm text-muted-foreground">
                  Hover over an office to find it on the map.
                </p>
              </motion.div>

              <ul className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:col-span-7">
                {offices.map((office) => (
                  <li key={office.name}>
                    <OfficeCard
                      office={office}
                      now={now}
                      highlighted={
                        !!activeState && officeMapState(office) === activeState
                      }
                      onHoverState={setActiveState}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {payment && <PaymentCard block={payment} />}
        </div>
      </HomeThemeShell>
    </MotionConfig>
  );
};

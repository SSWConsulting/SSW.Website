"use client";

import { componentRenderer } from "@/components/blocks/mdxComponentRenderer";
import { V3Globe } from "@/components/blocks/v3/globe/globe";
import RippleButton from "@/components/button/rippleButtonV2";
import { BOOKING_CTA } from "@/components/button/templateButton.constants";
import { HomeThemeShell } from "@/components/layout/homeTheme";
import { sidebarPageContainer } from "@/components/layout/stickySidebar";
import Popup from "@/components/popup/popup";
import { SESSION_STORAGE_KEYS } from "@/components/util/constants";
import {
  isOfficeOpen,
  officeAddressLines,
  officeTimeZone,
  telHref,
  type Office,
} from "@/helpers/offices";
import { splitPaymentFooter } from "@/helpers/payments";
import { cn } from "@/lib/utils";
import { removeExtension } from "@/services/client/utils.service";
import { Breadcrumbs } from "app/components/breadcrumb";
import dayjs from "dayjs";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";
import { MotionConfig, motion } from "framer-motion";
import { useEffect, useState } from "react";
import Jotform from "react-jotform";
import {
  FiCalendar,
  FiClock,
  FiCreditCard,
  FiMapPin,
  FiPhone,
  FiShield,
} from "react-icons/fi";
import { HiOutlineBuildingLibrary } from "react-icons/hi2";
import { SiAmericanexpress, SiDinersclub, SiVisa } from "react-icons/si";
import { tinaField } from "tinacms/dist/react";
import { TinaMarkdown, type TinaMarkdownContent } from "tinacms/dist/rich-text";
import { useSessionStorage } from "usehooks-ts";
import globals from "../../content/global/index.json";
import homePage from "../../content/pagesv2/home.json";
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

const offices: Office[] = globals.homePageOfficeList;
const headOffice =
  offices.find((office) => office.addressLocality === "Sydney") ?? offices[0];

// The home page's "SSW around the globe" block, reused so the offices are kept
// in one place. Its booking button is dropped (the hero already has one), and
// so is its grey band, so it sits on this page's background.
const homeGlobe = homePage.blocks.find(
  (block) => block._template === "v3Globe"
);
const globeData = homeGlobe && {
  ...homeGlobe,
  background: undefined,
  buttons: [],
};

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

const PAYMENT_ROWS = [
  ["bankName", "Bank name"],
  ["accountName", "Account name"],
  ["bsbNumber", "BSB number"],
  ["accountNumber", "Account number"],
  ["swiftNumber", "SWIFT number"],
  ["abn", "ABN"],
  ["acn", "ACN"],
] as const;

// Mastercard's mark: two overlapping circles, red and yellow, with an orange
// overlap. Drawn here because the icon sets only have a one-colour version.
const MastercardMark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 32 20" className={className} aria-hidden>
    <circle cx="10" cy="10" r="10" fill="#EB001B" />
    <circle cx="22" cy="10" r="10" fill="#F79E1B" />
    <path d="M16 2a10 10 0 0 1 0 16a10 10 0 0 1 0-16z" fill="#FF5F00" />
  </svg>
);

// The card networks the payment block's footer says are accepted, as
// acceptance marks in each brand's own colours on a white tile.
const PAYMENT_NETWORKS = [
  {
    name: "Visa",
    logo: <SiVisa aria-hidden color="#1A1F71" className="size-12" />,
  },
  {
    name: "Mastercard",
    logo: <MastercardMark className="h-6 w-9" />,
  },
  {
    name: "American Express",
    logo: <SiAmericanexpress aria-hidden color="#2E77BC" className="size-9" />,
  },
  {
    name: "Diners Club",
    logo: <SiDinersclub aria-hidden color="#004C97" className="size-7" />,
  },
] as const;

const AcceptedCards = () => (
  <ul
    aria-label="Accepted cards"
    className="m-0 mt-5 flex list-none flex-wrap gap-2 p-0"
  >
    {PAYMENT_NETWORKS.map((network) => (
      <li
        key={network.name}
        title={network.name}
        className="flex h-11 w-14 items-center justify-center overflow-hidden rounded-md border-0.75 border-stroke-weak bg-white shadow-sm dark:border-transparent"
      >
        {network.logo}
        <span className="sr-only">{network.name}</span>
      </li>
    ))}
  </ul>
);

const PaymentPanel = ({
  icon: Icon,
  title,
  content,
  className,
  tinaFieldName,
  children,
}: {
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  title: string;
  content: TinaMarkdownContent | null;
  className?: string;
  tinaFieldName?: string;
  children?: React.ReactNode;
}) => (
  <div className={cn(themedCard, "p-6", className)}>
    <div className="flex items-center gap-3">
      <span className="inline-flex size-10 flex-none items-center justify-center rounded-full bg-brand-subtle text-brand">
        <Icon aria-hidden className="size-5" />
      </span>
      <h3 className="m-0 whitespace-nowrap p-0 text-lg font-semibold tracking-tight text-foreground">
        {title}
      </h3>
    </div>
    {content && (
      <div
        className={cn(
          themedProse,
          "mt-4 text-sm leading-relaxed prose-p:my-0 prose-p:mt-2 first:prose-p:mt-0"
        )}
        data-tina-field={tinaFieldName}
      >
        <TinaMarkdown content={content} components={componentRenderer} />
      </div>
    )}
    {children}
  </div>
);

const PaymentSection = ({ block }) => {
  const payments = !block.hidePayments && block.payments;
  const sections = splitPaymentFooter(block.footer);
  const footerField = tinaField(block, "footer");

  return (
    <motion.section {...reveal()} aria-labelledby="payment-heading">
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
          className="m-0 mt-3 text-muted-foreground"
          data-tina-field={tinaField(block, "subTitle")}
        >
          {block.subTitle}
        </p>
      )}

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <PaymentPanel
          icon={FiCreditCard}
          title="Card payments"
          content={sections.card}
          tinaFieldName={footerField}
        >
          <AcceptedCards />
        </PaymentPanel>

        <PaymentPanel
          icon={HiOutlineBuildingLibrary}
          title="Direct deposit"
          content={sections.bankTransfer}
          tinaFieldName={footerField}
        >
          {payments && (
            <dl className="m-0 mt-4 grid grid-cols-2 gap-x-4 gap-y-2 border-t-0.75 border-stroke-weak pt-4 text-sm dark:border-hairline">
              {PAYMENT_ROWS.filter(([key]) => payments[key]).map(
                ([key, label]) => (
                  <div key={key}>
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd
                      className="m-0 font-semibold text-foreground"
                      data-tina-field={tinaField(payments, key)}
                    >
                      {payments[key]}
                    </dd>
                  </div>
                )
              )}
            </dl>
          )}
        </PaymentPanel>

        <PaymentPanel
          icon={FiShield}
          title="Stay safe"
          content={sections.safety}
          tinaFieldName={footerField}
        />
      </div>
    </motion.section>
  );
};

export const ContactIndex = ({ company, relativePath }) => {
  const now = useNow();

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

          {globeData && (
            <V3Globe
              data={globeData}
              containerClassName="max-w-none px-0 sm:px-0"
            />
          )}

          {payment && <PaymentSection block={payment} />}
        </div>
      </HomeThemeShell>
    </MotionConfig>
  );
};

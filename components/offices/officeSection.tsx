import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export const OFFICE_SECTIONS = {
  about: "about",
  directions: "directions",
  tour: "tour",
  photos: "photos",
} as const;

// Shared card chrome for the office template, matching the product sidebar and
// clients closing cards: white in light mode, near-black in dark.
export const officeCard =
  "rounded-card border-0.75 border-stroke-weak bg-white p-6 shadow-sm dark:border-hairline dark:bg-sswCard";

type OfficeSectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
  className?: string;
};

// A titled block of the main column: red eyebrow, large heading, then content.
// scroll-mt clears the sticky header when the sidebar's "On this page" links
// jump here.
export const OfficeSection = ({
  id,
  eyebrow,
  title,
  children,
  className,
}: OfficeSectionProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-heading`}
    className={cn("scroll-mt-28", className)}
  >
    <p className="m-0 text-xs font-semibold uppercase tracking-widest text-brand">
      {eyebrow}
    </p>
    <h2
      id={`${id}-heading`}
      // m-0 p-0: styles.css gives every h2 its own margins.
      className="m-0 mt-3 p-0 text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl"
    >
      {title}
    </h2>
    <div className="mt-8">{children}</div>
  </section>
);

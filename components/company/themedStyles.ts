import type { MotionProps } from "framer-motion";

// Shared by the themed company pages (testimonials, contact us).

export const eyebrow =
  "m-0 text-xs font-semibold uppercase tracking-widest text-brand";

export const secondaryCtaClassName =
  "inline-block border-stroke-weak text-base font-semibold text-foreground hover:border-brand hover:bg-card-hover hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:border-hairline dark:hover:border-brand";

export const themedCard =
  "rounded-card border-0.75 border-stroke-weak bg-card dark:border-hairline";

// Fades a section up the first time it scrolls into view, after `delay`.
export const reveal = (delay = 0): MotionProps => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -10% 0px" },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

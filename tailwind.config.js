import headlessuiPlugin from "@headlessui/tailwindcss";
import typographyPlugin from "@tailwindcss/typography";
import colors from "tailwindcss/colors";
import plugin from "tailwindcss/plugin";

import { platform } from "./lib/platform.js";

// eslint-disable-next-line import/no-anonymous-default-export
export default {
  mode: "jit",
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "node_modules/ssw.megamenu/dist/**/*.{js,cjs}",
  ],
  safelist: [...platform.map((p) => `bg-platform-${p.name}`)],
  // This needs to be set to `class` or it will use OS settings https://tailwindcss.com/docs/dark-mode#toggling-dark-mode-manually
  darkMode: "selector",
  theme: {
    listStyleType: {
      disc: "disc",
      decimal: "decimal",
      square: "square",
      roman: "upper-roman",
      none: "none",
    },
    borderWidth: {
      DEFAULT: "3px",
      0: "0",
      0.5: "0.5px",
      0.75: "0.75px",
      1: "1px",
      1.5: "1.5px",
      2: "2px",
      3: "3px",
      4: "4px",
      8: "8px",
    },
    extend: {
      borderRadius: {
        control: "0.375rem",
        utility: "0.5rem",
        card: "1rem",
        feature: "2.8125rem",
      },
      aspectRatio: {
        "4/3": "4 / 3",
        "14/9": "14 / 9",
        "office-banner": "2280 / 820",
        // Portrait video, such as the TikTok embed player.
        "9/16": "9 / 16",
      },
      objectPosition: {
        // A little left of center, for cropping wide photos.
        "left-of-center": "38% 50%",
      },
      scale: {
        165: "1.65",
      },
      transitionProperty: {
        width: "width",
      },
      backgroundSize: {
        dots: "20px 20px",
      },
      // Enable `aria-invalid:` variants used by the SSW Input (shadcn registry).
      aria: {
        invalid: 'invalid="true"',
      },
      ringWidth: {
        3: "3px",
      },
      // Tailwind's default ring is blue-500. A ring with no colour of its own
      // falls back to the Design System's --ring (brand red) instead.
      ringColor: ({ theme }) => ({
        DEFAULT: theme("colors.sswRed"),
      }),
      textUnderlineOffset: {
        3: "3px",
      },
      outlineWidth: {
        "-1.5": "1.5px",
      },
      outlineOffset: {
        "-1.5": "-1.5px",
      },
      gridTemplateRows: {
        // Testimonial: the top row absorbs the slack; the arrows sit below.
        testimonial: "1fr auto",
        12: "repeat(12, minmax(min-content, 0fr))",
      },
      gridTemplateColumns: {
        // Sticky-sidebar + fluid-content layout (/consulting and /events).
        sidebar: "minmax(300px, 26%) minmax(0, 1fr)",
        "sidebar-narrow": "minmax(260px, 30%) minmax(0, 1fr)",
        // Hero banner: fluid text column beside a speaker column that hugs.
        "hero-speakers": "1fr auto",
        // Testimonial: quote column beside the author's portrait.
        testimonial: "minmax(0, 1fr) auto",
        // Testimonial, case study layout: the homepage case study card's
        // width beside the headline and quote.
        "testimonial-case-study": "22rem minmax(0, 1fr)",
      },
      backgroundPosition: {
        "right-bottom-4": "right 1rem bottom 1rem",
      },
      content: {
        bread: "'>'",
      },
      textDecoration: ["active"],
      opacity: {
        7: ".075",
        // ssw.megamenu's Design System ghost-button hover (8%) and pressed (12%)
        // tints. The menu's classes are compiled by this config, so the steps
        // have to exist here too.
        8: ".08",
        12: ".12",
        15: ".15",
      },
      zIndex: {
        1: 1,
        2: 2,
        15: "15",
        25: "25",
        videoThumbnail: 11,
        1000: "1000",
      },
      height: {
        22: "5.5rem",
        26: "6.5rem",
        62: "15.5rem",
        97: "24.25rem",
        102: "25.5rem",
        112: "28rem",
        172: "43rem",
      },
      width: {
        modal: "calc(100% - 2.4rem)",
        88: "22rem",
        90: "22.5rem",
        104: "26rem",
      },
      minHeight: {
        "sidebar-card": "200px",
        4: "1rem",
        8: "2rem",
        12: "3rem",
        16: "4rem",
        20: "5rem",
        24: "6rem",
        28: "7rem",
        70: "17.5rem",
        96: "24rem",
        158: "39.5rem",
        1025: "410px",
        "800px": "800px",
        "1/2": "50%",
        "1/3": "33.333333%",
        "2/3": "66.666667%",
        "1/4": "25%",
        "2/4": "50%",
        "3/4": "75%",
        "1/5": "20%",
        "2/5": "40%",
        "3/5": "60%",
        "4/5": "80%",
        "1/6": "16.666667%",
        "2/6": "33.333333%",
        "3/6": "50%",
        "4/6": "66.666667%",
        "5/6": "83.333333%",
        "screen-1/2": "50vh",
        "screen-1/3": "33.333333vh",
        "screen-2/3": "66.666667vh",
        "screen-1/4": "25vh",
        "screen-2/4": "50vh",
        "screen-3/4": "75vh",
        "screen-1/5": "20vh",
        "screen-2/5": "40vh",
        "screen-3/5": "60vh",
        "screen-4/5": "80vh",
        "screen-1/6": "16.666667vh",
        "screen-2/6": "33.333333vh",
        "screen-3/6": "50vh",
        "screen-4/6": "66.666667vh",
        "screen-5/6": "83.333333vh",
      },
      maxHeight: {
        dialog: "85vh",
      },
      minWidth: {
        "dropdown-trigger": "var(--radix-dropdown-menu-trigger-width)",
      },
      maxWidth: {
        media: "420px",
        "sidebar-card": "300px",
        // Width of the TikTok embed player, as its oEmbed API returns it.
        tiktok: "325px",
        "8xl": "83rem",
        "9xl": "86rem",
        "1/2": "50%",
        "1/3": "33.333333%",
        "2/3": "66.666667%",
        "1/4": "25%",
        "2/4": "50%",
        "3/4": "75%",
        "1/5": "20%",
        "2/5": "40%",
        "3/5": "60%",
        "4/5": "80%",
        "1/6": "16.666667%",
        "2/6": "33.333333%",
        "3/6": "50%",
        "4/6": "66.666667%",
        "5/6": "83.333333%",
      },
      spacing: {
        0.25: "0.0625rem",
        0.75: "0.1875rem",
        descender: "0.12em",
        // Gutter above the sticky /consulting sidebar. The site header is not
        // sticky, so this is breathing room, not clearance.
        headerOffset: "104px",
        15: "60px",
        17: "4.25rem",
        25: "100px",
        70: "17.5rem",
        128: "32rem",
        150: "40rem",
        liveStream: "75px",
      },
      padding: {
        "9/16": "56.25%",
      },
      zIndexStack: [
        "base",
        "bgVideo",
        "videoMask",
        "content",
        "badge",
        "tooltip",
      ], // ordered by z-index ascendant
      fontFamily: {
        sans: [
          "var(--inter-font)",
          "Helvetica Neue",
          "Helvetica",
          "sans-serif",
        ],
        helvetica: ["Helvetica Neue", "Helvetica", "sans-serif"],
        body: [
          "var(--inter-font)",
          "Helvetica Neue",
          "Helvetica",
          "sans-serif",
        ],
      },
      fontSize: {
        xxs: ["0.65rem", { lineHeight: "1rem" }],
        // Case study card titles (V3 Featured Products, case study testimonials).
        "card-title": "22px",
      },
      animation: {
        "more-bounce": "more-bounce 2s infinite",
        "badge-bounce-up":
          "badge-bounce-up var(--animate-duration, 3s) infinite",
        "badge-bounce-down":
          "badge-bounce-down var(--animate-duration, 3s) infinite",
        ripple: "ripple-out 0.75s",
        "ripple-pseudo": "ripple-out-pseudo 0.75s",
        rippling: "rippling 0.6s ease-out",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        marquee: "marquee 20s linear infinite",
        "marquee-vertical": "marquee-vertical 20s linear infinite",
        "slight-pulse": "slight-pulse 2s ease-in-out infinite",
        // Plays from first paint, so server-rendered heroes need no JS to show.
        "rise-in": "rise-in 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
      keyframes: {
        "rise-in": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slight-pulse": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.85" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        rippling: {
          "0%": {
            opacity: "1",
          },
          "100%": {
            transform: "scale(2)",
            opacity: "0",
          },
        },
        "more-bounce": {
          "0%, 20%, 50%, 80%, 100%": { transform: "translateY(0)" },
          "40%": { transform: "translateY(-30px)" },
          "60%": { transform: "translateY(-15px)" },
        },
        "badge-bounce-up": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "badge-bounce-down": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(10px)" },
        },
        "ripple-out": {
          "0%": { width: "0%" },
          "100%": { width: "100%" },
        },
        "ripple-out-pseudo": {
          "0%": { background: "rgba(0, 0, 0, 0.25)" },
          "100%": { background: "transparent" },
        },
        marquee: {
          from: { transform: "translateX(50%)" },
          to: { transform: "translateX(calc(-50% - var(--gap)))" },
        },
        "marquee-vertical": {
          from: { transform: "translateY(0)" },
          to: { transform: "translateY(calc(-100% - var(--gap)))" },
        },
      },
      colors: {
        teal: colors.cyan,
        green: colors.emerald,
        red: {
          ...colors.rose,
          550: "#dc3545",
        },
        gray: {
          25: "#e9e9e9",
          50: "#f9f9f9",
          75: "#f5f5f5",
          100: "#f2f2f2",
          125: "#eeeeee",
          200: "#dfdfdf",
          300: "#cccccc",
          400: "#a6a6a6",
          450: "#9e9e9e",
          500: "#808080",
          600: "#737373",
          650: "#666666",
          700: "#606060",
          800: "#414141",
          900: "#333333",
          950: "#222222",
        },
        platform: platform.reduce(
          (acc, c) => ({ ...acc, [c.name]: c.color }),
          {}
        ),
        ...platform.reduce((acc, c) => ({ ...acc, [c.name]: c.color }), {}),
        social: {
          phone: "#b31217",
          youtube: "#b31217",
          linkedin: "#0077b5",
          facebook: "#3b5998",
          xtwitter: "#000",
          bluesky: "#1083fe",
          threads: "#000",
          tiktok: "#000",
          github: "#fff",
          meetup: "#f05664",
        },
        sswRed: "#cc4141",
        sswDarkRed: "#8e2c2c",
        sswBlack: "#333333",
        sswDarkGray: "#090909",
        sswBorder: "#212121",
        // Dark-only literal. Not aliased to var(--card): several blocks use
        // `bg-sswCard` unprefixed, which would pick up the light --card.
        sswCard: "#0d0d0d",
        // SSW design-system tokens (from ssw-tokens via shadcn registry), mapped
        // to the CSS variables added to styles.css so v3 generates the utilities
        // the SSW Input component relies on.
        background: "var(--background-base)",
        foreground: "var(--text-strong)",
        "muted-foreground": "var(--text-weak)",
        input: "var(--input)",
        ring: "var(--ring)",
        destructive: "var(--destructive)",
        "stroke-strong": "var(--stroke-strong)",
        "stroke-weak": "var(--stroke-weak)",
        hairline: "var(--hairline)",
        card: "var(--card)",
        "card-hover": "var(--card-hover)",
        brand: "var(--text-brand)",
        "brand-subtle":
          "color-mix(in srgb, var(--text-brand) 16%, transparent)",
        // TinaCMS brand colours, namespaced to stay separate from the SSW
        // palette above. Contrast measurements are in styles.css.
        "brand-tina-field": "var(--brand-tina-field)",
        "brand-tina-field-hover": "var(--brand-tina-field-hover)",
        azure: "#007fff",
        ssw: {
          red: {
            DEFAULT: "#cc4141",
            light: "#d26e6e",
          },
          darkRed: "#8e2c2c",
          black: "#333333",
          gray: { DEFAULT: "#797979", dark: "#666666", light: "#AAAAAA" },
          // ssw.megamenu names this same red `ssw-light-red` (its search button
          // and dark-mode link hovers). The menu's classes are compiled by this
          // config, so the name has to exist here too.
          light: { red: "#d26e6e" },
        },
        aspect: {
          carousel: "1080/388",
        },
      },
      typography: (theme) => ({
        DEFAULT: {
          css: {
            color: theme("colors.sswBlack"),
            h1: {
              "> strong": {
                color: theme("colors.sswRed"),
              },
              fontWeight: "500",
            },
            h2: {
              fontWeight: "500",
              color: theme("colors.sswRed"),
            },
            h3: {
              fontWeight: "500",
            },
            h4: {
              fontWeight: "500",
            },
            hr: {
              marginTop: "1em",
              marginBottom: "1.5em",
            },
            a: {
              textDecorationColor: theme("color.ssw.gray.light"),
              textDecorationThickness: "1px",
            },
            ul: {
              listStyleType: "square",
            },
            // The plugin ships its own cool, blue-tinted greys (links, bold and
            // h1/h3/h4 were #111827). Map every prose colour to Design System
            // tokens: text to Secondary, quieter text to muted-foreground, rules
            // and borders to border/input.
            "--tw-prose-body": theme("colors.sswBlack"),
            "--tw-prose-headings": theme("colors.sswBlack"),
            "--tw-prose-lead": "rgba(0, 0, 0, 0.6)",
            "--tw-prose-links": theme("colors.sswBlack"),
            "--tw-prose-bold": theme("colors.sswBlack"),
            "--tw-prose-counters": "rgba(0, 0, 0, 0.6)",
            "--tw-prose-bullets": "var(--tw-prose-body)",
            "--tw-prose-hr": "rgba(0, 0, 0, 0.1)",
            "--tw-prose-quotes": theme("colors.sswBlack"),
            "--tw-prose-quote-borders": "rgba(0, 0, 0, 0.1)",
            "--tw-prose-captions": "rgba(0, 0, 0, 0.6)",
            "--tw-prose-kbd": theme("colors.sswBlack"),
            "--tw-prose-kbd-shadows": "0 0 0",
            "--tw-prose-code": theme("colors.sswBlack"),
            "--tw-prose-pre-code": theme("colors.gray.700"),
            "--tw-prose-pre-bg": theme("colors.gray.100"),
            "--tw-prose-th-borders": "rgba(0, 0, 0, 0.2)",
            "--tw-prose-td-borders": "rgba(0, 0, 0, 0.1)",
            // prose-invert, with the Design System's dark tokens
            "--tw-prose-invert-body": "#ffffff",
            "--tw-prose-invert-headings": "#ffffff",
            "--tw-prose-invert-lead": "rgba(255, 255, 255, 0.78)",
            "--tw-prose-invert-links": "#ffffff",
            "--tw-prose-invert-bold": "#ffffff",
            "--tw-prose-invert-counters": "rgba(255, 255, 255, 0.78)",
            "--tw-prose-invert-bullets": "rgba(255, 255, 255, 0.78)",
            "--tw-prose-invert-hr": "rgba(255, 255, 255, 0.12)",
            "--tw-prose-invert-quotes": "#ffffff",
            "--tw-prose-invert-quote-borders": "rgba(255, 255, 255, 0.12)",
            "--tw-prose-invert-captions": "rgba(255, 255, 255, 0.78)",
            "--tw-prose-invert-kbd": "#ffffff",
            "--tw-prose-invert-kbd-shadows": "255 255 255",
            "--tw-prose-invert-code": "#ffffff",
            "--tw-prose-invert-pre-code": "rgba(255, 255, 255, 0.78)",
            "--tw-prose-invert-pre-bg": "rgba(0, 0, 0, 0.5)",
            "--tw-prose-invert-th-borders": "rgba(255, 255, 255, 0.2)",
            "--tw-prose-invert-td-borders": "rgba(255, 255, 255, 0.12)",
          },
        },
        dark: {
          css: {
            h1: {
              "> strong": {
                color: theme("colors.sswRed"),
              },
            },
            ul: {
              listStyleType: "square",
            },
            "p, ul": {
              paddingTop: "0.5em",
              paddingBottom: "0.6em",
              fontWeight: theme("fontWeight.light"),
              fontSize: "1.125rem",
            },
            "ul > li": {
              display: "list-item",
              margin: "1.5rem 0",
              listStyle: "inside",
              listStyleType: "square",
              "> div": {
                display: "inline",
              },
            },
            "ol > li": {
              display: "list-item",
              margin: "2rem 0",
              listStyle: "inside",
              listStyleType: "decimal",
              "> div": {
                display: "inline",
              },
            },
          },
        },
        opportunity: {
          css: {
            "ul > li > *:last-child": {
              marginBottom: "0",
              marginTop: "0",
            },
          },
        },
      }),
      backgroundImage: {
        "dot-grid":
          "radial-gradient(circle, var(--dot-color) 1px, transparent 1px)",
        "red-glow-tl":
          "radial-gradient(circle at top left, rgba(204,65,65,0.15), transparent 35%)",
        "red-glow-r":
          "radial-gradient(circle at 78% 50%, rgba(204,65,65,0.15), transparent 25%)",
        // Bleed variants: the layer is grown 10rem past the block top and bottom,
        // so the top-left glow is anchored 10rem down to keep its centre on the
        // block's corner, and both stops shrink to offset the taller gradient box.
        "red-glow-tl-bleed":
          "radial-gradient(circle at left 10rem, rgba(204,65,65,0.15), transparent 30%)",
        "red-glow-r-bleed":
          "radial-gradient(circle at 78% 50%, rgba(204,65,65,0.15), transparent 23%)",
        // Sunken page background with a red glow bleeding in from the top-right.
        // The flat colour is baked in as a second layer (rather than pairing this
        // with a `bg-*` colour utility) so `cn()`/tailwind-merge can't treat the
        // two as conflicting `bg-*` classes and drop one.
        "sunken-glow":
          "radial-gradient(1200px 450px at 100% -10%, rgba(227,72,65,0.1), transparent 70%), linear-gradient(180deg, var(--background-sunken), var(--background-sunken))",
        // Translucent wash of the page background, for scrims over sunken pages.
        "sunken-scrim":
          "linear-gradient(180deg, color-mix(in srgb, var(--background-sunken) 90%, transparent), color-mix(in srgb, var(--background-sunken) 98%, transparent))",
        "red-radial": "radial-gradient(circle, #cc4141, transparent 70%)",
        // Sits behind the hero banner's speaker cut-outs, sampled from the design.
        "speaker-radial": "radial-gradient(circle, #e45655 0%, #6e2a29 100%)",
        done: "url('/images/icons/done.png')",
        "arrow-right": "url('/images/icons/arrow-right.png')",
        "live-banner-wait":
          "url('/images/Newsletters/LiveStreambanner-Wait.png')",
        "live-banner-live":
          "url('/images/Newsletters/LiveStreambanner-air.gif')",
        "card-video": "url('/images/icons/video-icon.svg')",
        "card-blog": "url('/images/icons/blog-post.svg')",
        benefits: "url('/consulting/mvc-benefits-bg.webp')",
        "video-mask": "url('/images/video-mask.webp')",
        polygons: "url('/images/background/polygonBackground.png')",
        subscribeBackground: "url('/images/thumbs/subscribeBackground.png')",
        arcBackground: "url('/images/background/arcBackground.png')",
        waveBackground: "url('/images/background/waveBackground.svg')",
        errorPage:
          "linear-gradient(#ffffff, transparent 75%), url(/images/404/broken-chain.png)",
        glass:
          "linear-gradient(152.97deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0) 100%)",
        "social-instagram":
          "radial-gradient(93.01% 100.01% at 26% 100%, #FF9F4B 3.72%, #FF543E 55.93%, #E44674 100%)",
      },
    },
  },
  variants: {
    // extend: { typography: ["tint", "dark", "primary"] },
  },
  plugins: [
    typographyPlugin,
    headlessuiPlugin({ prefix: "ui" }),

    // Use flex-basis with gap
    plugin(function ({ matchUtilities, theme }) {
      const values = {};
      Object.entries(theme("flexBasis")).forEach(([basis, basisValue]) => {
        Object.entries(theme("gap")).forEach(([gap, gapValue]) => {
          values[`${basis}-${gap}`] = `${basisValue} ${gapValue}`;
        });
      });

      matchUtilities(
        {
          basis_gap: (value) => ({
            flexBasis: `calc(${value.split(" ")[0]} - ${value.split(" ")[1]})`,
          }),
        },
        {
          values: values,
        }
      );
    }),

    // taken from https://github.com/tailwindlabs/tailwindcss/discussions/2156#discussioncomment-1283105
    plugin(function ({ addVariant, e }) {
      addVariant("not-first", ({ modifySelectors, separator }) => {
        modifySelectors(({ className }) => {
          return `.${e(`not-first${separator}${className}`)}:not(:first-child)`;
        });
      });
    }),

    plugin(function ({ addVariant }) {
      const alias_list = Object.entries({
        ">": ["children", "child"],
        " ": ["heir", "descendant"],
        "~": ["sibling", "twin"],
      });

      // list of elements from https://developer.mozilla.org/en-US/docs/Web/HTML/Element
      const elements = [
        // general selector
        "",

        // content
        "address",
        "article",
        "aside",
        "footer",
        "header",
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "h6",
        "main",
        "nav",
        "section",

        // Text content
        "blockquote",
        "dd",
        "div",
        "dl",
        "dt",
        "figcaption",
        "figure",
        "hr",
        "li",
        "menu",
        "ol",
        "p",
        "pre",
        "ul",

        // Inline text semantics
        "a",
        "abbr",
        "b",
        "bdi",
        "bdo",
        "br",
        "cite",
        "code",
        "data",
        "dfn",
        "em",
        "i",
        "kbd",
        "mark",
        "q",
        "rp",
        "rt",
        "ruby",
        "s",
        "samp",
        "small",
        "span",
        "strong",
        "sub",
        "sup",
        "time",
        "u",
        "var",
        "wbr",

        // Image and multimedia
        "area",
        "audio",
        "img",
        "map",
        "track",
        "video",

        // Embedded content
        "embed",
        "iframe",
        "object",
        "param",
        "picture",
        "portal",
        "source",

        // SVG and MathML
        "svg",
        "math",

        // Tables
        "table",
        "thead",
        "tbody",
        "tr",
        "th",
        "td",
      ];

      let variants = elements.flatMap((element) =>
        alias_list.flatMap(([selector, aliases]) =>
          aliases.map((alias) => {
            // eg. element == 'div', selector == ':where(&) >' alias == 'child'

            const variant = alias + (element ? `-${element}` : "");
            const base = `:where(&) ${selector} ${element}:where(:not(.not-${variant}))`;
            const added = {
              "~": `:where(&:not(.not-${variant}))`,
              " ": `:where(&) ${selector} :where(:not(.not-${variant})) ${element}`,
            }[selector];

            return [variant, added ? [base, added] : base];
          })
        )
      );

      variants.forEach((v) => addVariant(...v));
    }),

    plugin(function ({ matchUtilities, theme }) {
      matchUtilities(
        {
          z: (value) => ({
            zIndex: value,
          }),
        },
        {
          values: Object.keys(theme("zIndexStack")).reduce((ret, key) => {
            ret[theme("zIndexStack")[key]] = key;
            return ret;
          }, {}),
        }
      );
    }),
  ],
};

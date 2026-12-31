"use client";

import classNames from "classnames";
import { usePathname } from "next/navigation";
import { MegaMenuLayout } from "ssw.megamenu";
import { useHeaderAppearance } from "@/app/components/header-appearance";
import { CustomLink } from "../customLink";
import { HomeNavActions } from "../layout/homeNavActions";
import {
  HomeThemePrePaint,
  isThemedRoute,
  useHomeTheme,
} from "../layout/homeTheme";

export function MegaMenuWrapper(props) {
  const pathName = usePathname();
  const { isDark } = useHomeTheme();
  const { mobile } = useHeaderAppearance();

  // Every route gets the same v3 menu — including the HomeNavActions cluster
  // (search / region globe / Let's talk). Only THEMED_ROUTES additionally opt
  // into theming: the dark toggle and the `.dark` scope below, whose token
  // utilities (bg-background/text-foreground/border-hairline) flip via the CSS
  // variables under the `dark` class on this element.
  const isThemed = isThemedRoute(pathName);

  return (
    <div
      suppressHydrationWarning
      className={classNames(
        isThemed &&
          "ssw-home-nav relative isolate text-foreground before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2 before:border-b-1 before:border-[var(--home-nav-border)] before:bg-[var(--home-nav-bg)] before:content-['']",
        // Between xl (1280) and 1360 the desktop nav's designed gutters leave the
        // "Let's talk" pill ~40px too wide; reclaim the side padding in just that
        // band so the ≥1360 (incl. the 1440 Figma) spacing stays untouched.
        isThemed && "xl:-mx-6 min-[1360px]:mx-0",
        // `.dark` is applied by React (seeded) and, before hydration, by the
        // co-located pre-paint script; the nav bar colours flip via CSS vars.
        isThemed && isDark && "dark"
      )}
    >
      {isThemed && <HomeThemePrePaint />}
      <MegaMenuLayout
        hidePhone={
          pathName === "/company/contact-us" ||
          Boolean(mobile.hideContactButton)
        }
        // The HomeNavActions cluster carries its own region globe, so the
        // menu's built-in flag is off on every route (avoids a duplicate).
        isFlagVisible={false}
        menuBarItems={props.menu}
        // Keep the menu this build shipped with. By default the component also
        // fetches /api/get-megamenu, whose CDN copy can be days old, and shows
        // that instead.
        refreshMenu={false}
        rightSideActionsOverride={() => <HomeNavActions isThemed={isThemed} />}
        // The mobile menu is portaled outside this `.ssw-home-nav` scope, so
        // re-apply `dark` on it directly to keep the panel's dark tokens.
        mobileMenuClassName={isThemed && isDark ? "dark" : undefined}
        linkComponent={(props) => (
          <CustomLink
            {...props}
            className={classNames("unstyled", props.className)}
          />
        )}
      />
    </div>
  );
}

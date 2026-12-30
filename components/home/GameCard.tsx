"use client";

import { asset, href, type Locale } from "@/lib/site";
import { useOpenGame } from "../game/SheetProvider";

/** A link to the game's page that opens the sheet over the home page instead (new tab / no JS still get the page). */
export function GameLink({ slug, locale, className, children, ...rest }: { slug: string; locale: Locale } & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const open = useOpenGame();
  return (
    <a
      href={asset(href(locale, `/games/${slug}/`))}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        open(slug);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

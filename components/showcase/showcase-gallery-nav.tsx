"use client";

import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { getShowcaseNeighbors, type ShowcaseSequenceEntry } from "@/lib/styles/showcase-sequence";

/**
 * Floating prev/next gallery navigation for showcase pages.
 *
 * Mounted via app/styles/layout.tsx AND app/[locale]/styles/layout.tsx and
 * self-hides on non-showcase routes. A pager below the content on narrow
 * screens keeps the edges of maps and other touch controls reachable.
 * The server layout passes only [slug, label] pairs to the pager.
 *
 * Labels intentionally avoid leading "Back"/arrow glyphs and the anchors set
 * data-back-navigation="false" so the smart-back click interceptor in
 * lib/navigation/smart-back.ts never hijacks them. No global keyboard
 * bindings: several showcases (e.g. gallery-dark) use arrow keys for their
 * own lightboxes. z-40 keeps showcase-internal overlays (lightboxes, modals)
 * able to layer above the pager.
 */
export function ShowcaseGalleryNav({ sequence }: { sequence: readonly ShowcaseSequenceEntry[] }) {
  const pathname = usePathname();

  const match = pathname.match(/^\/(?:en\/|zh\/)?styles\/([^/]+)\/showcase\/?$/);
  if (!match) return null;

  const neighbors = getShowcaseNeighbors(match[1], sequence);
  if (!neighbors) return null;

  const [prevSlug, prevName] = neighbors.prev;
  const [nextSlug, nextName] = neighbors.next;

  // On desktop only, reveal the name on hover or keyboard focus.
  const buttonClass =
    "group flex min-h-11 items-center justify-center gap-2 text-sm font-medium md:size-11 md:rounded-full md:text-white/60 md:transition-colors md:duration-150 md:[filter:drop-shadow(0_1px_3px_rgba(0,0,0,0.9))] md:hover:bg-black/60 md:hover:text-white md:hover:backdrop-blur-md md:hover:[filter:none] md:focus-visible:bg-black/60 md:focus-visible:text-white md:focus-visible:ring-2 md:focus-visible:ring-white/70";
  const labelClass =
    "max-w-[32vw] truncate md:pointer-events-none md:absolute md:top-1/2 md:max-w-[11rem] md:-translate-y-1/2 md:rounded-full md:bg-black/80 md:px-3 md:py-1.5 md:text-xs md:text-white md:opacity-0 md:shadow-sm md:backdrop-blur-md md:transition-opacity md:duration-150 md:group-hover:opacity-100 md:group-focus-visible:opacity-100";

  return (
    <nav aria-label="Showcase gallery navigation" className="flex items-center justify-between bg-background px-4 py-2 text-foreground md:contents">
      <div className="md:fixed md:left-3 md:top-1/2 md:z-40 md:-translate-y-1/2">
        <LocalizedLink
          href={`/styles/${prevSlug}/showcase`}
          prefetch={false}
          aria-label={`Previous style: ${prevName}`}
          title={`Previous style: ${prevName}`}
          data-back-navigation="false"
          className={`${buttonClass} relative`}
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          <span className={`${labelClass} left-full md:ml-2`}>{prevName}</span>
        </LocalizedLink>
      </div>
      <div className="md:fixed md:right-3 md:top-1/2 md:z-40 md:-translate-y-1/2">
        <LocalizedLink
          href={`/styles/${nextSlug}/showcase`}
          prefetch={false}
          aria-label={`Next style: ${nextName}`}
          title={`Next style: ${nextName}`}
          data-back-navigation="false"
          className={`${buttonClass} relative`}
        >
          <span className={`${labelClass} right-full md:mr-2`}>{nextName}</span>
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </LocalizedLink>
      </div>
    </nav>
  );
}

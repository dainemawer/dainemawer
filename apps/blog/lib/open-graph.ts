import type { Metadata } from "next";
import { site } from "@/lib/site";

/**
 * Open Graph tags for a page that has no image of its own.
 *
 * Next replaces a parent's `openGraph` wholesale when a page sets its own
 * (it doesn't merge fields), so a page that only wanted to fix `og:url`
 * would otherwise lose the site-wide type, locale and image too. Without
 * this, pages inherited the root layout's `og:url` — the homepage — which
 * contradicts their canonical URL.
 *
 * `path` is site-relative (`/about`); `metadataBase` makes it absolute.
 */
export function pageOpenGraph(
  path: string,
  overrides: NonNullable<Metadata["openGraph"]> = {},
): Metadata["openGraph"] {
  return {
    type: "website",
    url: path,
    siteName: site.name,
    locale: "en_US",
    images: [
      // The root app/opengraph-image.tsx card, which a page's own
      // `openGraph` would otherwise drop.
      { url: "/opengraph-image", width: 1200, height: 630, alt: site.tagline },
    ],
    ...overrides,
  } as Metadata["openGraph"];
}

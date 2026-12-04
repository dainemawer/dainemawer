import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Figtree, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@/components/analytics";
import { CommandPaletteProvider } from "@/components/command-palette-context";
import { CommandPaletteMount } from "@/components/command-palette-mount";
import { InertWhenModalOpen } from "@/components/inert-when-modal-open";
import { JsonLd } from "@/components/json-ld";
import { SubscribeModalProvider } from "@/components/subscribe-modal-context";
import { SubscribeModalMount } from "@/components/subscribe-modal-mount";
import { getAllPosts } from "@/lib/posts";
import { organizationSchema, personSchema, websiteSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // The homepage uses the default; the bare name was too short to say
  // what the site is about in a results page.
  title: {
    default: `${site.name} — React Native, Next.js and AI engineering`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": `${site.url}/rss.xml`,
      "text/markdown": `${site.url}/index.md`,
    },
  },
  // og:title, og:description and og:image are filled in per-page by
  // Next (from `title`/`description` and the opengraph-image convention);
  // og:type and og:locale have no such fallback, so they're declared
  // here and inherited by every page that doesn't set its own openGraph.
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <JsonLd
          schema={[personSchema(), organizationSchema(), websiteSchema()]}
        />
        <Analytics />
        <VercelAnalytics />
        <CommandPaletteProvider>
          <SubscribeModalProvider>
            <InertWhenModalOpen>
              <a
                href="#content"
                className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-70 focus-visible:rounded-md focus-visible:bg-surface focus-visible:px-4 focus-visible:py-2 focus-visible:text-ink focus-visible:text-sm focus-visible:shadow-palette"
              >
                Skip to content
              </a>
              {children}
            </InertWhenModalOpen>
            <CommandPaletteMount posts={getAllPosts()} />
            <SubscribeModalMount />
          </SubscribeModalProvider>
        </CommandPaletteProvider>
      </body>
    </html>
  );
}

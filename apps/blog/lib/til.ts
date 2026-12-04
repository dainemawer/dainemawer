import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { cache } from "react";
import { toPlainText } from "@/lib/inline-markdown";

// A TIL is a short note, not an article: the frontmatter is just a title, a
// date and optional tags. None of the article furniture (dek, short answer,
// takeaways, FAQ) applies, which is what keeps writing one cheap.
export type Til = {
  slug: string;
  title: string;
  date: string; // ISO yyyy-mm-dd
  tags: string[];
  /** Optional shorter <title> when the headline runs past ~70 characters. */
  seoTitle?: string;
};

export type TilContent = {
  rawBody: string;
};

export const TIL_DESCRIPTION =
  "Short notes on things I learned this week — a problem, and the fix.";

const CONTENT_DIR = join(process.cwd(), "content/til");

// Re-read on every call rather than cached at module scope, for the same
// reason as lib/posts.ts: content/til isn't in the module graph, so a
// module-scope cache would never see an edit without a dev server restart.
function loadTils(): Til[] {
  return readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const { data } = matter(readFileSync(join(CONTENT_DIR, file), "utf-8"));
      return {
        slug,
        title: data.title as string,
        date: data.date as string,
        tags: (data.tags as string[]) ?? [],
        seoTitle: data.seoTitle as string | undefined,
      };
    })
    .toSorted((a, b) => (a.date < b.date ? 1 : -1));
}

export const getAllTils = cache((): Til[] => loadTils());

export const getTilBySlug = cache((slug: string): Til | undefined =>
  loadTils().find((til) => til.slug === slug),
);

export function getTilContent(slug: string): TilContent | undefined {
  let source: string;
  try {
    source = readFileSync(join(CONTENT_DIR, `${slug}.mdx`), "utf-8");
  } catch {
    return undefined;
  }
  return { rawBody: matter(source).content };
}

/**
 * The entries either side of `slug` in date order, so each TIL links to two
 * more and none is reachable only from the /til index.
 */
export function getAdjacentTils(slug: string): {
  newer?: Til;
  older?: Til;
} {
  const tils = getAllTils();
  const index = tils.findIndex((til) => til.slug === slug);
  if (index === -1) return {};
  return { newer: tils[index - 1], older: tils[index + 1] };
}

const DESCRIPTION_MIN = 110;
const DESCRIPTION_MAX = 160;

/**
 * A meta description from the note itself: its opening prose (code blocks,
 * headings and lists skipped), as plain text, kept within the 110–160
 * characters search engines show. A TIL has no dek to borrow, and the
 * title alone is too short to describe the page.
 */
export function tilDescription(til: Til, rawBody: string): string {
  const paragraphs = rawBody
    .replace(/```[\s\S]*?```/g, "")
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter((block) => block && !/^(#|[-*>|]|\d+\.|<|import )/.test(block))
    .map((block) => toPlainText(block).replace(/\s+/g, " "));

  let text = "";
  for (const paragraph of paragraphs) {
    text = text ? `${text} ${paragraph}` : paragraph;
    if (text.length >= DESCRIPTION_MIN) break;
  }
  if (text.length < DESCRIPTION_MIN) text = `${til.title}. ${text}`.trim();
  if (text.length <= DESCRIPTION_MAX) return text;
  return `${text.slice(0, DESCRIPTION_MAX - 1).replace(/\s+\S*$/, "")}…`;
}

/** Entries bucketed by year, newest year first — the shape the index renders. */
export function groupTilsByYear(tils: Til[]): { year: number; tils: Til[] }[] {
  const byYear = new Map<number, Til[]>();
  for (const til of tils) {
    const year = new Date(til.date).getUTCFullYear();
    byYear.set(year, [...(byYear.get(year) ?? []), til]);
  }
  return Array.from(byYear, ([year, entries]) => ({
    year,
    tils: entries,
  })).toSorted((a, b) => b.year - a.year);
}

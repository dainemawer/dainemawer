import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { Breadcrumb } from "@/components/breadcrumb";
import { DirectionalTransition } from "@/components/directional-transition";
import { JsonLd } from "@/components/json-ld";
import { KeepReading } from "@/components/keep-reading";
import { getMdxComponents } from "@/components/mdx-components";
import { MetaRow } from "@/components/meta-row";
import { PageShell } from "@/components/page-shell";
import { ReadingProgress } from "@/components/reading-progress";
import { ShareLinks } from "@/components/share-links";
import { SubscribeCta } from "@/components/subscribe-cta";
import { Toc } from "@/components/toc";
import { formatArticleDate } from "@/lib/format";
import { renderInlineText } from "@/lib/inline-markdown";
import { getPostContent } from "@/lib/mdx";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { getRelatedPosts } from "@/lib/related";
import { articleSchema, faqPageSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { getTopicBySlug } from "@/lib/topics";

const mdxOptions = {
  remarkPlugins: [remarkGfm],
  rehypePlugins: [rehypeSlug],
};

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(
  props: PageProps<"/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    // absolute: bypasses the "%s — Daine Mawer" template. Most titles are
    // already close to the SERP truncation point on their own; appending
    // the site name would push several of them past it.
    // `seoTitle`/`description` exist for when the headline or dek is the
    // wrong length for a results page; the page itself still shows both.
    title: { absolute: post.seoTitle ?? post.title },
    description: post.description ?? post.dek,
    alternates: {
      canonical: `/${slug}`,
      types: { "text/markdown": `/${slug}.md` },
    },
    // Overrides the site-wide `type: "website"` from app/layout.tsx.
    // og:title/og:description/og:image are still filled in from the
    // fields above and the opengraph-image convention.
    openGraph: {
      type: "article",
      url: `${site.url}/${slug}`,
      siteName: site.name,
      locale: "en_US",
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [site.url],
      tags: post.topics,
    },
  };
}

export default async function ArticlePage(props: PageProps<"/[slug]">) {
  const { slug } = await props.params;
  const post = getPostBySlug(slug);
  const content = getPostContent(slug);

  if (!post || !content) notFound();

  const published = formatArticleDate(post.date);
  const updated = post.updated ? formatArticleDate(post.updated) : undefined;
  const topic = post.topics[0] ? getTopicBySlug(post.topics[0]) : undefined;
  const related = getRelatedPosts(post, getAllPosts());

  return (
    <>
      {/* Rendered outside DirectionalTransition's ViewTransition boundary —
          fixed position content shouldn't slide with the page transition. */}
      <ReadingProgress />
      <DirectionalTransition vtKey={slug}>
        <JsonLd
          schema={
            content.faq.length > 0
              ? [articleSchema(post, content), faqPageSchema(content.faq)]
              : articleSchema(post, content)
          }
        />
        <PageShell
          sidebar={
            // One sticky unit so Share scrolls and pins together with the
            // ToC above it — sticky lives on this wrapper rather than on
            // Toc itself, since Toc is also used unstuck on /uses.
            <div className="flex flex-col gap-8 md:sticky md:top-10 md:self-start">
              <Toc
                heading="On this page"
                ariaLabel="On this page"
                items={content.toc}
              />
              <ShareLinks title={post.title} url={`${site.url}/${slug}`} />
            </div>
          }
        >
          <div className="mx-auto max-w-content">
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                ...(topic
                  ? [{ label: topic.name, href: `/topics/${topic.slug}` }]
                  : []),
              ]}
            />

            <h1 className="mt-4.5 text-3xl text-ink tracking-tight text-pretty">
              {post.title}
            </h1>
            <div className="mt-2 text-md text-muted text-pretty">
              {post.dek}
            </div>

            <div className="mt-5 flex flex-wrap items-baseline gap-x-2 text-sm text-muted">
              <Link
                href="/about"
                className="text-ink transition-opacity duration-140 ease-out hover:opacity-60 focus-visible:opacity-60"
              >
                {site.name}
              </Link>
              <span className="text-divider">|</span>
              <time dateTime={post.date}>
                {published.day} {published.month}{" "}
                <span className="text-faint">{published.year}</span>
              </time>
              {updated && (
                <>
                  <span className="text-divider">|</span>
                  <span>
                    Updated{" "}
                    <time dateTime={post.updated}>
                      {updated.day} {updated.month}{" "}
                      <span className="text-faint">{updated.year}</span>
                    </time>
                  </span>
                </>
              )}
              <span className="text-divider">|</span>
              <span>{post.readTime}</span>
              <span className="text-divider">|</span>
              <span>{post.wordCount.toLocaleString()} words</span>
            </div>

            <div className="mt-13">
              <MetaRow label="The short answer">
                <p className="text-md text-ink italic leading-relaxed text-pretty">
                  {renderInlineText(content.shortAnswer)}
                </p>
              </MetaRow>
            </div>

            <div className="mt-15 flex max-w-[68ch] flex-col gap-6.5 text-md text-ink leading-relaxed">
              <MDXRemote
                source={content.rawBody}
                components={getMdxComponents(slug)}
                options={{ mdxOptions }}
              />
            </div>

            {content.takeaways.length > 0 && (
              <div id="takeaways" className="mt-15 scroll-mt-10">
                <MetaRow label="Takeaways">
                  <ol className="flex list-decimal flex-col gap-3 pl-5.5 text-base text-ink leading-normal text-pretty">
                    {content.takeaways.map((takeaway) => (
                      <li key={takeaway.slice(0, 40)}>
                        {renderInlineText(takeaway)}
                      </li>
                    ))}
                  </ol>
                </MetaRow>
              </div>
            )}

            {content.faq.length > 0 && (
              <div id="faq" className="mt-12 scroll-mt-10">
                <MetaRow label="Questions">
                  <div className="flex flex-col border-divider border-t">
                    {content.faq.map((item) => (
                      <details
                        key={item.question}
                        className="group border-divider border-b"
                      >
                        <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-3.5 text-ink [&::-webkit-details-marker]:hidden">
                          <h3 className="text-base">
                            {renderInlineText(item.question)}
                          </h3>
                          <span
                            aria-hidden="true"
                            className="text-faint transition-transform duration-140 ease-out group-open:rotate-45"
                          >
                            +
                          </span>
                        </summary>
                        <p className="pb-4 text-base text-muted leading-normal text-pretty">
                          {renderInlineText(item.answer)}
                        </p>
                      </details>
                    ))}
                  </div>
                </MetaRow>
              </div>
            )}

            <div className="mt-20">
              <SubscribeCta postSlug={slug} />
            </div>

            <div className="mt-18">
              <KeepReading fromSlug={slug} posts={related} />
            </div>
          </div>
        </PageShell>
      </DirectionalTransition>
    </>
  );
}

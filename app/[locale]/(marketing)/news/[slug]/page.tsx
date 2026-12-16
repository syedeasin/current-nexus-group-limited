import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import Container from "@/components/layout/Container";
import DetailsHero from "@/components/sections/news/DetailsHero";
import PostNav from "@/components/sections/news/PostNav";
import CaseStudyDetail from "@/components/sections/news/CaseStudyDetail";
import { getAdjacentPosts, getAllSlugs, getOtherCaseStudies, getPostBySlug } from "@/lib/data/news";
import { postPublicUrl } from "@/lib/routes";
import { renderPostHtml } from "@/lib/sanitize-html";
import { siteConfig } from "@/site.config";
import { pageTitle } from "@/lib/seo";

/** Render posts published after build on demand instead of 404ing. */
export const dynamicParams = true;

export async function generateStaticParams() {
  return getAllSlugs();
}

/** Strip tags/whitespace so an HTML body can seed a meta description. */
function plainText(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Resolve a stored image path (or absolute URL) to an absolute URL for OG tags. */
function toAbsolute(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? siteConfig.url;
  return `${base}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getPostBySlug(slug, locale);

  if (!post) {
    return { title: "Post not found" };
  }

  const title = post.metaTitle || post.title;
  const description =
    post.metaDescription || post.excerpt || plainText(post.content).slice(0, 155);
  const canonical = post.canonicalUrl || postPublicUrl(locale, slug);
  const url = postPublicUrl(locale, slug);

  const imagePath = post.ogImage || post.coverImage;
  const images = imagePath
    ? [{ url: toAbsolute(imagePath), alt: post.coverImageAlt || post.title }]
    : undefined;

  return {
    title: pageTitle(title),
    description,
    alternates: { canonical },
    robots: post.noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "article",
      title,
      description,
      url,
      publishedTime: post.publishedAt,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images?.map((image) => image.url),
    },
  };
}

export default async function NewsDetailsPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = await getPostBySlug(slug, locale);
  if (!post) notFound();

  const [{ prev, next }, t] = await Promise.all([
    getAdjacentPosts(slug, locale),
    getTranslations("news"),
  ]);

  const postUrl = postPublicUrl(locale, slug);

  const isEvent = post.section === "EVENTS" && Boolean(post.eventStartDate);
  const articleJsonLd = isEvent
    ? {
        // Event pages describe the exhibition/meeting itself (eligible for
        // Google's event results), not the article about it.
        "@context": "https://schema.org",
        "@type": "Event",
        name: post.title,
        ...(post.excerpt ? { description: post.excerpt } : {}),
        ...(post.coverImage ? { image: [toAbsolute(post.coverImage)] } : {}),
        startDate: post.eventStartDate!.slice(0, 10),
        ...(post.eventEndDate ? { endDate: post.eventEndDate.slice(0, 10) } : {}),
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        ...(post.eventLocation ? { location: { "@type": "Place", name: post.eventLocation } } : {}),
        organizer: { "@type": "Organization", name: siteConfig.legalName, url: siteConfig.url },
        url: postUrl,
      }
    : {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.title,
        ...(post.coverImage ? { image: [toAbsolute(post.coverImage)] } : {}),
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        author: [{ "@type": "Person", name: post.authorName }],
      };

  const jsonLd = (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
    />
  );

  // Case Studies get their own layout (facts, results, quote, more cases).
  if (post.section === "CASE_STUDIES" && post.caseStudy) {
    const related = await getOtherCaseStudies(locale, slug);
    return (
      <main>
        {jsonLd}
        <CaseStudyDetail post={post} details={post.caseStudy} postUrl={postUrl} related={related} />
      </main>
    );
  }

  return (
    <main>
      {/* Serialised from DB fields, JSON.stringify only — avoids React's text-node escaping corrupting the JSON.
          "<" is escaped so a title containing "</script>" can never close the tag. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
      />
      <DetailsHero post={post} postUrl={postUrl} />

      <section className="w-full bg-white pt-48 pb-64 md:pt-64 md:pb-80 xl:pt-80 xl:pb-100">
        <Container>
          {/* Sanitised on save (D2B-3) and again on output; wide tables get a scroll wrapper. */}
          <div
            className="prose-content mx-auto w-full max-w-820"
            dangerouslySetInnerHTML={{ __html: renderPostHtml(post.content, t("tableLabel")) }}
          />
          <div className="mx-auto mt-32 w-full max-w-820">
            <PostNav prev={prev} next={next} previousLabel={t("previousPost")} nextLabel={t("nextPost")} />
          </div>
        </Container>
      </section>
    </main>
  );
}

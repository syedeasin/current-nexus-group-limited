import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticlePage from "@/components/sections/news/ArticlePage";
import CaseStudyDetail from "@/components/sections/news/CaseStudyDetail";
import { getAllSlugs, getOtherCaseStudies, getPostBySlug } from "@/lib/data/news";
import { postPublicPath } from "@/lib/routes";
import { siteConfig } from "@/site.config";
import { absoluteUrl, pageTitle } from "@/lib/seo";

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
  const canonical = post.canonicalUrl || absoluteUrl(postPublicPath(locale, slug));
  const url = absoluteUrl(postPublicPath(locale, slug));

  const imagePath = post.ogImage || post.coverImage;
  const images = imagePath
    ? [{ url: absoluteUrl(imagePath), alt: post.coverImageAlt || post.title }]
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

  const postUrl = absoluteUrl(postPublicPath(locale, slug));

  const isEvent = post.section === "EVENTS" && Boolean(post.eventStartDate);
  const articleJsonLd = isEvent
    ? {
        // Event pages describe the exhibition/meeting itself (eligible for
        // Google's event results), not the article about it.
        "@context": "https://schema.org",
        "@type": "Event",
        name: post.title,
        ...(post.excerpt ? { description: post.excerpt } : {}),
        ...(post.coverImage ? { image: [absoluteUrl(post.coverImage)] } : {}),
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
        ...(post.coverImage ? { image: [absoluteUrl(post.coverImage)] } : {}),
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        author: [{ "@type": "Person", name: post.authorName }],
      };

  // "<" is escaped so a title containing "</script>" can never close the tag.
  const jsonLd = (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
    />
  );

  // Case Studies get their own layout (facts, results, quote, more cases).
  if (post.section === "CASE_STUDIES" && post.caseStudy) {
    const related = await getOtherCaseStudies(locale, slug, 2);
    return (
      <>
        {jsonLd}
        <CaseStudyDetail post={post} details={post.caseStudy} postUrl={postUrl} related={related} />
      </>
    );
  }

  return (
    <>
      {jsonLd}
      <ArticlePage post={post} postUrl={postUrl} />
    </>
  );
}

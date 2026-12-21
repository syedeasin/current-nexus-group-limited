import { getLocale, getTranslations } from "next-intl/server";
import Container from "@/components/layout/Container";
import Image from "@/components/ui/Picture";
import Heading from "@/components/ui/Heading";
import Reveal from "@/components/ui/Reveal";
import SectionHeader, { SECTION_GAP } from "@/components/sections/shared/SectionHeader";
import PostGrid from "@/components/sections/news/PostGrid";
import PostRow from "@/components/sections/news/PostRow";
import { postDetail } from "@/components/sections/news/PostMeta";
import { Link } from "@/i18n/navigation";
import { getHighlightPosts, type NewsPost } from "@/lib/data/news";
import { postDateLabel } from "@/lib/formatDate";
import { CARD_IMAGE_ZOOM, CARD_TITLE_TINT } from "@/lib/motion/interactions";
import { cascade, stagger } from "@/lib/motion/timing";
import type { NewsSectionDef } from "@/lib/news-sections";
import { cn } from "@/lib/utils";

/**
 * Highlights of a News Room section: one large post beside a list of three
 * (Figma "Section / Highlights"). Case studies show three equal cards instead,
 * straight under the tabs.
 */
export default async function Highlights({ section }: { section: NewsSectionDef }) {
  const isCases = section.section === "CASE_STUDIES";
  const [t, locale] = await Promise.all([getTranslations(`news.sections.${section.messageKey}`), getLocale()]);
  const posts = await getHighlightPosts(locale, section.section, isCases ? 3 : 4);
  // Without highlights, keep the tabs clear of the grey section below.
  if (posts.length === 0) return <div aria-hidden="true" className="h-32 bg-white md:h-48" />;

  if (isCases) {
    return (
      <section aria-label={t("highlightsHeading")} className="w-full bg-white">
        <Container className="pt-32 pb-80 md:pt-40 lg:pb-96 xl:pt-48 xl:pb-120">
          <h2 className="sr-only">{t("highlightsHeading")}</h2>
          <PostGrid posts={posts} />
        </Container>
      </section>
    );
  }

  const [featured, ...rest] = posts;
  return (
    <section aria-label={t("highlightsHeading")} className="w-full bg-white">
      <Container className={cn("flex flex-col pt-64 pb-80 lg:pb-96 xl:pt-80 xl:pb-120", SECTION_GAP)}>
        <SectionHeader heading={t("highlightsHeading")} />
        <div className={cn("grid gap-32 md:gap-40 xl:items-start xl:gap-64 min-[90rem]:gap-80", rest.length > 0 && "xl:grid-cols-[minmax(0,682fr)_minmax(0,558fr)]")}>
          <Reveal as="div" delay={cascade(2)}>
            <FeaturedPost post={featured} wide={rest.length === 0} />
          </Reveal>
          {rest.length > 0 ? (
            <ul className="flex flex-col gap-20 md:gap-24 xl:gap-32">
              {rest.map((post, index) => (
                <Reveal key={post.slug} as="li" delay={stagger(index, cascade(3))}>
                  <PostRow post={post} />
                </Reveal>
              ))}
            </ul>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

/** `wide`: the only highlight, so from 1280 its text sits beside the photo instead of leaving half the row empty. */
async function FeaturedPost({ post, wide }: { post: NewsPost; wide: boolean }) {
  const detail = await postDetail(post);
  return (
    <Link
      href={`/news/${post.slug}`}
      aria-label={post.title}
      className={cn(
        "group flex w-full flex-col gap-24 rounded-12 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary",
        wide && "xl:flex-row xl:items-center xl:gap-64"
      )}
    >
      <div className={cn("relative aspect-[682/384] w-full overflow-hidden rounded-12 bg-neutral-2", wide && "xl:w-[52%] xl:shrink-0")}>
        {post.coverImage ? (
          <Image
            src={post.coverImage}
            alt={post.coverImageAlt}
            aria-hidden={post.coverImageAlt ? undefined : true}
            fill
            sizes="(min-width: 1280px) 682px, 92vw"
            className={cn("object-cover", CARD_IMAGE_ZOOM)}
          />
        ) : null}
      </div>
      <div className="flex flex-col gap-12">
        <p className="flex items-center gap-12 text-p3 font-medium tracking-[-0.5px] text-neutral-4">
          <span>{postDateLabel(post)}</span>
          {detail ? (
            <>
              <span aria-hidden="true" className="h-14 w-px bg-neutral-9" />
              <span>{detail}</span>
            </>
          ) : null}
        </p>
        <Heading level={3} size="h5" className={cn("text-pretty text-neutral-1", CARD_TITLE_TINT)}>
          {post.title}
        </Heading>
      </div>
    </Link>
  );
}

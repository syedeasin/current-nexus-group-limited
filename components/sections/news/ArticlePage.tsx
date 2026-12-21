import { getLocale, getTranslations } from "next-intl/server";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import ArticleBody from "@/components/sections/news/ArticleBody";
import ArticleHero from "@/components/sections/news/ArticleHero";
import PostNav from "@/components/sections/news/PostNav";
import PostRow from "@/components/sections/news/PostRow";
import ShareLinks from "@/components/sections/news/ShareLinks";
import CtaBand from "@/components/sections/shared/CtaBand";
import PageToc from "@/components/sections/shared/PageToc";
import SectionHeader, { SECTION_GAP, SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import { parseArticle } from "@/lib/article";
import { getAdjacentPosts, getRelatedPosts, type NewsPost } from "@/lib/data/news";
import { cascade, stagger } from "@/lib/motion/timing";
import { cn } from "@/lib/utils";

/** A list shorter than this doesn't help anyone find their way. */
const MIN_TOC_ITEMS = 2;

/** News Room article (Figma part 06, "Article"). Case studies have their own page. */
export default async function ArticlePage({ post, postUrl }: { post: NewsPost; postUrl: string }) {
  const locale = await getLocale();
  const [t, { prev, next }, related] = await Promise.all([
    getTranslations("news"),
    getAdjacentPosts(post.slug, locale),
    getRelatedPosts(locale, post),
  ]);
  const blocks = parseArticle(post.content, t("tableLabel"));
  const toc = blocks
    .filter((block) => block.heading && (block.kind === "text" || block.kind === "faq"))
    .map((block) => ({ id: block.id, label: block.heading, sub: false }));

  return (
    <>
      <ArticleHero post={post} postUrl={postUrl} />

      <section className="w-full bg-white">
        <Container className="flex flex-col items-center pt-64 pb-80 md:pt-80 lg:pb-96 xl:flex-row xl:items-start xl:gap-64 xl:pb-120 min-[90rem]:gap-80">
          <aside className="hidden xl:sticky xl:top-120 xl:flex xl:max-h-[calc(100dvh-144px)] xl:w-280 xl:shrink-0 xl:flex-col xl:gap-48 xl:overflow-y-auto min-[90rem]:w-320 min-[100rem]:w-360">
            {toc.length >= MIN_TOC_ITEMS ? <PageToc items={toc} label={t("onThisPage")} /> : null}
            <ShareLinks url={postUrl} title={post.title} />
          </aside>
          <article className="flex w-full min-w-0 flex-col gap-48 md:max-w-640 md:gap-64 lg:max-w-760 xl:max-w-none xl:flex-1">
            <ArticleBody blocks={blocks} />
            <PostNav prev={prev} next={next} previousLabel={t("previousPost")} nextLabel={t("nextPost")} />
          </article>
        </Container>
      </section>

      {related.length > 0 ? (
        <section aria-label={t("relatedHeading")} className="w-full bg-surface-2">
          <Container className={cn("flex flex-col", SECTION_PADDING, SECTION_GAP)}>
            <SectionHeader heading={t("relatedHeading")} centered />
            <ul className="grid gap-20 md:gap-24 lg:grid-cols-3 lg:gap-20 xl:gap-24">
              {related.map((item, index) => (
                <Reveal key={item.slug} as="li" delay={stagger(index, cascade(1))}>
                  <PostRow post={item} cardFromLg />
                </Reveal>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <CtaBand image={{ src: t("ctaImage") }} />
    </>
  );
}

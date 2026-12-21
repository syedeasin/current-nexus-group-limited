import { getLocale, getTranslations } from "next-intl/server";
import Container from "@/components/layout/Container";
import Pagination from "@/components/sections/news/Pagination";
import PostGrid from "@/components/sections/news/PostGrid";
import SectionHeader, { SECTION_GAP, SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import { BODY_TEXT } from "@/components/ui/RichText";
import { getPosts } from "@/lib/data/news";
import type { NewsSectionDef } from "@/lib/news-sections";
import { cn } from "@/lib/utils";

const PER_PAGE = 6;

/** Every post of a section, six to a page. */
export default async function AllNews({ page, section }: { page: number; section: NewsSectionDef }) {
  const [t, ts, locale] = await Promise.all([
    getTranslations("news"),
    getTranslations(`news.sections.${section.messageKey}`),
    getLocale(),
  ]);
  const { posts, totalPages } = await getPosts(locale, page, PER_PAGE, section.section);

  return (
    <section aria-label={ts("allNewsHeading")} className="w-full bg-surface-2">
      <Container className={cn("flex flex-col", SECTION_PADDING, SECTION_GAP)}>
        <SectionHeader heading={ts("allNewsHeading")} />
        {posts.length === 0 ? <p className={cn(BODY_TEXT, "text-neutral-4")}>{ts("noArticles")}</p> : <PostGrid posts={posts} />}
        <Pagination
          currentPage={Math.min(page, totalPages)}
          totalPages={totalPages}
          basePath={section.path}
          ariaLabel={t("paginationLabel")}
          previousLabel={t("previousPage")}
          nextLabel={t("nextPage")}
        />
      </Container>
    </section>
  );
}

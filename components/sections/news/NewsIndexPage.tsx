import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import type { PostSection } from "@prisma/client";
import AllNews from "@/components/sections/news/AllNews";
import Highlights from "@/components/sections/news/Highlights";
import NewsTabs from "@/components/sections/news/NewsTabs";
import CtaBand from "@/components/sections/shared/CtaBand";
import PhotoBanner from "@/components/sections/shared/PhotoBanner";
import { NEWS_SECTION_LIST, NEWS_SECTIONS } from "@/lib/news-sections";
import { assertPageVisible, getHiddenPaths } from "@/lib/page-visibility";
import { launchMetadata, pageTitle } from "@/lib/seo";

export async function newsSectionMetadata(section: PostSection): Promise<Metadata> {
  const [t, locale] = await Promise.all([getTranslations(`news.sections.${NEWS_SECTIONS[section].messageKey}`), getLocale()]);
  return launchMetadata({ title: pageTitle(t("meta.title")), description: t("meta.description") }, locale, NEWS_SECTIONS[section].path, t("bannerImage"));
}

/**
 * One News Room index (News, RE Analysis, Knowledge Database, Events, Case
 * Studies): banner, section tabs, highlights, every post, CTA. The routes
 * differ only in which posts they list and in their copy (messages
 * `news.sections.<key>`, editable under Dashboard → Pages → News Room).
 */
export default async function NewsIndexPage({ section, page }: { section: PostSection; page: number }) {
  const def = NEWS_SECTIONS[section];
  await assertPageVisible(def.path);
  const [t, hidden] = await Promise.all([getTranslations("news"), getHiddenPaths()]);
  const tabs = NEWS_SECTION_LIST.filter((item) => !hidden.has(item.path)).map((item) => ({
    href: item.path,
    label: t(`sections.${item.messageKey}.tabLabel`),
  }));

  return (
    <>
      <PhotoBanner
        eyebrow={t(`sections.${def.messageKey}.bannerEyebrow`)}
        heading={t(`sections.${def.messageKey}.bannerHeading`)}
        image={t(`sections.${def.messageKey}.bannerImage`)}
        imagePosition={t(`sections.${def.messageKey}.bannerImagePosition`)}
      />
      <NewsTabs tabs={tabs} current={def.path} label={t("tabsLabel")} />
      <Highlights section={def} />
      <AllNews page={page} section={def} />
      <CtaBand image={{ src: t("ctaImage") }} />
    </>
  );
}

/** `?page=` → a positive integer page number. */
export async function pageFromSearchParams(searchParams: Promise<{ page?: string }>): Promise<number> {
  const { page } = await searchParams;
  return Math.max(1, Math.floor(Number(page)) || 1);
}

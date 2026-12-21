import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import TextReveal from "@/components/motion/TextReveal";
import Heading from "@/components/ui/Heading";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import ShareLinks from "@/components/sections/news/ShareLinks";
import { postDetail } from "@/components/sections/news/PostMeta";
import { PAGE_TITLE } from "@/components/sections/shared/PhotoBanner";
import type { NewsPost } from "@/lib/data/news";
import { postDateLabel } from "@/lib/formatDate";
import { HERO_BODY_DELAY_MS, HERO_HEADING_DELAY_MS } from "@/lib/motion/timing";
import { NEWS_SECTIONS } from "@/lib/news-sections";
import { HERO_HEADER_OFFSET } from "@/src/layout/headerOffset";
import { cn } from "@/lib/utils";

/**
 * Banner of an article: a sunset photo shared by every article (covers often
 * carry a printed title), the category, title, date, reading time and share
 * links. Heights include the site header: 541 / 521 / 541 / 633 / 677 / 701.
 */
export default async function ArticleHero({ post, postUrl }: { post: NewsPost; postUrl: string }) {
  const [t, detail] = await Promise.all([getTranslations("news"), postDetail(post)]);
  const DetailIcon = post.section === "EVENTS" ? MapPin : Clock;

  return (
    <section
      data-hero-sentinel
      aria-label={post.title}
      className={cn(
        "relative flex min-h-541 w-full flex-col justify-end overflow-hidden bg-neutral-1 md:min-h-521 lg:min-h-541 xl:min-h-633 min-[90rem]:min-h-677 min-[100rem]:min-h-701",
        HERO_HEADER_OFFSET
      )}
    >
      <Image src={t("articleImage")} alt="" aria-hidden="true" fill priority sizes="100vw" className="object-cover object-[70%_center] lg:object-center" />
      <div
        aria-hidden="true"
        className="absolute inset-0 backdrop-blur-[12px] [mask-image:linear-gradient(180deg,transparent_35%,#000_85%)]"
      />
      {/* Header fade, then the foot shade that keeps the grey meta line readable. */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-200 bg-[linear-gradient(180deg,rgba(10,13,27,0.6)_0%,rgba(10,13,27,0)_100%)]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[72%] bg-[linear-gradient(180deg,rgba(10,13,27,0)_0%,rgba(10,13,27,0.5)_50%,rgba(10,13,27,0.82)_100%)]" />

      <Container className="relative z-10 pt-120 pb-48 md:pb-56 lg:pb-64 xl:pt-160 xl:pb-72 min-[90rem]:pb-80">
        <div className="flex flex-col gap-24">
          <Reveal as="div" delay={0}>
            <SectionEyebrow label={post.category || t(`sections.${NEWS_SECTIONS[post.section].messageKey}.bannerEyebrow`)} tone="dark" />
          </Reveal>
          <TextReveal delay={HERO_HEADING_DELAY_MS}>
            <Heading level={1} size="h2" className={cn("max-w-1120 text-pretty text-white", PAGE_TITLE)}>
              {post.title}
            </Heading>
          </TextReveal>
          <Reveal as="div" delay={HERO_BODY_DELAY_MS} className="flex flex-col gap-16 border-t border-white/18 pt-24 md:flex-row md:items-center md:justify-between md:gap-24">
            <p className="flex flex-wrap items-center gap-x-24 gap-y-8 text-[16px] font-medium leading-[24px] tracking-[-0.5px] text-neutral-8">
              <Meta icon={<CalendarDays size={20} strokeWidth={1.5} aria-hidden="true" />}>{postDateLabel(post)}</Meta>
              {detail ? <Meta icon={<DetailIcon size={20} strokeWidth={1.5} aria-hidden="true" />}>{detail}</Meta> : null}
            </p>
            <ShareLinks url={postUrl} title={post.title} dark />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function Meta({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span className="flex items-center gap-8">
      {icon}
      {children}
    </span>
  );
}

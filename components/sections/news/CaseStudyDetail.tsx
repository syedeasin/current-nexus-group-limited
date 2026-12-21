import { getTranslations } from "next-intl/server";
import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import ArrowLink from "@/components/ui/ArrowLink";
import Reveal from "@/components/ui/Reveal";
import TextReveal from "@/components/motion/TextReveal";
import Heading from "@/components/ui/Heading";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import { BODY_TEXT, CAPTION_TEXT } from "@/components/ui/RichText";
import ArticleBody from "@/components/sections/news/ArticleBody";
import PostGrid from "@/components/sections/news/PostGrid";
import ShareLinks from "@/components/sections/news/ShareLinks";
import CtaBand from "@/components/sections/shared/CtaBand";
import { PAGE_TITLE } from "@/components/sections/shared/PhotoBanner";
import ProjectInquiryCard from "@/components/sections/shared/ProjectInquiryCard";
import SectionHeader, { SECTION_GAP, SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import { parseArticle } from "@/lib/article";
import { caseFacts, type CaseStudyDetails } from "@/lib/case-study";
import type { NewsPost } from "@/lib/data/news";
import { postDateLabel } from "@/lib/formatDate";
import { cascade, stagger } from "@/lib/motion/timing";
import { cn } from "@/lib/utils";

interface CaseStudyDetailProps {
  post: NewsPost;
  details: CaseStudyDetails;
  postUrl: string;
  related: NewsPost[];
}

/** "Lux & Enecore" → "LE". */
function initials(name: string): string {
  const words = name.split(/\s+/).filter((word) => /^[\p{L}\p{N}]/u.test(word));
  return words
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}

/**
 * Case study page (Figma part 06, "Case study"): title, photo and project
 * facts, the story beside a sticky inquiry card, results, the client quote,
 * more cases and the site CTA. Facts, results and quote come from Dashboard →
 * Posts → "Case study details".
 */
export default async function CaseStudyDetail({ post, details, postUrl, related }: CaseStudyDetailProps) {
  const t = await getTranslations("news");
  const facts = caseFacts(details);
  const stats = details.stats.filter((stat) => stat.value && stat.label);
  const quoteBy = details.quoteRole || details.quoteAuthor;

  return (
    <>
      <section aria-label={post.title} className="w-full bg-white">
        <Container className="flex flex-col gap-32 pt-32 pb-56 md:gap-40 md:pt-48 md:pb-80 lg:pt-56 min-[100rem]:pt-64">
          <div className="flex flex-col gap-28 md:gap-40">
            <div className="flex flex-col gap-8">
              <Reveal as="div" delay={cascade(0)}>
                <p className={cn(CAPTION_TEXT, "text-neutral-3")}>
                  {[t("caseStudy.room"), t("caseStudy.eyebrow"), details.location].filter(Boolean).join(" · ")}
                </p>
              </Reveal>
              <TextReveal delay={cascade(1)}>
                <Heading level={1} size="h2" className={cn("text-pretty text-neutral-1", PAGE_TITLE)}>
                  {post.title}
                </Heading>
              </TextReveal>
            </div>
            <Reveal as="div" delay={cascade(2)}>
              <ShareLinks url={postUrl} title={post.title} />
            </Reveal>
          </div>

          {post.coverImage ? (
            <Reveal as="div" delay={cascade(2)}>
              <div className="relative h-260 w-full overflow-hidden rounded-16 bg-neutral-2 md:h-400 md:rounded-24 xl:h-460 min-[90rem]:h-520 min-[100rem]:h-560">
                <Image
                  src={post.coverImage}
                  alt={post.coverImageAlt}
                  aria-hidden={post.coverImageAlt ? undefined : true}
                  fill
                  priority
                  sizes="(min-width: 1280px) 1320px, 92vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          ) : null}

          <div className="flex flex-col gap-28 md:gap-32 xl:gap-40 min-[100rem]:gap-48">
            {post.excerpt ? (
              <Reveal as="div" delay={cascade(0)}>
                <p className="max-w-640 text-pretty text-[18px] font-semibold leading-[26px] tracking-[-0.5px] text-neutral-1 md:text-[20px] md:leading-[28px] md:tracking-[-0.8px] xl:max-w-760 xl:text-[24px] xl:leading-[32px] xl:tracking-[-1.3px]">
                  {post.excerpt}
                </p>
              </Reveal>
            ) : null}
            {facts.length > 0 ? (
              <Reveal as="div" delay={cascade(1)}>
                <dl className="grid grid-cols-2 gap-x-20 gap-y-24 md:gap-32 lg:grid-cols-3 lg:gap-x-28 xl:gap-x-36 min-[100rem]:gap-x-60">
                  {facts.map((fact) => (
                    <div key={fact.key} className="flex min-w-0 flex-col gap-6 border-t border-neutral-9 pt-20">
                      <dt className={cn(CAPTION_TEXT, "text-neutral-4")}>{t(`caseStudy.facts.${fact.key}` as never)}</dt>
                      <dd className="text-pretty text-[16px] font-semibold leading-[24px] tracking-[-0.5px] text-neutral-1 md:text-[18px] md:leading-[26px]">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            ) : null}
          </div>
        </Container>
      </section>

      <section aria-label={t("caseStudy.storyEyebrow")} className="w-full bg-white">
        <Container className="flex flex-col gap-64 pt-40 pb-80 md:pt-80 lg:flex-row lg:items-start lg:justify-between lg:gap-48 lg:pb-96 xl:gap-80 xl:pb-120">
          <article className="flex w-full min-w-0 flex-col gap-40 md:gap-48 lg:max-w-760 lg:flex-1">
            <Reveal as="div" delay={cascade(0)}>
              <SectionEyebrow label={t("caseStudy.storyEyebrow")} />
            </Reveal>
            <ArticleBody blocks={parseArticle(post.content, t("tableLabel"))} compact />
            <p className={cn(CAPTION_TEXT, "text-neutral-4")}>{t("caseStudy.published", { date: postDateLabel(post) })}</p>
          </article>
          <aside className="w-full lg:sticky lg:top-120 lg:w-328 lg:shrink-0 xl:w-360 min-[100rem]:w-400">
            <ProjectInquiryCard detailed />
          </aside>
        </Container>
      </section>

      {stats.length > 0 ? (
        <section aria-label={t("caseStudy.resultsHeading")} className="w-full bg-neutral-1">
          <Container className={cn("flex flex-col", SECTION_PADDING, SECTION_GAP)}>
            <SectionHeader eyebrow={t("caseStudy.resultsEyebrow")} heading={t("caseStudy.resultsHeading")} dark />
            <dl className="grid gap-32 md:grid-cols-3 md:gap-16 lg:gap-20 xl:gap-24">
              {stats.map((stat, index) => (
                <Reveal
                  key={stat.label}
                  as="div"
                  delay={stagger(index, cascade(2))}
                  className="flex flex-col gap-8 border-l border-white/16 pl-40 md:pl-24 lg:pl-40"
                >
                  <dt className={cn(BODY_TEXT, "order-2 text-neutral-8")}>{stat.label}</dt>
                  <dd className="text-h2 font-semibold text-white">{stat.value}</dd>
                </Reveal>
              ))}
            </dl>
          </Container>
        </section>
      ) : null}

      {details.quote ? (
        <section className="w-full bg-surface-2">
          <Container className={cn("flex flex-col gap-40 lg:flex-row lg:items-center lg:justify-between lg:gap-56 xl:gap-80", SECTION_PADDING)}>
            <Reveal as="div" delay={cascade(0)} className="min-w-0 lg:max-w-820 lg:flex-1">
              <figure className="flex flex-col gap-24 md:gap-32">
                <span aria-hidden="true" className="h-32 text-[64px] font-semibold leading-[44px] text-secondary md:h-48 md:text-[96px] md:leading-[60px] xl:h-62 xl:leading-[56px]">
                  “
                </span>
                <blockquote className="text-pretty text-[22px] font-semibold leading-[30px] tracking-[-1px] text-neutral-1 md:text-[28px] md:leading-[38px] md:tracking-[-1.4px] xl:text-[32px] xl:leading-[42px] xl:tracking-[-1.6px]">
                  {details.quote}
                </blockquote>
                {quoteBy ? (
                  <figcaption className="flex items-center gap-16">
                    <span
                      aria-hidden="true"
                      className="flex size-48 shrink-0 items-center justify-center rounded-full bg-accent text-[16px] font-semibold leading-[24px] text-white"
                    >
                      {initials(quoteBy)}
                    </span>
                    <span className="flex flex-col">
                      {details.quoteAuthor ? <span className={cn(BODY_TEXT, "font-semibold text-neutral-1")}>{details.quoteAuthor}</span> : null}
                      {details.quoteRole ? <span className={cn(CAPTION_TEXT, "text-neutral-4")}>{details.quoteRole}</span> : null}
                    </span>
                  </figcaption>
                ) : null}
              </figure>
            </Reveal>
            {stats[0] ? (
              <Reveal
                as="div"
                delay={cascade(2)}
                className="flex flex-col gap-12 border-t border-neutral-9 pt-32 lg:w-280 lg:shrink-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-40 xl:w-360 xl:pl-48 min-[100rem]:w-420"
              >
                <p className="text-[56px] font-semibold leading-[60px] tracking-[-3px] text-neutral-1 md:text-[72px] md:leading-[76px] md:tracking-[-4px] xl:text-[96px] xl:leading-[100px] xl:tracking-[-5px]">
                  {stats[0].value}
                </p>
                <p className={cn(BODY_TEXT, "max-w-240 text-pretty text-neutral-4 xl:max-w-none")}>{stats[0].label}</p>
              </Reveal>
            ) : null}
          </Container>
        </section>
      ) : null}

      {related.length > 0 ? (
        <section aria-label={t("caseStudy.moreHeading")} className="w-full bg-white">
          <Container className={cn("flex flex-col", SECTION_PADDING, SECTION_GAP)}>
            <div className="flex flex-col gap-16 md:flex-row md:items-end md:justify-between md:gap-24">
              <SectionHeader heading={t("caseStudy.moreHeading")} />
              <Reveal as="div" delay={cascade(2)} className="shrink-0">
                <ArrowLink href={t("caseStudy.viewAllHref")} label={t("caseStudy.viewAll")} />
              </Reveal>
            </div>
            <PostGrid posts={related} columns={2} />
          </Container>
        </section>
      ) : null}

      <CtaBand image={{ src: t("ctaImage") }} />
    </>
  );
}

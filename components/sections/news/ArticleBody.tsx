import { ArrowRight } from "lucide-react";
import FaqAccordion from "@/components/sections/home/faq/FaqAccordion";
import FaqJsonLd from "@/components/sections/blocks/FaqJsonLd";
import Button, { BUTTON_ICON_SIZE } from "@/components/ui/Button";
import type { ArticleBlock } from "@/lib/article";
import { cn } from "@/lib/utils";

/** Figma article H2: 28/36 up to 1024, 32/40 from 1280. */
const HEADING =
  "scroll-mt-120 text-pretty text-[28px] font-semibold leading-[36px] tracking-[-1.5px] text-neutral-1 xl:text-[32px] xl:leading-[40px] xl:tracking-[-1.8px]";

/** Saved links look like "/en/contact"; the locale-aware Button adds the locale itself. */
const withoutLocale = (href: string) => href.replace(/^\/(en|fr)(?=\/|$)/, "") || "/";

/** The blocks of an article, 64px apart (48 on phones); `compact` is the case study story. */
export default function ArticleBody({ blocks, compact = false }: { blocks: ArticleBlock[]; compact?: boolean }) {
  return (
    <div className={cn("flex flex-col", compact ? "gap-40 md:gap-48" : "gap-48 md:gap-64")}>
      {blocks.map((block) => (
        <Block key={block.id} block={block} />
      ))}
    </div>
  );
}

function Block({ block }: { block: ArticleBlock }) {
  if (block.kind === "inquiry") {
    return (
      <section aria-labelledby={block.id} className="flex flex-col gap-24 rounded-16 bg-neutral-1 p-24 md:gap-40 md:p-48">
        <div className="flex flex-col gap-16">
          <h2
            id={block.id}
            className="scroll-mt-120 text-pretty text-[24px] font-semibold leading-[32px] tracking-[-1.3px] text-white md:text-[28px] md:leading-[36px] md:tracking-[-1.5px]"
          >
            {block.heading}
          </h2>
          <div className="prose-content prose-content--dark" dangerouslySetInnerHTML={{ __html: block.html }} />
        </div>
        <div className="flex flex-col gap-12 md:flex-row md:flex-wrap">
          {block.links.map((link, index) => (
            <Button
              key={link.href + link.label}
              href={withoutLocale(link.href)}
              variant={index === 0 ? "primary" : "secondary"}
              className={cn("max-md:h-auto max-md:min-h-48 max-md:shrink max-md:px-16 max-md:py-10 max-md:text-center", index > 0 && "border-white/45 bg-white/10 hover:bg-white/20")}
            >
              {link.label}
              {index === 0 ? <ArrowRight size={BUTTON_ICON_SIZE} aria-hidden="true" /> : null}
            </Button>
          ))}
        </div>
      </section>
    );
  }

  if (block.kind === "references") {
    return (
      <section aria-labelledby={block.id} className="flex flex-col gap-16">
        <h2 id={block.id} className="scroll-mt-120 text-[18px] font-semibold leading-[26px] tracking-[-0.5px] text-neutral-1">
          {block.heading}
        </h2>
        <ul className="flex flex-col gap-12">
          {block.links.map((link) => (
            <li key={link.href + link.label} className="text-[16px] font-medium leading-[24px] tracking-[-0.5px]">
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="rounded-4 text-neutral-1 underline underline-offset-4 transition-colors duration-[var(--dur-fast)] hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
              >
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section aria-labelledby={block.heading ? block.id : undefined} className="flex min-w-0 flex-col gap-20">
      {block.heading ? (
        <h2 id={block.id} className={HEADING}>
          {block.heading}
        </h2>
      ) : null}
      {/* Sanitised in lib/article.ts. */}
      {block.html ? <div className="prose-content" dangerouslySetInnerHTML={{ __html: block.html }} /> : null}
      {block.kind === "faq" ? (
        <>
          <FaqJsonLd questions={block.questions} />
          <FaqAccordion questions={block.questions} defaultOpenId={block.questions[0].id} baseDelay={0} stepDelay={60} staggerCapMs={300} className="gap-12" />
        </>
      ) : null}
    </section>
  );
}

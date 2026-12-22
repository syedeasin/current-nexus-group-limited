import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import FaqAccordion from "@/components/sections/home/faq/FaqAccordion";
import FaqJsonLd from "@/components/sections/blocks/FaqJsonLd";
import ProjectInquiryCard from "@/components/sections/shared/ProjectInquiryCard";
import SectionHeader, { SECTION_PADDING_TIGHT_TOP } from "@/components/sections/shared/SectionHeader";
import { cascade, REVEAL_STEP_MS } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";
import type { MessageTree } from "@/lib/page-content/tree";
import { cn } from "@/lib/utils";

/**
 * FAQ with the inquiry card beside it (Figma 08, Grid-tie 756:80477,
 * Off-grid, Project Financing): centred header, then the dark card left and
 * the accordion right from 1024; accordion first on phones and tablets.
 * `detailed` adds the card's description and note (Project Financing).
 */
export default function SideFaq({ data, detailed = false }: { data: MessageTree; detailed?: boolean }) {
  const questions = entries(data.items)
    .map(([id, item]) => ({ id, question: str(item, "question"), answer: str(item, "answer") }))
    .filter((item) => item.question && item.answer);
  if (questions.length === 0) return null;
  return (
    <section aria-label={str(data, "heading")} className="w-full bg-white">
      <FaqJsonLd questions={questions} />
      <Container className={cn("flex flex-col gap-40 md:gap-48 xl:gap-64", SECTION_PADDING_TIGHT_TOP)}>
        <SectionHeader eyebrow={str(data, "eyebrow")} heading={str(data, "heading")} centered />
        <div className="flex flex-col gap-40 lg:flex-row lg:items-start lg:gap-48 xl:gap-80 min-[100rem]:gap-120">
          <Reveal as="div" delay={cascade(2)} className="order-2 lg:order-1 lg:w-340 lg:shrink-0 xl:w-380 min-[90rem]:w-400 min-[100rem]:w-427">
            <ProjectInquiryCard ctaHref={str(data, "cardCtaHref") || undefined} detailed={detailed} />
          </Reveal>
          <div className="order-1 min-w-0 flex-1 lg:order-2">
            <FaqAccordion questions={questions} defaultOpenId={questions[0].id} baseDelay={cascade(1)} stepDelay={REVEAL_STEP_MS} staggerCapMs={400} />
          </div>
        </div>
      </Container>
    </section>
  );
}

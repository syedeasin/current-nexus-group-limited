import Reveal from "@/components/ui/Reveal";
import TextReveal from "@/components/motion/TextReveal";
import Heading from "@/components/ui/Heading";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import RichText, { BODY_TEXT } from "@/components/ui/RichText";
import TopHeavyText from "@/components/ui/TopHeavyText";
import { cascade } from "@/lib/motion/timing";
import { cn } from "@/lib/utils";

/** Figma section padding: 80 on phones and tablets, 96 at 1024, 120 from 1280. */
export const SECTION_PADDING = "py-80 lg:py-96 xl:py-120";
/** The formats and FAQ sections start closer to the section above. */
export const SECTION_PADDING_TIGHT_TOP = "pt-64 pb-80 lg:pb-96 xl:pt-80 xl:pb-120";
/** Header to content. */
export const SECTION_GAP = "gap-32 md:gap-40 xl:gap-48";

interface SectionHeaderProps {
  eyebrow?: string;
  heading: string;
  /** Text under the heading; **two stars** make words semibold. */
  intro?: string;
  dark?: boolean;
  centered?: boolean;
  introClassName?: string;
  /** Extra lines TopHeavyText may add to make the wrap top heavy; 0 keeps the intro at its full width. */
  introMaxExtraLines?: number;
  className?: string;
}

/** Figma "Section header": eyebrow, H2 8px below it, and an optional intro 20px below that. */
export default function SectionHeader({ eyebrow, heading, intro, dark = false, centered = false, introClassName, introMaxExtraLines, className }: SectionHeaderProps) {
  return (
    <div className={cn("flex w-full flex-col gap-20", centered && "items-center text-center", className)}>
      <div className={cn("flex w-full flex-col gap-8", centered && "items-center")}>
        {eyebrow ? (
          <Reveal as="div" delay={cascade(0)}>
            <SectionEyebrow label={eyebrow} tone={dark ? "dark" : "light"} />
          </Reveal>
        ) : null}
        <TextReveal delay={cascade(1)}>
          <Heading level={2} size="h2" className={cn("text-pretty xl:whitespace-pre-line", dark ? "text-white" : "text-neutral-1")}>
            {heading}
          </Heading>
        </TextReveal>
      </div>
      {intro ? (
        <Reveal as="div" delay={cascade(2)} className={cn(centered && "flex w-full flex-col items-center", introClassName)}>
          {/* TopHeavyText takes plain text only; copy with bold words wraps on its own. */}
          {centered && !intro.includes("**") ? (
            <TopHeavyText maxExtraLines={introMaxExtraLines} className={cn(BODY_TEXT, dark ? "text-neutral-8" : "text-neutral-3")}>{intro}</TopHeavyText>
          ) : (
            <RichText text={intro} className={dark ? "text-neutral-8" : undefined} />
          )}
        </Reveal>
      ) : null}
    </div>
  );
}

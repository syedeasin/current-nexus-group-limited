import Reveal from "@/components/ui/Reveal";
import TextReveal from "@/components/motion/TextReveal";
import Heading from "@/components/ui/Heading";
import DotEyebrow from "@/components/ui/DotEyebrow";
import { cascade } from "@/lib/motion/timing";
import { cn } from "@/lib/utils";

/** Content column of the About Us sections: 1200px inside the 1320px container on large screens. */
export const ABOUT_COLUMN = "min-[100rem]:mx-auto min-[100rem]:max-w-1200";

/** Dot eyebrow and heading of an About Us section. */
export default function AboutHeader({ eyebrow, heading, dark = false, centered = false }: { eyebrow: string; heading: string; dark?: boolean; centered?: boolean }) {
  return (
    <div className={cn("flex w-full flex-col gap-16 md:gap-20", centered && "items-center text-center")}>
      <Reveal as="div" delay={cascade(0)}>
        <DotEyebrow label={eyebrow} tone={dark ? "dark" : "light"} />
      </Reveal>
      <TextReveal delay={cascade(1)} joinLinesOnPhone>
        <Heading
          level={2}
          size="h2"
          className={cn(
            "text-pretty max-md:text-[28px] max-md:leading-[32px] min-[90rem]:text-[52px] min-[90rem]:leading-[60px] min-[90rem]:tracking-[-2.6px]",
            dark ? "text-white" : "text-neutral-1"
          )}
        >
          {heading}
        </Heading>
      </TextReveal>
    </div>
  );
}

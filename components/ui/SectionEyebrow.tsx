import { cn } from "@/lib/utils";

type SectionEyebrowTone = "light" | "dark";

interface SectionEyebrowProps {
  label: string;
  /** "light" sits on light surfaces (navy meter, heading text); "dark" on dark surfaces. */
  tone?: SectionEyebrowTone;
  className?: string;
}

// Figma "Badge / BESS level" (node 486:271): a 4-cell meter (3 on, 1 off at 30%),
// each cell 4×10 with a 1px radius and 2px gaps, then a 14/20 semibold uppercase
// label with 1px tracking, 10px from the meter.
const toneStyles: Record<SectionEyebrowTone, { cell: string; text: string }> = {
  light: { cell: "bg-accent", text: "text-text-heading" },
  dark: { cell: "bg-secondary", text: "text-white" },
};

export default function SectionEyebrow({ label, tone = "light", className }: SectionEyebrowProps) {
  const styles = toneStyles[tone];
  return (
    <div className={cn("flex items-center gap-10", className)}>
      <span aria-hidden="true" className="flex shrink-0 items-center gap-2">
        {[0, 1, 2, 3].map((cell) => (
          <span key={cell} className={cn("h-10 w-4 rounded-[1px]", styles.cell, cell === 3 && "opacity-30")} />
        ))}
      </span>
      <span className={cn("text-[14px] font-semibold uppercase leading-[20px] tracking-[1px]", styles.text)}>
        {label}
      </span>
    </div>
  );
}

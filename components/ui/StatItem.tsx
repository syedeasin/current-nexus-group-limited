import CountUp from "@/components/ui/CountUp";
import { cn } from "@/lib/utils";

type StatItemVariant = "default" | "figma";

interface StatItemProps {
  value: number;
  suffix?: string;
  label: string;
  /**
   * "default" is the general site stat. "figma" is the homepage About stat
   * (Figma "Stat", node 501:2439): 1px #CECFD1 rule, 16px inset on mobile and
   * 40px from 768, H2 number (28/36/-1.5 → 40/48/-2.2 → 48/56/-2.5) and a
   * 16/24 Medium label with -0.5 tracking, 8px below.
   */
  variant?: StatItemVariant;
  className?: string;
}

const variantStyles: Record<StatItemVariant, { root: string; value: string; label: string }> = {
  default: {
    root: "flex-1 border-l-[1.5px] border-surface-1 pl-24 md:pl-40",
    value: "text-h2 font-semibold text-neutral-1 max-[399px]:text-h3",
    label: "mt-8 text-p3 text-neutral-3",
  },
  figma: {
    root: "border-l border-border-divider pl-16 md:pl-40",
    value:
      "whitespace-nowrap text-[28px] font-semibold leading-[36px] tracking-[-1.5px] text-neutral-1 md:text-[40px] md:leading-[48px] md:tracking-[-2.2px] xl:text-[48px] xl:leading-[56px] xl:tracking-[-2.5px]",
    label: "pt-8 text-p3 font-medium tracking-[-0.5px] text-neutral-3",
  },
};

export default function StatItem({ value, suffix, label, variant = "default", className }: StatItemProps) {
  const styles = variantStyles[variant];
  return (
    <div className={cn("flex min-w-0 flex-col items-start", styles.root, className)}>
      <p className={styles.value}>
        <CountUp value={value} suffix={suffix} />
      </p>
      <p className={styles.label}>{label}</p>
    </div>
  );
}

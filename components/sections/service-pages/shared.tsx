import Button, { BUTTON_ICON_SIZE } from "@/components/ui/Button";
import { ArrowRight } from "@/components/icons/ArrowRight";
import type { BlockTone } from "@/components/sections/blocks/ContentBlocks";
import { str } from "@/lib/page-content/read";
import type { MessageTree } from "@/lib/page-content/tree";

/** Section background; sections alternate white and grey down the page. */
export function sectionBg(tone: BlockTone): string {
  return tone === "muted" ? "bg-surface-2" : "bg-white";
}

/** A card that stands out from its section: white on grey, grey on white. */
export function cardBg(tone: BlockTone): string {
  return tone === "muted" ? "bg-white" : "bg-surface-2";
}

/** The section's gold button (`ctaLabel` / `ctaHref`), full width on phones. */
export function SectionButton({ data }: { data: MessageTree }) {
  const label = str(data, "ctaLabel");
  const href = str(data, "ctaHref");
  if (!label || !href) return null;
  return (
    <Button href={href} className="w-full min-[481px]:w-fit">
      {label}
      <ArrowRight size={BUTTON_ICON_SIZE} />
    </Button>
  );
}

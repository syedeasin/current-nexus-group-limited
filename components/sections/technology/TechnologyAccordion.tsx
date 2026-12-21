"use client";

import { ChevronDown } from "lucide-react";
import Accordion from "@/components/ui/Accordion";
import RichText, { CAPTION_TEXT } from "@/components/ui/RichText";
import { cn } from "@/lib/utils";

interface TechnologyAccordionProps {
  items: { id: string; title: string; description: string }[];
  dark?: boolean;
  /** Gold 01, 02 … before the titles. */
  numbered?: boolean;
  /** Leaves out the line above the first item ("top"), and also the one under the last ("both"). */
  flush?: "top" | "both";
  openId: string | null;
  onOpenChange: (id: string | null) => void;
}

/** Ruled accordion of the technology and service option sections (Figma Templates B and C). */
export default function TechnologyAccordion({ items, dark = false, numbered = false, flush, openId, onOpenChange }: TechnologyAccordionProps) {
  const line = dark ? "border-white/16" : "border-neutral-9";
  return (
    <Accordion
      openId={openId}
      onOpenChange={onOpenChange}
      className={cn(flush !== "both" && "border-b", line)}
      itemClassName={cn("border-t", line, flush && "first:border-t-0 first:[&_button]:pt-0")}
      triggerClassName={cn("cursor-pointer items-center gap-16 py-24", flush && "transition-[padding] duration-300 ease-out aria-expanded:pb-12 motion-reduce:transition-none", dark ? "text-white" : "text-neutral-1")}
      labelClassName={cn("text-h5 font-semibold", flush && "md:text-[20px] md:leading-[28px]")}
      chevronClassName="pt-0"
      indicator={(isOpen) => (
        <ChevronDown size={24} strokeWidth={1.75} aria-hidden="true" className={cn("transition-transform duration-300 ease-out motion-reduce:transition-none", isOpen && "rotate-180")} />
      )}
      items={items.map((item, index) => ({
        id: item.id,
        icon: numbered ? (
          <span aria-hidden="true" className={cn(CAPTION_TEXT, "-mt-2 block w-28 font-semibold tracking-[0.5px] text-secondary tabular-nums")}>
            {String(index + 1).padStart(2, "0")}
          </span>
        ) : undefined,
        label: item.title,
        panel: <RichText text={item.description} className={cn("pb-24", !flush && "-mt-8", numbered && "pl-44", dark && "text-neutral-8")} />,
      }))}
    />
  );
}

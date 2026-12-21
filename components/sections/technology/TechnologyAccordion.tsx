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
  openId: string | null;
  onOpenChange: (id: string | null) => void;
}

/** Ruled accordion of the technology sections (Figma Template B). */
export default function TechnologyAccordion({ items, dark = false, numbered = false, openId, onOpenChange }: TechnologyAccordionProps) {
  const line = dark ? "border-white/16" : "border-neutral-9";
  return (
    <Accordion
      openId={openId}
      onOpenChange={onOpenChange}
      className={cn("border-b", line)}
      itemClassName={cn("border-t", line)}
      triggerClassName={cn("cursor-pointer items-center gap-16 py-24", dark ? "text-white" : "text-neutral-1")}
      labelClassName="text-h5 font-semibold"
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
        panel: <RichText text={item.description} className={cn("-mt-8 pb-24", numbered && "pl-44", dark && "text-neutral-8")} />,
      }))}
    />
  );
}

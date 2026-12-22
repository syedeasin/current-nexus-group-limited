"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Image from "@/components/ui/Picture";
import Button, { BUTTON_ICON_SIZE } from "@/components/ui/Button";
import { ArrowRight } from "@/components/icons/ArrowRight";
import { cn } from "@/lib/utils";

export interface TabEntry {
  id: string;
  tab: string;
  title: string;
  image: string;
  imageAlt: string;
  specs: { label: string; value: string }[];
  buttonLabel: string;
  buttonHref: string;
}

/**
 * Pill tabs over one panel: photo left, title, spec blocks and a gold button
 * right; photo on top below 1024 (Figma 08 project tabs 775:81586, VPP
 * scenarios 775:80071). Arrow keys move between tabs.
 */
export default function TabsPanel({ entries, label, muted }: { entries: TabEntry[]; label: string; muted: boolean }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = entries[active];
  if (!current) return null;

  function onKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (index + step + entries.length) % entries.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="flex flex-col gap-24 md:gap-32">
      <div role="tablist" aria-label={label} className="flex flex-wrap gap-8">
        {entries.map((entry, index) => {
          const selected = index === active;
          return (
            <button
              key={entry.id}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${entry.id}`}
              aria-selected={selected}
              aria-controls={`${base}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => onKey(event, index)}
              className={cn(
                "rounded-full px-16 py-10 text-[14px] leading-[20px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary md:px-20 md:py-12 md:text-[15px] md:leading-[22px]",
                selected ? "bg-neutral-1 text-white" : cn("text-primary hover:bg-neutral-10", muted ? "bg-white" : "bg-surface-2")
              )}
            >
              {entry.tab}
            </button>
          );
        })}
      </div>
      <div
        role="tabpanel"
        id={`${base}-panel`}
        aria-labelledby={`${base}-tab-${current.id}`}
        className={cn("flex flex-col overflow-hidden rounded-24 lg:flex-row", muted ? "bg-white" : "bg-surface-2")}
      >
        <div key={current.id} className="relative h-220 w-full shrink-0 animate-[fade-in_250ms_ease-out] bg-neutral-10 motion-reduce:animate-none md:h-340 lg:h-auto lg:min-h-377 lg:w-[53%] xl:w-572 min-[90rem]:w-636 min-[100rem]:w-700">
          {current.image ? <Image src={current.image} alt={current.imageAlt} fill sizes="(min-width: 1024px) 700px, 100vw" className="object-cover" /> : null}
        </div>
        <div className="flex flex-1 flex-col justify-center gap-16 px-20 pt-24 pb-28 md:p-32 lg:gap-20 min-[90rem]:p-48">
          <h3 className="text-[20px] leading-[28px] font-semibold tracking-[-0.8px] text-pretty text-neutral-1 lg:text-[24px] lg:leading-[32px] min-[90rem]:text-[28px] min-[90rem]:leading-[36px] min-[90rem]:tracking-[-1px]">
            {current.title}
          </h3>
          {current.specs.map((spec) => (
            <div key={spec.label} className="flex flex-col gap-4">
              <p className="text-[12px] leading-[16px] font-semibold tracking-[1px] text-neutral-5 uppercase">{spec.label}</p>
              <p className="text-[15px] leading-[22px] font-medium text-neutral-1">{spec.value}</p>
            </div>
          ))}
          {current.buttonLabel && current.buttonHref ? (
            <Button href={current.buttonHref} className="mt-4 w-full min-[481px]:w-fit">
              {current.buttonLabel}
              <ArrowRight size={BUTTON_ICON_SIZE} />
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import ArrowLink from "@/components/ui/ArrowLink";
import { BODY_TEXT, CAPTION_TEXT } from "@/components/ui/RichText";
import Datasheets from "@/components/sections/technology/Datasheets";
import ModuleDiagram from "@/components/sections/technology/ModuleDiagram";
import type { ModuleFormat } from "@/components/sections/technology/Formats";
import { cn } from "@/lib/utils";

interface FormatTabsProps {
  formats: ModuleFormat[];
  labels: { spec: string; use: string; sheets: string };
  ariaLabel: string;
}

/** The formats on phones and tablets (Figma Template B): scrolling chips and one panel at a time. */
export default function FormatTabs({ formats, labels, ariaLabel }: FormatTabsProps) {
  const [active, setActive] = useState(0);
  const rowRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const format = formats[active] ?? formats[0];
  if (!format) return null;

  function select(index: number) {
    setActive(index);
    const row = rowRef.current;
    const tab = row?.querySelectorAll<HTMLButtonElement>("[role=tab]")[index];
    if (!row || !tab) return;
    tab.focus({ preventScroll: true });
    // Bring a chip that is cut off by the edge into the row, without moving the page.
    row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }

  function handleKeyDown(event: KeyboardEvent, index: number) {
    const last = formats.length - 1;
    const targets: Record<string, number> = { ArrowRight: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last };
    if (!(event.key in targets)) return;
    event.preventDefault();
    select(targets[event.key]);
  }

  const facts = [
    { label: labels.spec, value: format.spec },
    { label: labels.use, value: format.use },
  ].filter((fact) => fact.value);

  return (
    <div className="flex flex-col gap-20">
      <div ref={rowRef} className="relative -mx-[var(--gutter)] -mt-4 overflow-x-auto px-[var(--gutter)] py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div role="tablist" aria-label={ariaLabel} className="flex w-max gap-8">
          {formats.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`${baseId}-tab-${index}`}
              aria-selected={index === active}
              aria-controls={`${baseId}-panel`}
              tabIndex={index === active ? 0 : -1}
              onClick={() => select(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={cn(
                CAPTION_TEXT,
                "h-40 shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-20 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary motion-reduce:transition-none",
                index === active ? "border-neutral-1 bg-neutral-1 text-white" : "border-neutral-10 bg-white text-neutral-3 hover:border-neutral-8"
              )}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <div role="tabpanel" id={`${baseId}-panel`} aria-labelledby={`${baseId}-tab-${active}`} className="overflow-hidden rounded-16 border border-neutral-9">
        <div className="flex min-h-96 items-center gap-16 bg-surface-2 px-20 py-4 md:px-24">
          <ModuleDiagram spec={format.diagram} scale={0.525} />
          <div className="flex min-w-0 flex-col gap-8 py-16">
            <p className={cn(CAPTION_TEXT, "text-neutral-4")}>{format.tag}</p>
            <h3 className="text-[20px] font-semibold leading-[28px] tracking-[-0.8px] text-neutral-1">{format.name}</h3>
          </div>
        </div>
        <dl>
          {facts.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-4 border-t border-neutral-9 px-20 py-16 md:px-24">
              <dt className={cn(CAPTION_TEXT, "text-neutral-4")}>{fact.label}</dt>
              <dd className={cn(BODY_TEXT, "text-neutral-3")}>{fact.value}</dd>
            </div>
          ))}
        </dl>
        {(format.linkLabel && format.linkHref) || format.datasheets.length > 0 ? (
          <div className="flex flex-col items-start gap-8 border-t border-neutral-9 px-20 py-14 md:px-24">
            <ArrowLink href={format.linkHref} label={format.linkLabel} />
            {/* Keyed so an open list does not stay open when the format changes. */}
            <Datasheets key={format.id} sheets={format.datasheets} label={labels.sheets} name={format.name} />
          </div>
        ) : null}
      </div>
    </div>
  );
}

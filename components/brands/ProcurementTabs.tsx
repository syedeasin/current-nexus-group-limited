"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Image from "@/components/ui/Picture";
import { BODY_TEXT } from "@/components/ui/RichText";
import { cn } from "@/lib/utils";
import type { BrandTextItem } from "@/lib/brands/content";

/** Procurement steps (Figma "Support tabs"): choosing a step fades to its photo in 300ms. */
export default function ProcurementTabs({ steps, label }: { steps: BrandTextItem[]; label: string }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const targets: Record<string, number> = { ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: steps.length - 1 };
    if (!(event.key in targets)) return;
    event.preventDefault();
    const next = (targets[event.key] + steps.length) % steps.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="flex flex-col gap-24 lg:grid lg:grid-cols-2 lg:items-start lg:gap-48 xl:grid-cols-[minmax(0,1fr)_480px]">
      {/* Photo above the steps on phones and tablets, beside them from 1024. */}
      <div className="relative h-320 w-full overflow-hidden rounded-24 bg-neutral-2 lg:order-2 lg:h-full lg:min-h-434">
        {steps.map((step, index) => (
          <div
            key={step.id}
            role="tabpanel"
            id={`${baseId}-panel-${step.id}`}
            aria-labelledby={`${baseId}-tab-${step.id}`}
            className={cn(
              "absolute inset-0 transition-[opacity,visibility] duration-[var(--dur-header)] ease-[var(--ease-out)] motion-reduce:transition-none",
              index !== active && "invisible opacity-0"
            )}
          >
            {step.image ? <Image src={step.image} alt="" fill sizes="(min-width: 1024px) 480px, 90vw" className="object-cover" /> : null}
          </div>
        ))}
      </div>
      <div role="tablist" aria-orientation="vertical" aria-label={label} className="flex flex-col">
        {steps.map((step, index) => {
          const selected = index === active;
          return (
            <button
              key={step.id}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${step.id}`}
              aria-controls={`${baseId}-panel-${step.id}`}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={cn(
                "flex w-full cursor-pointer items-start gap-20 border-b p-24 text-left transition-colors duration-[var(--dur-header)] ease-[var(--ease-out)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary motion-reduce:transition-none",
                selected ? "rounded-16 border-transparent bg-neutral-2" : "border-white/16 last:border-transparent hover:bg-white/5"
              )}
            >
              <span aria-hidden="true" className={cn("w-40 shrink-0 text-h5 font-semibold tabular-nums", selected ? "text-secondary" : "text-neutral-7")}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="flex min-w-0 flex-col gap-8">
                <span className="text-h5 font-semibold text-white">{step.title}</span>
                <span className={cn(BODY_TEXT, "text-pretty text-neutral-8")}>{step.body}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

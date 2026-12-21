"use client";

import { createElement, useId, useState } from "react";
import { Plus, ShieldCheck } from "lucide-react";
import Image from "@/components/ui/Picture";
import ArrowLink from "@/components/ui/ArrowLink";
import { ArrowRight } from "@/components/icons/ArrowRight";
import { pageIcon } from "@/lib/page-content/icons";
import { cn } from "@/lib/utils";

export interface Advantage {
  id: string;
  icon: string;
  title: string;
  body: string;
  cta: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  /** Short label on the photo. */
  badge: string;
}

/**
 * The six advantages (Figma part 07): an accordion with one row open, and a
 * photo beside it (below it on phones and tablets) that follows the open row.
 */
export default function AdvantageExplorer({ items }: { items: Advantage[] }) {
  const [active, setActive] = useState(0);
  // Photos load the first time their row opens.
  const [seen, setSeen] = useState<number[]>([0]);
  const baseId = useId();
  const current = items[active];
  if (!current) return null;

  function open(index: number) {
    setActive(index);
    setSeen((before) => (before.includes(index) ? before : [...before, index]));
  }

  return (
    <div className="grid gap-32 lg:grid-cols-[minmax(0,496fr)_minmax(0,360fr)] lg:gap-40 xl:grid-cols-[minmax(0,576fr)_minmax(0,440fr)] xl:gap-64 min-[90rem]:grid-cols-[minmax(0,620fr)_minmax(0,500fr)] min-[90rem]:gap-80">
      <div className="flex flex-col">
        {items.map((item, index) => {
          const selected = index === active;
          return (
            <div key={item.id} className="border-b border-neutral-10 py-20 md:py-22">
              <h3>
                <button
                  type="button"
                  id={`${baseId}-tab-${index}`}
                  aria-expanded={selected}
                  aria-controls={`${baseId}-panel-${index}`}
                  onClick={() => open(index)}
                  className={cn(
                    "flex w-full items-center gap-12 rounded-8 text-left transition-colors duration-[var(--dur-base)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary motion-reduce:transition-none md:gap-16",
                    selected ? "text-neutral-1" : "cursor-pointer text-neutral-4 hover:text-neutral-1"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex size-40 shrink-0 items-center justify-center rounded-[10px] text-neutral-1 transition-colors duration-[var(--dur-base)] motion-reduce:transition-none",
                      selected ? "bg-secondary" : "bg-neutral-1/6"
                    )}
                  >
                    {createElement(pageIcon(item.icon), { size: 18, strokeWidth: 1.5 })}
                  </span>
                  <span className={cn("min-w-0 flex-1 text-pretty text-[16px] leading-[26px] tracking-[-0.4px] md:text-[17px] xl:text-[18px] xl:leading-[28px]", selected ? "font-semibold" : "font-medium")}>
                    {item.title}
                  </span>
                  {selected ? <ArrowRight size={20} className="shrink-0" /> : <Plus size={20} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-neutral-1" />}
                </button>
              </h3>
              <div
                id={`${baseId}-panel-${index}`}
                role="region"
                aria-labelledby={`${baseId}-tab-${index}`}
                inert={!selected}
                className={cn(
                  "grid transition-[grid-template-rows] duration-[var(--dur-base)] ease-out motion-reduce:transition-none",
                  selected ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                )}
              >
                <div className="-mx-4 overflow-hidden px-4">
                  <p className="max-w-560 pt-16 text-pretty text-[16px] font-medium leading-[24px] tracking-[-0.5px] text-neutral-4">{item.body}</p>
                  <ArrowLink href={item.ctaHref} label={item.cta} className="mt-12 mb-2" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="relative h-300 w-full overflow-hidden rounded-[28px] bg-neutral-10 md:h-420 lg:h-full lg:min-h-662">
        {items.map((item, index) =>
          seen.includes(index) && item.image ? (
            <Image
              key={item.id}
              src={item.image}
              alt={index === active ? item.imageAlt : ""}
              aria-hidden={index !== active}
              fill
              sizes="(min-width: 1024px) 1100px, 130vw"
              className={cn(
                "object-cover transition-opacity duration-500 ease-out motion-reduce:transition-none",
                index === 0 && "lg:object-[92%_center]",
                index === active ? "opacity-100" : "opacity-0"
              )}
            />
          ) : null
        )}
        {current.badge ? (
          <p className="absolute bottom-24 left-24 flex min-h-56 max-w-[calc(100%-48px)] items-center gap-12 rounded-16 bg-neutral-1 px-20 py-12 text-[15px] font-semibold leading-[24px] tracking-[-0.4px] text-white">
            <ShieldCheck size={20} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-secondary" />
            {current.badge}
          </p>
        ) : null}
      </div>
    </div>
  );
}

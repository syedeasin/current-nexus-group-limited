"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface TocItem {
  id: string;
  label: string;
  /** Sub-section (e.g. "2.1 …"): indented under its parent. */
  sub: boolean;
}

/** Just below where a heading lands after a jump (scroll margin 120–140px). */
const READING_LINE_PX = 180;

/**
 * "On this page" list for long pages (articles, legal). Highlights the section being read
 * (scroll spy) and jumps to a section on click.
 */
export default function PageToc({ items, label }: { items: TocItem[]; label: string }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const targets = items.map((item) => document.getElementById(item.id)).filter((el): el is HTMLElement => Boolean(el));
    if (targets.length === 0) return;

    // The section being read is the last one whose top has passed under the header.
    let frame = 0;
    const update = () => {
      frame = 0;
      const passed = targets.filter((target) => target.getBoundingClientRect().top <= READING_LINE_PX);
      setActive((passed.at(-1) ?? targets[0]).id);
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  return (
    <nav aria-label={label} className="flex flex-col gap-16">
      <p className="text-[14px] font-medium uppercase leading-[20px] tracking-[1px] text-neutral-4">{label}</p>
      <ol className="flex flex-col border-l border-neutral-9">
        {items.map((item) => {
          const current = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={current ? "location" : undefined}
                className={cn(
                  "-ml-px block border-l-2 py-8 pr-8 text-[15px] leading-[22px] tracking-[-0.5px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary motion-reduce:transition-none",
                  item.sub ? "pl-32" : "pl-16",
                  current ? "border-accent font-semibold text-neutral-1" : "border-transparent font-medium text-neutral-3 hover:text-neutral-1"
                )}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

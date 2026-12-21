"use client";

import { useEffect, useRef } from "react";
import Container from "@/components/layout/Container";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export interface NewsTab {
  href: string;
  label: string;
}

/** Links between the News Room sections (Figma "Page nav"). On phones the row scrolls sideways. */
export default function NewsTabs({ tabs, current, label }: { tabs: NewsTab[]; current: string; label: string }) {
  const listRef = useRef<HTMLUListElement | null>(null);

  // Small screens: start with the current tab in view.
  useEffect(() => {
    const list = listRef.current;
    const tab = list?.querySelector<HTMLElement>("[aria-current]");
    if (list && tab) list.scrollLeft = tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2;
  }, [current]);

  return (
    <nav aria-label={label} className="w-full bg-white pt-32 md:pt-40 xl:pt-48">
      <Container>
        <ul
          ref={listRef}
          className="relative flex gap-24 overflow-x-auto shadow-[inset_0_-1px_0_var(--color-neutral-9)] md:gap-32 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {tabs.map((tab) => {
            const active = tab.href === current;
            return (
              <li key={tab.href} className="shrink-0">
                <Link
                  href={tab.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "block whitespace-nowrap border-b-2 py-14 text-[15px] leading-[22px] tracking-[-0.5px] transition-colors duration-[var(--dur-fast)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary motion-reduce:transition-none",
                    active ? "border-accent font-semibold text-neutral-1" : "border-transparent font-medium text-neutral-3 hover:text-neutral-1"
                  )}
                >
                  {tab.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </nav>
  );
}

"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Container from "@/components/layout/Container";
import { getLenis } from "@/lib/motion/lenis-instance";
import { cn } from "@/lib/utils";

export interface SectionNavLink {
  id: string;
  label: string;
  href: string;
}

/**
 * In-page section menu under a product page's banner (Module Formats ·
 * Technology · … · Project Inquiry). It sticks to the top of the window while
 * the page scrolls and underlines the section currently in view (Figma "Page
 * nav"); on phones the row scrolls sideways.
 */
export default function SectionNav({ label, links }: { label: string; links: SectionNavLink[] }) {
  const [current, setCurrent] = useState<string | null>(links[0]?.href ?? null);
  const navRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);

  // Jumping up brings the site header back over the page, so the section has
  // to land below both bars; jumping down hides the header, so only this menu
  // needs clearing. Focus moves to the section, as a native anchor jump would.
  function handleJump(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (!href.startsWith("#")) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    event.preventDefault();
    // Keep Lenis's own anchor handler (fixed 100px offset) from also firing.
    event.stopPropagation();
    const top = target.getBoundingClientRect().top + window.scrollY;
    const headerHeight = window.matchMedia("(min-width: 1280px)").matches ? 88 : 56;
    const offset = (navRef.current?.offsetHeight ?? 64) + (top < window.scrollY ? headerHeight : 0) + 8;
    const destination = Math.max(0, top - offset);
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(destination);
    else window.scrollTo({ top: destination, behavior: "auto" });
    window.history.replaceState(null, "", href);
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }

  useEffect(() => {
    const targets = links
      .map((link) => (link.href.startsWith("#") ? document.getElementById(link.href.slice(1)) : null))
      .filter((node): node is HTMLElement => Boolean(node));
    if (targets.length === 0) return;

    // The current section is the last one whose top has passed 40% of the window;
    // over the banner, before any has, it is the first.
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      const passed = targets.filter((node) => node.getBoundingClientRect().top <= line);
      setCurrent(`#${(passed.at(-1) ?? targets[0]).id}`);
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
  }, [links]);

  // On small screens, keep the marked tab in view as the page scrolls.
  useEffect(() => {
    const list = listRef.current;
    const tab = list?.querySelector<HTMLElement>("[aria-current]");
    if (list && tab) list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }, [current]);

  return (
    <nav ref={navRef} aria-label={label} className="sticky top-0 z-30 w-full border-b border-neutral-9 bg-white transition-[top] duration-300 ease-out motion-reduce:transition-none [html[data-header=shown]_&]:top-56 xl:[html[data-header=shown]_&]:top-88">
      <Container>
        <ul ref={listRef} className="relative -mx-[var(--gutter)] flex gap-24 overflow-x-auto px-[var(--gutter)] lg:gap-32 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {links.map((link) => {
            const active = current === link.href;
            return (
              <li key={link.id} className="shrink-0">
                <a
                  href={link.href}
                  onClick={(event) => handleJump(event, link.href)}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "inline-flex h-58 items-center whitespace-nowrap border-b-2 text-[15px] leading-[24px] transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary",
                    active ? "border-neutral-1 font-semibold text-neutral-1" : "border-transparent font-medium text-neutral-3 hover:text-neutral-1"
                  )}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </Container>
    </nav>
  );
}

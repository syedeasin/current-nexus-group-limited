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
 * the page scrolls and marks the section currently in view; on phones the
 * row scrolls sideways.
 */
export default function SectionNav({ label, links }: { label: string; links: SectionNavLink[] }) {
  const [current, setCurrent] = useState<string | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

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

    // A section counts as current once its top passes the upper third of the window.
    const observer = new IntersectionObserver(
      (records) => {
        const visible = records.filter((record) => record.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setCurrent(`#${visible[0].target.id}`);
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    targets.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [links]);

  return (
    <nav ref={navRef} aria-label={label} className="sticky top-0 z-30 w-full border-b border-neutral-10 bg-white/95 backdrop-blur-md transition-[top] duration-300 ease-out motion-reduce:transition-none [html[data-header=shown]_&]:top-56 xl:[html[data-header=shown]_&]:top-88">
      <Container>
        <ul className="-mx-4 flex gap-4 overflow-x-auto py-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {links.map((link) => {
            const active = current === link.href;
            return (
              <li key={link.id} className="shrink-0">
                <a
                  href={link.href}
                  onClick={(event) => handleJump(event, link.href)}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "inline-flex h-40 items-center whitespace-nowrap rounded-full px-16 text-p4 font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary",
                    active ? "bg-neutral-1 text-white" : "text-neutral-3 hover:bg-surface-2 hover:text-neutral-1"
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

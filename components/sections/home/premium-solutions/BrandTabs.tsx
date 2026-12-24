"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import Heading from "@/components/ui/Heading";
import Image from "@/components/ui/Picture";
import ProductCard from "@/components/ui/ProductCard";
import Reveal from "@/components/ui/Reveal";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { cascade } from "@/lib/motion/timing";
import { cn } from "@/lib/utils";

interface BrandTabProduct {
  key: string;
  title: string;
  image: string;
  href: string;
}

interface BrandTabItem {
  id: string;
  label: string;
  title: string;
  products: BrandTabProduct[];
}

interface BrandTabsProps {
  brands: BrandTabItem[];
  railAriaLabel: string;
}

/** Matches the lg breakpoint: the rail is a vertical column from 1024 (Figma) and a horizontal, scrollable row of tabs below it. */
const DESKTOP_QUERY = "(min-width: 1024px)";

/** Figma "Icon / chevron-right" (node 491:1281), gold, on the active desktop tab. */
const ACTIVE_TAB_CHEVRON = "/images/home/tier-1-brands/chevron-right.svg";

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default function BrandTabs({
  brands,
  railAriaLabel,
}: BrandTabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const isDesktop = useMediaQuery(DESKTOP_QUERY, true);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const railRef = useRef<HTMLDivElement>(null);
  const baseId = useId();

  // Below 1024 the rail scrolls sideways: keep the active tab in view without
  // scrolling the page itself (scrollIntoView would also move the window).
  useEffect(() => {
    if (isDesktop) return;
    const rail = railRef.current;
    const node = tabRefs.current[activeIndex];
    if (!rail || !node) return;
    const target = node.offsetLeft - (rail.clientWidth - node.offsetWidth) / 2;
    rail.scrollTo({
      left: Math.max(0, target),
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }, [activeIndex, isDesktop]);

  // Every brand panel stays mounted (see the stacked grid below), so switching
  // is a pure crossfade — no unmount, no image reload, no blank gap.
  const selectTab = (index: number) => {
    if (index === activeIndex) return;
    setActiveIndex(index);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const nextKey = isDesktop ? "ArrowDown" : "ArrowRight";
    const prevKey = isDesktop ? "ArrowUp" : "ArrowLeft";

    let next = activeIndex;
    if (event.key === nextKey) next = activeIndex + 1;
    else if (event.key === prevKey) next = activeIndex - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = brands.length - 1;
    else return;

    event.preventDefault();
    next = (next + brands.length) % brands.length;
    selectTab(next);
    tabRefs.current[next]?.focus();
  };

  return (
    // Figma Row: rail beside the card from 1024 (48px apart at 1024, 64 at
    // 1280, 80 from 1440); stacked 24px apart below.
    <div className="flex w-full flex-col items-start gap-24 lg:flex-row lg:gap-48 xl:gap-64 min-[90rem]:gap-80">
      <Reveal
        as="div"
        delay={cascade(2)}
        className="w-full min-w-0 shrink-0 lg:w-240 xl:w-272"
      >
        <div
          ref={railRef}
          role="tablist"
          aria-label={railAriaLabel}
          aria-orientation={isDesktop ? "vertical" : "horizontal"}
          className="brand-rail-scroll flex items-start overflow-x-auto lg:flex-col lg:overflow-visible"
        >
          {brands.map((brand, index) => {
            const active = index === activeIndex;
            return (
              <button
                key={brand.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${brand.id}`}
                aria-selected={active}
                aria-controls={`${baseId}-panel-${brand.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => selectTab(index)}
                onMouseEnter={() => selectTab(index)}
                onKeyDown={handleKeyDown}
                className={cn(
                  // Figma Tab: 18/28 (-0.5) label, 16px top/bottom, 20px sides
                  // (16px right on the desktop column), min 44px tall.
                  "relative flex min-h-44 shrink-0 items-center justify-between whitespace-nowrap px-20 py-16 text-left text-[18px] leading-[28px] tracking-[-0.5px] transition-colors duration-[var(--dur-base)] ease-[var(--ease-out)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary motion-reduce:transition-none lg:w-full lg:pr-16",
                  active
                    ? // Active: white fill, gold 2px rule (bottom in the row, left
                      // in the column, where the left padding drops to 18).
                      "border-b-2 border-secondary bg-white font-semibold text-neutral-1 lg:border-b-0 lg:border-l-2 lg:pl-18"
                    : "border-b border-white/10 font-medium text-neutral-8 hover:text-white"
                )}
              >
                {brand.label}
                {active ? (
                  <Image
                    src={ACTIVE_TAB_CHEVRON}
                    alt=""
                    aria-hidden="true"
                    width={20}
                    height={20}
                    className="hidden size-20 shrink-0 lg:block"
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </Reveal>

      <Reveal as="div" delay={cascade(2)} className="w-full min-w-0 flex-1">
        {/* Figma Card: white, 16px radius, 1px white border; 20px padding on
            phones, 40px from 768. */}
        <div className="flex w-full flex-col rounded-16 border border-white bg-white p-20 md:p-40">
          {/* Stacked panels: inactive brands are lifted out of flow, so the card
              hugs the active brand (Figma) instead of the longest product title. */}
          <div className="relative grid w-full">
            {brands.map((brand, index) => {
              const isActive = index === activeIndex;

              return (
                <div
                  key={brand.id}
                  role="tabpanel"
                  id={`${baseId}-panel-${brand.id}`}
                  aria-labelledby={`${baseId}-tab-${brand.id}`}
                  aria-hidden={!isActive}
                  tabIndex={isActive ? 0 : -1}
                  inert={!isActive}
                  className={cn(
                    "col-start-1 row-start-1 flex w-full min-w-0 flex-col gap-24 transition-[opacity,transform] ease-out motion-reduce:translate-y-0 motion-reduce:transition-none",
                    isActive
                      ? "z-10 translate-y-0 opacity-100 duration-[250ms]"
                      : "absolute inset-x-0 top-0 z-0 translate-y-[6px] opacity-0 duration-[200ms] pointer-events-none"
                  )}
                >
                  <Heading level={3} size="h3" className="text-neutral-1">
                    {brand.title}
                  </Heading>

                  {/* Figma Card grid: a sideways-scrolling row of 200px cards
                      (12px apart) on phones; three columns 24px apart from 768
                      (49px in the 1440 frame). */}
                  {/* -my-8/py-8 give the hover lift and focus ring room inside
                      the scroller without changing the layout. */}
                  <div className="brand-rail-scroll -my-8 flex gap-12 overflow-x-auto py-8 md:my-0 md:grid md:py-0 md:grid-cols-3 md:gap-24 md:overflow-visible">
                    {brand.products.map((product) => (
                      <ProductCard
                        key={product.key}
                        href={product.href}
                        image={product.image}
                        title={product.title}
                        className="w-200 shrink-0 md:w-full"
                        imageAspectClassName="aspect-[280/332]"
                        imageBgClassName="bg-neutral-2"
                        imageBorderClassName="border border-neutral-3"
                        imageSizes="(min-width: 768px) 280px, 200px"
                        // Trimmed cutouts (images/client/home/premium), each
                        // contained in the same padded frame: every panel
                        // stands the same height with an even margin all round.
                        imageFrameClassName="inset-16 md:inset-24"
                        splitTitle
                        // Caption: 16px above the title to 1023px (block min 56),
                        // 20px from 1024 with two title lines reserved.
                        infoClassName="min-h-56 gap-0 px-0 pt-16 sm:px-0 sm:pt-16 lg:min-h-0 lg:pt-20"
                        titleClassName="text-[16px] leading-[24px] tracking-[-0.3px] min-[100rem]:text-[18px] min-[100rem]:leading-[26px] min-[100rem]:tracking-[-0.4px] text-neutral-1 group-hover:text-neutral-1 group-focus-visible:text-neutral-1 lg:min-h-48 min-[100rem]:min-h-52"
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </div>
  );
}

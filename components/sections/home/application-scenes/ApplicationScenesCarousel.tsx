"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/ui/Reveal";
import SceneCard from "@/components/ui/SceneCard";
import Carousel, { type CarouselHandle, type CarouselScrollState } from "@/components/ui/Carousel";
import { ArrowLeft } from "@/components/icons/ArrowLeft";
import { ArrowRight } from "@/components/icons/ArrowRight";
import { stagger, CONTENT_BASE_DELAY_MS } from "@/lib/motion/timing";
import { cn } from "@/lib/utils";

interface ApplicationScenesCarouselCard {
  key: string;
  title: string;
  description: string;
  image: string;
  href?: string;
}

interface ApplicationScenesCarouselProps {
  cards: ApplicationScenesCarouselCard[];
  ariaLabel: string;
  previousLabel: string;
  nextLabel: string;
}

/**
 * Figma "Carousel / Arrow" (441:478): 48px circle, 1.5px border. Enabled =
 * border/divider ring with an ink arrow, hover (441:462) = neutral-11 fill and
 * neutral-8 ring; disabled = neutral-10 ring with a neutral-8 arrow.
 */
function arrowClass(enabled: boolean) {
  return cn(
    "flex size-48 shrink-0 items-center justify-center rounded-full border-[1.5px] bg-transparent outline-none",
    "transition-[background-color,border-color,transform] duration-200 ease-out motion-reduce:transition-none",
    "focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2",
    enabled
      ? "border-border-divider text-neutral-1 hover:border-neutral-8 hover:bg-neutral-11 focus-visible:border-neutral-8 focus-visible:bg-neutral-11 active:scale-95"
      : "cursor-not-allowed border-neutral-10 text-neutral-8"
  );
}

/** Cards in view from 1024px. */
const VISIBLE_CARDS = 3;
/** One wrapped title line (32px) plus the track's 4px bottom padding; keeps 8px clear under the tallest card. */
const MAX_PAGINATION_LIFT_PX = 36;

/**
 * Homepage Scene of Applications track (Figma: Section / Applications).
 *
 * - From 1024px three cards fill the content column exactly (24px gaps), no
 *   bleed: 424 / 384 / 344 / 282.67px at 1600 / 1440 / 1280 / 1024.
 * - Below 1024px the track bleeds to the right screen edge with fixed cards:
 *   296px with 24px gaps at 768, 280px with 16px gaps at 375.
 *
 * From 1024px that 40px is measured from the three cards first in view, as in
 * Figma: a later card with a two-line title would otherwise push the row down.
 *
 * One pagination row sits 40px under the cards: previous arrow, dots (active
 * 24x8 navy pill, inactive 8x8 neutral-6, 8px apart), next arrow, 24px apart.
 * Arrows, dots and the focusable track are all keyboard reachable; scrolling
 * tweens are skipped under reduced motion (useCarouselScroll).
 */
export default function ApplicationScenesCarousel({
  cards,
  ariaLabel,
  previousLabel,
  nextLabel,
}: ApplicationScenesCarouselProps) {
  const carouselRef = useRef<CarouselHandle>(null);
  const [scroll, setScroll] = useState<CarouselScrollState>({
    canScrollPrev: false,
    canScrollNext: true,
    positions: 1,
    activeIndex: 0,
  });
  const cardsRef = useRef<HTMLDivElement>(null);
  const [paginationLift, setPaginationLift] = useState(0);

  useEffect(() => {
    const root = cardsRef.current;
    if (!root) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const measure = () => {
      const heights = Array.from(root.querySelectorAll<HTMLElement>("[data-scene-card]"), (card) => card.offsetHeight);
      const inView = Math.max(0, ...heights.slice(0, VISIBLE_CARDS));
      const excess = root.offsetHeight - inView;
      setPaginationLift(desktop.matches && inView > 0 ? Math.min(Math.max(excess, 0), MAX_PAGINATION_LIFT_PX) : 0);
    };
    // Observing the cards too catches a rewrap that leaves the tallest one unchanged.
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    root.querySelectorAll("[data-scene-card]").forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [cards]);

  return (
    <div className="flex w-full flex-col gap-40">
      <div ref={cardsRef}>
        <Carousel
          ref={carouselRef}
          ariaLabel={ariaLabel}
          progressVariant="none"
          onScrollStateChange={setScroll}
          bleedRight
          trackClassName="lg:mr-0 lg:w-full"
          rowClassName="gap-16 min-[481px]:gap-16 md:gap-24 lg:gap-24 xl:gap-24"
        >
          {cards.map((card, index) => (
            <Reveal
              key={card.key}
              as="div"
              delay={stagger(index, CONTENT_BASE_DELAY_MS)}
              className="w-280 shrink-0 [scroll-snap-align:start] md:w-296 lg:w-[calc((100%-48px)/3)]"
            >
              <div data-scene-card>
                <SceneCard
                  href={card.href}
                  image={card.image}
                  title={card.title}
                  description={card.description}
                  titleClassName="text-h4"
                  descriptionClassName="min-h-56 font-medium tracking-[-0.5px] text-text-body"
                  imageSizes="(min-width: 1600px) 424px, (min-width: 1024px) 31vw, 296px"
                />
              </div>
            </Reveal>
          ))}
        </Carousel>
      </div>

      {scroll.positions > 1 && (
        <div style={{ marginTop: -paginationLift }}>
          <Reveal
            as="div"
            delay={stagger(cards.length, CONTENT_BASE_DELAY_MS)}
            className="flex items-center justify-center gap-24"
          >
            <button
              type="button"
              aria-label={previousLabel}
              aria-disabled={!scroll.canScrollPrev}
              onClick={() => scroll.canScrollPrev && carouselRef.current?.scrollPrev()}
              className={arrowClass(scroll.canScrollPrev)}
            >
              <ArrowLeft size={24} />
            </button>

            <div className="flex items-center gap-8" role="group" aria-label={ariaLabel}>
              {Array.from({ length: scroll.positions }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => carouselRef.current?.scrollTo(index)}
                  aria-label={`${index + 1} / ${scroll.positions}`}
                  aria-current={index === scroll.activeIndex ? "true" : undefined}
                  className="group flex h-24 items-center rounded-4 outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
                >
                  <span
                    className={cn(
                      "block h-8 rounded-4 transition-[width,background-color] duration-300 motion-reduce:transition-none",
                      index === scroll.activeIndex ? "w-24 bg-primary" : "w-8 bg-neutral-6 group-hover:bg-neutral-4"
                    )}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-label={nextLabel}
              aria-disabled={!scroll.canScrollNext}
              onClick={() => scroll.canScrollNext && carouselRef.current?.scrollNext()}
              className={arrowClass(scroll.canScrollNext)}
            >
              <ArrowRight size={24} />
            </button>
          </Reveal>
        </div>
      )}
    </div>
  );
}

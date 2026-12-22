"use client";

import { useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import Carousel, { type CarouselHandle, type CarouselScrollState } from "@/components/ui/Carousel";
import { ArrowLeft } from "@/components/icons/ArrowLeft";
import { ArrowRight } from "@/components/icons/ArrowRight";
import { arrowButtonClass } from "@/components/ui/arrowButton";
import { cn } from "@/lib/utils";

/** Cards in a scroll row with previous / next and position dots centred below (Figma 08, Solutions 763:57473). */
export default function CardCarousel({ label, children }: { label: string; children: ReactNode }) {
  const t = useTranslations("home.applicationScenes");
  const carousel = useRef<CarouselHandle>(null);
  const [state, setState] = useState<CarouselScrollState>({ canScrollPrev: false, canScrollNext: true, positions: 1, activeIndex: 0 });

  return (
    <div className="flex flex-col gap-32 md:gap-40">
      <Carousel ref={carousel} ariaLabel={label} progressVariant="none" rowClassName="gap-16! pb-0! lg:gap-20! xl:gap-24!" onScrollStateChange={setState}>
        {children}
      </Carousel>
      {state.positions > 1 ? (
        <div className="flex items-center justify-center gap-16">
          <button
            type="button"
            aria-label={t("previous")}
            aria-disabled={!state.canScrollPrev}
            onClick={() => state.canScrollPrev && carousel.current?.scrollPrev()}
            className={arrowButtonClass(state.canScrollPrev, "size-40")}
          >
            <ArrowLeft size={20} />
          </button>
          <div className="flex items-center gap-6" aria-hidden="true">
            {Array.from({ length: state.positions }, (_, index) => (
              <span
                key={index}
                className={cn("h-6 rounded-full transition-[width,background-color] duration-200 motion-reduce:transition-none", index === state.activeIndex ? "w-24 bg-primary" : "w-6 bg-neutral-8")}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label={t("next")}
            aria-disabled={!state.canScrollNext}
            onClick={() => state.canScrollNext && carousel.current?.scrollNext()}
            className={arrowButtonClass(state.canScrollNext, "size-40")}
          >
            <ArrowRight size={20} />
          </button>
        </div>
      ) : null}
    </div>
  );
}

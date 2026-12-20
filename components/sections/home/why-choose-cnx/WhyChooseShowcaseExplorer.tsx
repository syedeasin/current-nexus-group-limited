"use client";

import Image from "@/components/ui/Picture";
import { useState } from "react";
import { cn } from "@/lib/utils";

export interface WhyChooseReason {
  key: string;
  icon: string;
  title: string;
  body: string;
  image: string;
}

/**
 * Why choose us, row 2 (see WhyChooseShowcase). Figma: Section / Why choose us
 * (1600 419:966, 1440 472:422, 1280 473:2378, 1024 476:10360, 768 476:581,
 * 375 476:6768).
 *
 * One list at every width: the selected reason is white with its text open
 * underneath; the rest are muted with a half-opacity icon. Selecting a reason
 * (hover on desktop, click / tap / focus everywhere) cross-fades the photo to
 * that reason's own image.
 *
 * Phones and tablets: photo on top (220px / 360px tall), list 40px below.
 * From 1024px: photo left, list right, two equal columns; the photo stretches
 * to the list's height (never below 460px).
 */
export default function WhyChooseShowcaseExplorer({
  reasons,
  fallbackImage,
  imageAlt,
}: {
  reasons: WhyChooseReason[];
  fallbackImage: string;
  imageAlt: string;
}) {
  const [active, setActive] = useState(0);

  if (reasons.length === 0) return null;

  return (
    <div className="grid gap-40 lg:grid-cols-2 lg:items-stretch lg:gap-48 xl:gap-80 min-[1440px]:gap-120">
      {/* Media */}
      <div className="relative h-[220px] overflow-hidden rounded-16 bg-neutral-2 md:h-[360px] lg:h-auto lg:min-h-[460px]">
        {reasons.map((reason, index) => (
          <div
            key={reason.key}
            aria-hidden={index !== active}
            className={cn(
              "absolute inset-0 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none",
              index === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
            )}
          >
            <Image
              src={reason.image || fallbackImage}
              alt={index === active ? imageAlt : ""}
              fill
              // From 1024px the box is taller than the 16:9 photos, so object-cover
              // draws them wider than the ~600px column: ask for that width.
              sizes="(min-width: 1024px) 960px, 100vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {/* Reasons */}
      <ol className="flex flex-col" aria-label="Reasons">
        {reasons.map((reason, index) => {
          const selected = index === active;
          const panelId = `why-choose-panel-${reason.key}`;
          return (
            <li
              key={reason.key}
              className="border-b border-white/10 last:border-b-0"
              onMouseEnter={() => setActive(index)}
            >
              <h3 className="m-0">
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  aria-expanded={selected}
                  aria-controls={panelId}
                  className={cn(
                    "flex w-full items-center gap-20 py-20 text-left font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary motion-reduce:transition-none md:py-28",
                    "text-[18px] leading-[26px] tracking-[-0.5px] md:text-[22px] md:leading-[30px] lg:text-h5",
                    selected ? "text-white" : "text-neutral-6 hover:text-neutral-9"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex size-32 shrink-0 items-center justify-center transition-opacity duration-300 motion-reduce:transition-none",
                      selected ? "opacity-100" : "opacity-50"
                    )}
                  >
                    {/* 28px icon frames drawn at 32px = Figma's 32px stack (2px stroke). */}
                    <Image src={reason.icon} alt="" width={32} height={32} className="size-32" />
                  </span>
                  <span className="min-w-0 flex-1">{reason.title}</span>
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-hidden={!selected}
                className={cn(
                  "grid pl-52 transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
                  selected ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                )}
              >
                <div className="overflow-hidden">
                  <p className="pb-28 text-[16px] font-medium leading-[24px] tracking-[-0.5px] text-neutral-8">
                    {reason.body}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

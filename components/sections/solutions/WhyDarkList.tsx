"use client";

import { useState, type ReactNode } from "react";
import Image from "@/components/ui/Picture";
import { RichInline } from "@/components/ui/RichText";
import { cn } from "@/lib/utils";

export interface WhyReason {
  id: string;
  title: string;
  description: string;
  /** Number ("01") or an icon drawn by the server. */
  marker: ReactNode;
}

/**
 * Photo beside an accordion of reasons on navy (Figma 08 "Why choose CNX").
 * The first reason is open; opening another closes it. Inactive titles are
 * muted and their marker at half opacity. Photo first on phones and tablets.
 */
export default function WhyDarkList({ reasons, image, imageAlt }: { reasons: WhyReason[]; image: string; imageAlt: string }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="grid gap-40 lg:grid-cols-2 lg:items-stretch lg:gap-48 xl:gap-80 min-[90rem]:gap-120">
      <div className="relative h-220 overflow-hidden rounded-16 bg-neutral-2 md:h-360 lg:h-auto lg:min-h-460">
        {image ? <Image src={image} alt={imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" /> : null}
      </div>
      <ul className="flex flex-col">
        {reasons.map((reason, index) => {
          const selected = index === open;
          const panelId = `why-${reason.id}`;
          return (
            <li key={reason.id} className="border-b border-white/10">
              <h3 className="m-0">
                <button
                  type="button"
                  aria-expanded={selected}
                  aria-controls={panelId}
                  onClick={() => setOpen(selected ? -1 : index)}
                  className="flex w-full items-center gap-20 py-20 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary md:py-28"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex size-32 shrink-0 items-center justify-center text-[16px] font-semibold text-secondary tabular-nums transition-opacity duration-[250ms] motion-reduce:transition-none",
                      selected ? "opacity-100" : "opacity-70"
                    )}
                  >
                    {reason.marker}
                  </span>
                  <span
                    className={cn(
                      "min-w-0 flex-1 text-[18px] leading-[26px] font-semibold tracking-[-0.5px] transition-colors duration-[250ms] motion-reduce:transition-none md:text-[22px] md:leading-[30px] lg:text-[24px] lg:leading-[32px] lg:tracking-[-1.3px]",
                      selected ? "text-white" : "text-[#84868d] hover:text-neutral-9"
                    )}
                  >
                    {reason.title}
                  </span>
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-hidden={!selected}
                className={cn(
                  "grid pl-52 transition-[grid-template-rows] duration-[250ms] ease-out motion-reduce:transition-none",
                  selected ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                )}
              >
                <div className="overflow-hidden">
                  <p className="pb-20 text-[16px] leading-[24px] font-medium tracking-[-0.5px] text-[#b6b6bb] md:pb-28">
                    <RichInline text={reason.description} />
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

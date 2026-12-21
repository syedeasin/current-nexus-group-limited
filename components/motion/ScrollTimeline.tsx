"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks/useMediaQuery";
import { clamp01, lerp, subscribeToScroll } from "@/lib/motion/scroll-driver";

/** The fill follows this line of the viewport (0 = top, 1 = bottom). */
const READING_LINE = 0.62;
/** How fast the line catches up with the scroll, per second, so it runs rather than jumps. */
const FOLLOW_PER_SECOND = 5;

/**
 * Numbered steps whose connecting line fills while the visitor scrolls (Figma
 * annotation, ODM and Solutions timelines). Each direct child is a step with a
 * `[data-timeline-dot]` and, except the last, a `[data-timeline-line]`. The
 * line reads `--fill` (0 to 1); a step gets `data-reached` once the fill
 * touches its dot. With reduced motion everything is filled from the start.
 */
export default function ScrollTimeline({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLOListElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const steps = Array.from(list.children) as HTMLElement[];
    const show = (step: HTMLElement, fill: number, reached: boolean) => {
      step.style.setProperty("--fill", fill.toFixed(4));
      step.toggleAttribute("data-reached", reached);
    };
    if (reducedMotion) {
      steps.forEach((step) => show(step, 1, true));
      return;
    }

    let filled = 0;
    let last = performance.now();
    return subscribeToScroll(() => {
      const now = performance.now();
      const follow = 1 - Math.exp((-FOLLOW_PER_SECOND * (now - last)) / 1000);
      last = now;
      const top = list.getBoundingClientRect().top;
      if (top > window.innerHeight || top + list.offsetHeight < 0) return;
      const target = clamp01((window.innerHeight * READING_LINE - top) / list.offsetHeight) * list.offsetHeight;
      if (Math.abs(target - filled) < 0.3 && filled !== 0) return;
      filled = lerp(filled, target, follow);
      for (const step of steps) {
        const line = step.querySelector<HTMLElement>("[data-timeline-line]");
        const start = step.getBoundingClientRect().top - top;
        const lineStart = line ? line.getBoundingClientRect().top - top : 0;
        show(step, line ? clamp01((filled - lineStart) / Math.max(line.offsetHeight, 1)) : 0, filled > start);
      }
    });
  }, [reducedMotion]);

  return (
    <ol ref={ref} className={className}>
      {children}
    </ol>
  );
}

/** Dot and line of one step; place it first inside the step's `group/step` element. */
export function TimelineMarker({ label }: { label: string }) {
  return (
    <span aria-hidden="true" className="flex w-40 shrink-0 flex-col items-center">
      <span
        data-timeline-dot
        className="flex size-40 shrink-0 items-center justify-center rounded-full border-[1.5px] border-primary text-[14px] leading-[20px] font-semibold tracking-[-0.5px] text-primary tabular-nums transition-colors duration-[var(--dur-slow)] ease-[var(--ease-out)] group-data-reached/step:bg-primary group-data-reached/step:text-white motion-reduce:transition-none"
      >
        {label}
      </span>
      <span data-timeline-line className="relative w-1 flex-1 bg-neutral-9 group-last/step:hidden">
        <span className="absolute inset-y-0 -left-[0.5px] w-2 origin-top scale-y-(--fill,0) bg-secondary" />
      </span>
    </span>
  );
}

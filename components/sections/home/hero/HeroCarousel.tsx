"use client";

import { useEffect, useState } from "react";
import type { FocusEvent, KeyboardEvent, TouchEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Container from "@/components/layout/Container";
import Heading from "@/components/ui/Heading";
import Button, { BUTTON_ICON_SIZE } from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { ArrowRight as ArrowRightIcon } from "@/components/icons/ArrowRight";
import HeroSlideImage from "@/components/sections/home/hero/HeroSlideImage";
import { usePrefersReducedMotion } from "@/lib/hooks/useMediaQuery";
import { HERO_HEADER_OFFSET } from "@/src/layout/headerOffset";
import { HERO_HEADING_DELAY_MS } from "@/lib/motion/timing";
import { cn } from "@/lib/utils";

interface HeroCarouselSlide {
  id: string;
  image: string;
  imageMobile: string;
  overlay: "strong" | "soft";
  ctaHref: string;
  heading: string;
  body: string;
  cta: string;
}

interface HeroCarouselProps {
  slides: HeroCarouselSlide[];
  ariaLabel: string;
  previousSlideLabel: string;
  nextSlideLabel: string;
}

const AUTOPLAY_MS = 6000;
const CROSSFADE_MS = 1200;
const CROSSFADE_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Figma overlays (Hero slides, node 479:239). Below 1024px every slide uses the
 * same top + foot shade over the square photo; from 1024px the landscape photo
 * gets a top shade plus a left-to-right veil behind the copy — a stronger one
 * on the bright solar-field photo, a softer one on the dark photos.
 */
const OVERLAY_MOBILE =
  "bg-[linear-gradient(180deg,rgba(10,13,27,0)_66%,rgba(10,13,27,0.78)_100%),linear-gradient(180deg,rgba(10,13,27,0.66)_0%,rgba(10,13,27,0.34)_40%,rgba(10,13,27,0)_58%)]";
const OVERLAY_DESKTOP: Record<HeroCarouselSlide["overlay"], string> = {
  strong:
    "bg-[linear-gradient(180deg,rgba(10,13,27,0.72)_0%,rgba(10,13,27,0)_30%),linear-gradient(90deg,rgba(10,13,27,0.9)_0%,rgba(10,13,27,0.8)_34%,rgba(10,13,27,0.5)_50%,rgba(10,13,27,0)_70%)]",
  soft: "bg-[linear-gradient(180deg,rgba(10,13,27,0.55)_0%,rgba(10,13,27,0)_26%),linear-gradient(90deg,rgba(10,13,27,0.62)_0%,rgba(10,13,27,0.46)_36%,rgba(10,13,27,0)_58%)]",
};

/**
 * Figma type/display = the text-h1 token (32/40 → 48/56 → 56/64 → 64/72,
 * Semi Bold, set by Heading size "h1"). Line breaks typed in the copy are kept.
 */
const HEADING_TYPE = "w-full whitespace-pre-line text-white";

/** Figma body: 16/24 Medium -0.5 on mobile, 20/32 Medium -0.8 from 768. */
const BODY_TYPE =
  "w-full font-medium text-white text-p3 tracking-[-0.5px] md:text-p1 md:tracking-[-0.8px]";

/**
 * Text column widths from each Figma frame (375 / 768 / 1024 / 1280 / 1440 /
 * 1600), so every heading and paragraph wraps where the design does. A slide
 * added later in the dashboard reuses the last entry.
 */
const SLIDE_WIDTHS: { heading: string; body: string }[] = [
  {
    heading: "max-w-[335px] md:max-w-[640px] lg:max-w-[432px] xl:max-w-none",
    body: "w-[calc(100%+10px)] max-w-[345px] md:w-full md:max-w-[586px] lg:max-w-[432px] xl:max-w-[441px] min-[90rem]:max-w-[456px] min-[100rem]:max-w-[500px]",
  },
  {
    heading:
      "max-w-[335px] md:max-w-[640px] lg:max-w-[380px] xl:max-w-[508px] min-[90rem]:max-w-[568px] min-[100rem]:max-w-[628px]",
    body: "max-w-[335px] md:max-w-[560px] lg:max-w-[400px] xl:max-w-[483px] min-[90rem]:max-w-[540px] min-[100rem]:max-w-[560px]",
  },
  {
    heading:
      "max-w-[335px] md:max-w-[640px] lg:max-w-[560px] xl:max-w-[636px] min-[90rem]:max-w-[712px] min-[100rem]:max-w-[788px]",
    body: "max-w-[335px] md:max-w-[560px] lg:max-w-[400px] xl:max-w-[520px] min-[90rem]:max-w-[540px] min-[100rem]:max-w-[560px]",
  },
];

function ArrowButton({
  direction,
  label,
  onClick,
}: {
  direction: "prev" | "next";
  label: string;
  onClick: () => void;
}) {
  const Icon = direction === "prev" ? ArrowLeft : ArrowRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        "flex size-48 shrink-0 items-center justify-center rounded-full transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary",
        direction === "prev"
          ? "border border-neutral-5 text-white hover:bg-white/10"
          : "bg-white text-neutral-1 hover:bg-white/90"
      )}
    >
      <Icon size={24} />
    </button>
  );
}

/** Mouse pointer over the left / right half of the desktop hero: an outlined
 * circle and arrow in white, no fill (48px, hotspot centred). A faint dark
 * halo under the strokes keeps it visible on bright photos. */
const cursorSvg = (path: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="rgba(10,13,27,0.35)" stroke-width="3"><circle cx="24" cy="24" r="22"/><path d="${path}"/></g><g stroke="#fff" stroke-width="1.5"><circle cx="24" cy="24" r="22"/><path d="${path}"/></g></svg>`
  )}`;
const CURSOR_PREV = cursorSvg("M32 24H16M22 18l-6 6 6 6");
const CURSOR_NEXT = cursorSvg("M16 24h16M26 18l6 6-6 6");

/** Figma "Dots": 24px-tall hit rows, current = 28×8 gold pill, others 8px white. */
function SlideDots({
  slides,
  index,
  onSelect,
  label,
  className,
}: {
  slides: HeroCarouselSlide[];
  index: number;
  onSelect: (index: number) => void;
  label: string;
  className?: string;
}) {
  return (
    <div className={cn("pointer-events-auto flex items-center gap-8", className)} role="group" aria-label={label}>
      {slides.map((slide, slideIndex) => (
        <button
          key={slide.id}
          type="button"
          onClick={() => onSelect(slideIndex)}
          aria-label={`${slideIndex + 1} / ${slides.length}`}
          aria-current={slideIndex === index ? "true" : undefined}
          className="group flex h-24 items-center px-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
        >
          <span
            className={cn(
              "block h-8 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none",
              slideIndex === index ? "w-28 bg-secondary" : "w-8 bg-white group-hover:bg-white/70"
            )}
          />
        </button>
      ))}
    </div>
  );
}

export default function HeroCarousel({
  slides,
  ariaLabel,
  previousSlideLabel,
  nextSlideLabel,
}: HeroCarouselProps) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const autoplaying = !reducedMotion && !hovered && !focused;

  // Per-activation key for the Ken Burns zoom. Only the slide that just became
  // active gets a fresh key (monotonic, unique), which remounts its image layer
  // and restarts the @keyframes zoom from scale(1) — including when the
  // carousel loops back to slide 0. Slides that are leaving keep their key, so
  // their transform holds (animation-fill-mode) and the crossfade-out stays
  // smooth instead of snapping back to 1.
  const [zoomKeys, setZoomKeys] = useState<number[]>(() => slides.map(() => 0));

  // Bump the active slide's key during render (React's "adjust state on prop
  // change" pattern) rather than in an effect, so the remount happens before
  // paint and there's no setState-in-effect for the lint rule to flag.
  const [prevIndex, setPrevIndex] = useState(index);
  if (prevIndex !== index) {
    setPrevIndex(index);
    setZoomKeys((prev) => {
      const next = [...prev];
      next[index] = Math.max(...prev) + 1;
      return next;
    });
  }

  useEffect(() => {
    if (!autoplaying) return;
    const id = setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [autoplaying, slides.length]);

  function goTo(next: number) {
    setIndex((next + slides.length) % slides.length);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1);
    }
  }

  // Touch screens: a horizontal swipe of 40px or more changes slide.
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  function handleTouchEnd(event: TouchEvent<HTMLElement>) {
    if (touchStartX === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX;
    setTouchStartX(null);
    if (Math.abs(delta) < 40) return;
    goTo(delta < 0 ? index + 1 : index - 1);
  }

  function handleBlur(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setFocused(false);
    }
  }

  return (
    <section
      id="hero-section"
      data-hero-sentinel
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      onTouchStart={(event) => setTouchStartX(event.touches[0].clientX)}
      onTouchEnd={handleTouchEnd}
      // Exactly one screen tall, header included (it floats over the photo).
      // `svh` is the height with the phone's browser bars showing, so the dots
      // are never cut off. The minimum keeps the copy whole on very short
      // screens; the maximum stops the photo towering on portrait monitors.
      className={cn(
        "relative h-svh min-h-480 w-full overflow-hidden bg-neutral-1 md:min-h-520 xl:min-h-600 xl:max-h-[75vw]",
        HERO_HEADER_OFFSET
      )}
    >
      {/* Photos and their shades cross-fade; only the active one is visible. */}
      {slides.map((slide, slideIndex) => {
        const current = slideIndex === index;
        return (
          <div
            key={slide.id}
            aria-hidden="true"
            className="absolute inset-0 transition-opacity motion-reduce:transition-none"
            style={{
              opacity: current ? 1 : 0,
              transitionDuration: `${CROSSFADE_MS}ms`,
              transitionTimingFunction: CROSSFADE_EASE,
            }}
          >
            <div
              key={reducedMotion ? "static" : zoomKeys[slideIndex]}
              className={cn("absolute inset-0", !reducedMotion && "hero-slide-kenburns")}
              style={reducedMotion ? undefined : { animationDuration: `${AUTOPLAY_MS}ms` }}
            >
              <HeroSlideImage desktop={slide.image} mobile={slide.imageMobile} priority={slideIndex === 0} />
            </div>
            <div className={cn("absolute inset-0 lg:hidden", OVERLAY_MOBILE)} />
            <div className={cn("absolute inset-0 hidden lg:block", OVERLAY_DESKTOP[slide.overlay])} />
          </div>
        );
      })}

      {/* From 1024px: click anywhere on the left / right half to go back /
          forward; the mouse pointer turns into an arrow to say so. Keyboard
          users get the arrow keys and the (focus-only) buttons below. */}
      <div
        aria-hidden="true"
        onClick={() => goTo(index - 1)}
        className="absolute inset-y-0 left-0 z-[5] hidden w-1/2 lg:block"
        style={{ cursor: `url("${CURSOR_PREV}") 24 24, w-resize` }}
      />
      <div
        aria-hidden="true"
        onClick={() => goTo(index + 1)}
        className="absolute inset-y-0 right-0 z-[5] hidden w-1/2 lg:block"
        style={{ cursor: `url("${CURSOR_NEXT}") 24 24, e-resize` }}
      />

      {/* Copy column on the site container (Figma: 335 / 640 centred below
          1024; 64px gutters at 1024; 1080 / 1200 / 1320 wide at 1280 / 1440 /
          1600). Centred and top-aligned with the dots at the foot below 1024,
          left-aligned and vertically centred from 1024. Clicks fall through to
          the halves except on the button and the dots. */}
      <Container className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-between pt-80 pb-24 md:pt-96 md:pb-32 lg:items-start lg:justify-center lg:pt-56 lg:pb-0 xl:pt-128">
        <Reveal as="div" delay={HERO_HEADING_DELAY_MS} className="w-full">
          {/* Every slide's copy shares one grid cell and cross-fades. Announced
              politely only while autoplay is paused (WCAG 2.2.2 / 4.1.3). */}
          <div aria-live={autoplaying ? "off" : "polite"} className="grid w-full">
            {slides.map((slide, slideIndex) => {
              const current = slideIndex === index;
              const widths = SLIDE_WIDTHS[Math.min(slideIndex, SLIDE_WIDTHS.length - 1)];
              // Short laptop screens (up to 700px tall) use tighter gaps so the
              // longest slide still clears the header and the foot of the photo.
              return (
                <div
                  key={slide.id}
                  inert={!current}
                  aria-hidden={!current}
                  className={cn(
                    "col-start-1 row-start-1 flex w-full flex-col items-center gap-24 self-start text-center transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none md:gap-28 lg:items-start lg:gap-32 lg:self-center lg:text-left xl:gap-40 [@media(min-width:80rem)_and_(max-height:43.75rem)]:gap-24",
                    current ? "translate-y-0 opacity-100 delay-200" : "translate-y-12 opacity-0"
                  )}
                >
                  <div className="flex w-full flex-col items-center gap-12 md:gap-16 lg:items-start xl:gap-20 [@media(min-width:80rem)_and_(max-height:43.75rem)]:gap-12">
                    {/* Slide headlines are h2 at display size: the page h1 is the About
                        section heading (launch SEO sheet, H00). */}
                    <Heading level={2} size="h1" className={cn(HEADING_TYPE, widths.heading)}>
                      {slide.heading}
                    </Heading>
                    <p className={cn(BODY_TYPE, widths.body)}>{slide.body}</p>
                  </div>

                  <div className="flex flex-col items-center gap-32 lg:items-start [@media(min-width:80rem)_and_(max-height:43.75rem)]:gap-24">
                    {/* Figma Button / Primary: M (48px) on mobile, L (60px) from 768. */}
                    <Button
                      href={slide.ctaHref}
                      size="xl"
                      className="pointer-events-auto h-48 px-24 md:h-60 md:px-32"
                    >
                      {slide.cta}
                      <ArrowRightIcon size={BUTTON_ICON_SIZE} />
                    </Button>
                    {/* From 1024 the dots sit 32px under the button, in the centred stack. */}
                    <SlideDots
                      slides={slides}
                      index={index}
                      onSelect={goTo}
                      label={ariaLabel}
                      className="hidden lg:flex"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Below 1024 the dots sit at the foot of the photo. */}
        <SlideDots slides={slides} index={index} onSelect={goTo} label={ariaLabel} className="lg:hidden" />
      </Container>

      {/* Hidden until focused with the keyboard. */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 z-10 hidden -translate-y-1/2 lg:flex">
        <div className="cnx-container-inset flex w-full items-center justify-between">
          <div className="pointer-events-none opacity-0 transition-opacity focus-within:pointer-events-auto focus-within:opacity-100">
            <ArrowButton direction="prev" label={previousSlideLabel} onClick={() => goTo(index - 1)} />
          </div>
          <div className="pointer-events-none opacity-0 transition-opacity focus-within:pointer-events-auto focus-within:opacity-100">
            <ArrowButton direction="next" label={nextSlideLabel} onClick={() => goTo(index + 1)} />
          </div>
        </div>
      </div>
    </section>
  );
}

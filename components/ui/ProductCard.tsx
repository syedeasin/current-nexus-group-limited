"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Image from "@/components/ui/Picture";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { CARD_IMAGE_ZOOM, CARD_LIFT } from "@/lib/motion/interactions";
import { usePrefersReducedMotion, useHydrated } from "@/lib/hooks/useMediaQuery";

interface ProductCardProps {
  href: string;
  image: string;
  title: string;
  /** Tailwind aspect-ratio class for the image box. Defaults to the 318:396 card from Energy Ecosystem. */
  imageAspectClassName?: string;
  /** Fill behind the image box, visible where the photo bleeds short of the box edge. */
  imageBgClassName?: string;
  imageBorderClassName?: string;
  imageSizes?: string;
  /** Reserves two lines of title height so a row of 1-line and 2-line titles still bottoms out level (Premium Solutions). */
  reserveTwoLineTitle?: boolean;
  /** Premium Solutions' tighter caption block: no side padding, 4px gap (Figma node 29:2703). */
  compactInfo?: boolean;
  /**
   * Product shots on white (homepage Solar Panels / BESS tabs): the photo sits
   * inside the card with an even margin instead of running to the edges.
   */
  insetImage?: boolean;
  /** Replaces the image frame's position/size inside the box (default: `inset-0`, or the inset margin with `insetImage`). */
  imageFrameClassName?: string;
  /** Merged over the caption block's spacing. */
  infoClassName?: string;
  /** Replaces the title's size/wrapping classes and is merged over its colour. */
  titleClassName?: string;
  /**
   * Splits "Model · Spec" titles into two parts that wrap as wholes: one line
   * when both fit, otherwise the model on top and the spec below, so a lone
   * word or a broken model code never ends up on the last line.
   */
  splitTitle?: boolean;
  className?: string;
}

/** Words that carry a hyphen (model codes, "liquid-cooled") never break at it. */
function TitlePart({ text }: { text: string }) {
  return text.split(" ").map((word, index) => (
    <span key={`${word}-${index}`}>
      {index > 0 ? " " : null}
      {word.includes("-") ? <span className="whitespace-nowrap">{word}</span> : word}
    </span>
  ));
}

export default function ProductCard({
  href,
  image,
  title,
  imageAspectClassName = "aspect-[318/396]",
  imageBgClassName = "bg-white",
  imageBorderClassName = "border-[1.5px] border-neutral-10",
  imageSizes = "(min-width: 1280px) 318px, (min-width: 1024px) 32vw, (min-width: 480px) 45vw, 100vw",
  reserveTwoLineTitle = false,
  compactInfo = false,
  insetImage = false,
  imageFrameClassName,
  infoClassName,
  titleClassName,
  splitTitle = false,
  className,
}: ProductCardProps) {
  const titleParts = splitTitle ? title.split(/\s+·\s+/).filter(Boolean) : [title];
  const plainTitle = titleParts.join(" ");
  const reducedMotion = usePrefersReducedMotion();
  const hydrated = useHydrated();
  const imgRef = useRef<HTMLImageElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    // Cached images can finish loading before onLoad is wired up.
    if (imgRef.current?.complete) setImageLoaded(true);
  }, []);

  // SSR / no-JS / reduced-motion: render the image opaque. Otherwise fade it in
  // once it has actually loaded so it doesn't pop in mid-reveal.
  const imageShown = !hydrated || reducedMotion || imageLoaded;

  return (
    <Link
      href={href}
      aria-label={plainTitle}
      className={cn(
        "group flex w-full flex-col rounded-12",
        "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary",
        CARD_LIFT,
        className
      )}
    >
      {/* Image wrapper: fixed 12px radius + aspect ratio, never moves or animates.
          Only the <img> inside animates, and only its transform. Clipping (this
          element) and the border (the overlay below) live on separate elements —
          putting both on one element makes the clip radius and border radius
          mismatch, leaking white corners past the rounded edge. isolate +
          transform-gpu + backface-visibility:hidden force a permanent GPU layer
          at rest, otherwise corners only rasterize cleanly once a hover
          transform promotes the element. */}
      <div
        className={cn(
          "relative isolate w-full transform-gpu overflow-clip rounded-12 [backface-visibility:hidden]",
          imageBgClassName,
          imageAspectClassName
        )}
      >
        <div
          className={cn(
            "absolute overflow-hidden",
            imageFrameClassName ?? (insetImage ? "inset-16 sm:inset-24" : "inset-0")
          )}
        >
          <Image
            ref={imgRef}
            src={image}
            alt=""
            aria-hidden="true"
            fill
            sizes={imageSizes}
            onLoad={() => setImageLoaded(true)}
            // Contained, never cropped: product shots are transparent cutouts on a
            // canvas shaped like this box, with one product height per row
            // (public/images/client/products/tab and /rail), so every card matches.
            className={cn(
              insetImage ? "object-contain" : "rounded-12 object-contain",
              CARD_IMAGE_ZOOM,
              // The entrance fade is one-off; once the photo is in, only transform
              // is animated so hover never re-runs an opacity transition.
              !imageLoaded && "transition-[opacity,transform]",
              imageShown ? "opacity-100" : "opacity-0"
            )}
          />
        </div>
        {/* Border overlay: drawn on top of the already-clipped image, so the
            border never participates in clipping and can't leak a corner. */}
        <div
          aria-hidden="true"
          className={cn("pointer-events-none absolute inset-0 rounded-12", imageBorderClassName)}
        />
      </div>
      <div
        className={cn(
          "flex w-full flex-col items-center pt-12 sm:pt-20",
          compactInfo ? "gap-4" : "gap-8 sm:px-20",
          infoClassName
        )}
      >
        {/* The whole card is the link (no separate "Learn more"). Product titles
            stay on one line: on phones the size follows the screen width
            (13px at 360px, 14px from ~390px) so even "Back contact solar
            panel" fits a two-column card. Premium Solutions' brand
            products may wrap to two lines (reserveTwoLineTitle). */}
        <span
          className={cn(
            "w-full text-center font-semibold text-white transition-colors duration-[var(--dur-base)] ease-[var(--ease-out)] group-hover:text-secondary group-focus-visible:text-secondary motion-reduce:transition-none",
            titleClassName ??
              (reserveTwoLineTitle
                ? "min-h-48 text-balance text-p3 sm:min-h-56 sm:text-h6"
                : "truncate text-[clamp(12px,3.6vw,14px)] leading-[20px] sm:text-h6")
          )}
        >
          {titleParts.length > 1
            ? titleParts.map((part, index) => (
                // A plain space between the parts is where the line breaks,
                // so the second line starts flush and stays centred.
                <Fragment key={part}>
                  {index > 0 ? " " : null}
                  <span className="inline-block [text-wrap:pretty]">
                    <TitlePart text={part} />
                  </span>
                </Fragment>
              ))
            : title}
        </span>
      </div>
    </Link>
  );
}

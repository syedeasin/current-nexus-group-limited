import { preload } from "react-dom";
import { getImageProps } from "next/image";

/** Width / height breakpoint where the landscape (desktop) photo takes over. */
const DESKTOP_MEDIA = "(min-width: 1024px)";
const MOBILE_MEDIA = "(max-width: 1023.98px)";

/**
 * Rendered photo widths. The hero is one screen tall and the photo covers it,
 * so its width follows whichever side is longer: a square photo below 1024px,
 * a 16:9 one from there.
 */
const MOBILE_SIZES = "max(100vw, 100vh)";
const DESKTOP_SIZES = "max(100vw, 178vh)";

/** Full-width hero photos get the top encoding quality, like the Picture component. */
const QUALITY = 90;

interface HeroSlideImageProps {
  /** Landscape photo used from 1024px up. */
  desktop: string;
  /** Square photo used below 1024px. */
  mobile: string;
  priority?: boolean;
}

/**
 * Art-directed hero photo: a <picture> whose desktop <source> swaps the square
 * mobile crop for the landscape one at 1024px. Both copies still go through
 * the Next.js image optimizer (AVIF / WebP by Accept header), so only the one
 * matching the screen is ever downloaded.
 *
 * Crop per width, from Figma: centred below 1024, right-aligned between 1024
 * and 1279 (the 16:9 photo is wider than the banner and its right edge meets
 * the frame), centred again from 1280.
 */
export default function HeroSlideImage({ desktop, mobile, priority = false }: HeroSlideImageProps) {
  const common = { alt: "", fill: true, quality: QUALITY } as const;
  const { props: desktopProps } = getImageProps({ ...common, src: desktop, sizes: DESKTOP_SIZES });
  const { props: mobileProps } = getImageProps({
    ...common,
    src: mobile,
    sizes: MOBILE_SIZES,
    priority,
  });

  if (priority) {
    if (mobileProps.srcSet) {
      preload(mobileProps.src, {
        as: "image",
        imageSrcSet: mobileProps.srcSet,
        imageSizes: MOBILE_SIZES,
        fetchPriority: "high",
        media: MOBILE_MEDIA,
      });
    }
    if (desktopProps.srcSet) {
      preload(desktopProps.src, {
        as: "image",
        imageSrcSet: desktopProps.srcSet,
        imageSizes: DESKTOP_SIZES,
        fetchPriority: "high",
        media: DESKTOP_MEDIA,
      });
    }
  }

  return (
    <picture>
      <source media={DESKTOP_MEDIA} srcSet={desktopProps.srcSet} sizes={DESKTOP_SIZES} />
      <img
        {...mobileProps}
        alt=""
        data-nimg="fill"
        className="object-cover object-center lg:object-right xl:object-center"
      />
    </picture>
  );
}

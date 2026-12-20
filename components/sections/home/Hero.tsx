import { getTranslations } from "next-intl/server";
import HeroCarousel from "@/components/sections/home/hero/HeroCarousel";
import { entries, str } from "@/lib/page-content/read";

export default async function Hero() {
  const t = await getTranslations("home.hero");

  // Slides are an editable list (Dashboard → Pages → Homepage → Hero slider).
  // `image` is the landscape photo (1024px and up), `imageMobile` the square
  // crop used below 1024px; `overlay` picks the Figma shade ("strong" for a
  // bright photo, anything else the softer one).
  const slides = entries(t.raw("slides" as never)).map(([id, slide]) => {
    const image = str(slide, "image");
    return {
      id,
      image,
      imageMobile: str(slide, "imageMobile") || image,
      overlay: str(slide, "overlay") === "strong" ? ("strong" as const) : ("soft" as const),
      ctaHref: str(slide, "ctaHref") || "/contact",
      heading: str(slide, "heading"),
      body: str(slide, "body"),
      cta: str(slide, "cta"),
    };
  });

  return (
    <HeroCarousel
      slides={slides}
      ariaLabel={t("ariaLabel")}
      previousSlideLabel={t("previousSlide")}
      nextSlideLabel={t("nextSlide")}
    />
  );
}

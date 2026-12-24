import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import TextReveal from "@/components/motion/TextReveal";
import DotEyebrow from "@/components/ui/DotEyebrow";
import Button, { BUTTON_ICON_SIZE } from "@/components/ui/Button";
import { RichInline, toParagraphs } from "@/components/ui/RichText";
import { ArrowRight } from "@/components/icons/ArrowRight";
import { HERO_BODY_DELAY_MS, HERO_CTA_DELAY_MS, HERO_HEADING_DELAY_MS } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";
import type { MessageTree } from "@/lib/page-content/tree";
import { HERO_HEADER_OFFSET } from "@/src/layout/headerOffset";
import { cn } from "@/lib/utils";

export type SplitHeroVariant = "dark" | "glass" | "photo";

/** Figma H1 of the Solutions & Projects banners: 34 → 44 → 48 → 56 → 64 → 72. */
const H1 =
  "text-[34px] leading-[40px] tracking-[-1px] md:text-[44px] md:leading-[50px] lg:text-[48px] lg:leading-[56px] xl:text-[56px] xl:leading-[64px] xl:tracking-[-1.2px] min-[90rem]:text-[64px] min-[90rem]:leading-[73px] min-[100rem]:text-[72px] min-[100rem]:leading-[82px] min-[100rem]:tracking-[-1.44px]";

/**
 * Two-line banner title that breaks top heavy on desktop: the last two words
 * drop to the second line ("Equipment for Grid-Tied / Solar Projects"). A
 * title typed with its own line break keeps it; smaller screens wrap freely.
 */
function TopHeavyTitle({ text }: { text: string }) {
  const words = text.trim().split(/\s+/);
  if (text.includes("\n") || words.length < 5) return <>{text}</>;
  return (
    <>
      {words.slice(0, -2).join(" ")} <br className="hidden xl:inline" />
      {words.slice(-2).join(" ")}
    </>
  );
}

/** Lead copy: 16 → 17 → 18 → 19 → 20, 140%. */
const LEAD = "text-[16px] leading-[1.4] md:text-[17px] xl:text-[18px] min-[90rem]:text-[19px] min-[100rem]:text-[20px]";

function Buttons({ data, tone }: { data: MessageTree; tone: "light" | "glass" }) {
  const primary = { label: str(data, "primaryLabel"), href: str(data, "primaryHref") };
  const secondary = { label: str(data, "secondaryLabel"), href: str(data, "secondaryHref") };
  if (!primary.label && !secondary.label) return null;
  return (
    <Reveal as="div" delay={HERO_CTA_DELAY_MS} className="flex flex-col gap-12 min-[481px]:flex-row min-[481px]:flex-wrap">
      {primary.label && primary.href ? (
        <Button href={primary.href} className="w-full whitespace-nowrap min-[481px]:w-fit">
          {primary.label}
          <ArrowRight size={BUTTON_ICON_SIZE} />
        </Button>
      ) : null}
      {secondary.label && secondary.href ? (
        <Button
          href={secondary.href}
          variant={tone === "glass" ? "secondary" : "light"}
          className="w-full whitespace-nowrap min-[481px]:w-fit"
        >
          {secondary.label}
          {tone === "light" ? <ArrowRight size={BUTTON_ICON_SIZE} /> : null}
        </Button>
      ) : null}
    </Reveal>
  );
}

/** The numbered "How CNX helps" list on the right of the banner. */
function HelpList({ data }: { data: MessageTree }) {
  const points = entries(data.points)
    .map(([id, point]) => ({ id, text: str(point, "text") }))
    .filter((point) => point.text);
  if (points.length === 0) return null;
  const note = str(data, "note");
  return (
    <Reveal
      as="div"
      delay={HERO_CTA_DELAY_MS}
      // No panel behind the list: it sits on the photo and lines up with the
      // buttons' bottom edge, pushed to the right edge of the banner.
      className="flex w-full flex-col lg:max-w-[440px] lg:justify-self-end"
    >
      {str(data, "listTitle") ? <DotEyebrow label={str(data, "listTitle")} tone="muted" className="pb-12" /> : null}
      <ul className="flex flex-col">
        {points.map((point, index) => (
          <li
            key={point.id}
            className={cn("flex items-start gap-16 border-b border-white/30 py-16 md:gap-20 md:py-20", index === 0 && "border-t")}
          >
            <span className="text-[14px] font-semibold leading-[1.6] text-secondary tabular-nums">{String(index + 1).padStart(2, "0")}</span>
            <span className="min-w-0 flex-1 text-[16px] font-medium leading-[1.4] text-white md:text-[18px] min-[90rem]:text-[20px]">{point.text}</span>
          </li>
        ))}
      </ul>
      {note ? <p className="pt-20 text-[14px] leading-[20px] text-neutral-9 md:text-[16px] md:leading-[24px]">{note}</p> : null}
    </Reveal>
  );
}

/**
 * Banner of the Solutions & Projects detail pages (Figma 08).
 *
 * - `dark` (C&I, Utilities, VPP): a photo band fading into navy with the eyebrow
 *   and H1 at its foot, then copy and buttons beside the numbered list.
 * - `glass` (Renewable Projects, Grid-tie): the photo runs behind the whole
 *   banner and the list sits in a glass panel.
 * - `photo` (Off-grid, Project Financing): photo behind the left-aligned copy,
 *   no list.
 */
export default function SplitHero({ data, variant }: { data: MessageTree; variant: SplitHeroVariant }) {
  const heading = str(data, "heading");
  const image = str(data, "image");
  const description = toParagraphs(str(data, "description"));
  const hasList = variant !== "photo" && entries(data.points).length > 0;

  const eyebrowAndTitle = (
    <>
      {str(data, "eyebrow") ? (
        <Reveal as="div" delay={0}>
          <DotEyebrow label={str(data, "eyebrow")} tone="pale" />
        </Reveal>
      ) : null}
      <TextReveal delay={HERO_HEADING_DELAY_MS}>
        <h1 className={cn("max-w-[1080px] font-semibold text-pretty whitespace-pre-line text-white", variant === "photo" ? "max-w-[786px] text-[28px] leading-[33px] md:text-[40px] md:leading-[47px] xl:text-[48px] xl:leading-[56px] xl:tracking-[-1px]" : H1)}>
          {variant === "photo" ? heading : <TopHeavyTitle text={heading} />}
        </h1>
      </TextReveal>
    </>
  );

  const copy = (
    <div className={cn("flex flex-col gap-24 md:gap-32", variant === "photo" && "max-w-[780px]")}>
      {description.length > 0 ? (
        <Reveal as="div" delay={HERO_BODY_DELAY_MS} className="flex flex-col gap-12">
          {description.map((line) => (
            <p key={line} className={cn(variant === "photo" ? "text-[16px] leading-[25px] md:text-[18px] md:leading-[28px]" : LEAD, "text-neutral-9")}>
              <RichInline text={line} />
            </p>
          ))}
        </Reveal>
      ) : null}
      <Buttons data={data} tone={variant === "photo" ? "glass" : "light"} />
    </div>
  );

  if (variant === "photo") {
    return (
      <section aria-label={heading} data-hero-sentinel className={cn("relative w-full overflow-hidden bg-neutral-1", HERO_HEADER_OFFSET)}>
        {image ? <Image src={image} alt={str(data, "imageAlt")} fill preload sizes="100vw" className="object-cover" /> : null}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,13,27,0.92)_0%,rgba(10,13,27,0.7)_45%,rgba(10,13,27,0.15)_100%)] max-md:bg-[linear-gradient(180deg,rgba(10,13,27,0.55)_0%,rgba(10,13,27,0.8)_50%,rgba(10,13,27,0.95)_100%)]"
        />
        <Container className="relative z-10 flex flex-col gap-24 pt-[184px] pb-56 md:gap-28 md:pt-[260px] md:pb-72 lg:pb-84 xl:pt-[268px] xl:pb-100">
          <div className="flex flex-col gap-12 md:gap-16">{eyebrowAndTitle}</div>
          {copy}
        </Container>
      </section>
    );
  }

  const glass = variant === "glass";

  return (
    <section aria-label={heading} data-hero-sentinel className={cn("relative w-full overflow-hidden bg-neutral-1", HERO_HEADER_OFFSET)}>
      {glass && image ? (
        <>
          <Image src={image} alt={str(data, "imageAlt")} fill preload sizes="100vw" className="object-cover" />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,13,27,0.75)_0%,rgba(10,13,27,0.25)_55%,rgba(10,13,27,0.05)_100%),linear-gradient(180deg,rgba(10,13,27,0.35)_0%,rgba(10,13,27,0.45)_35%,rgba(10,13,27,0.82)_70%,rgba(10,13,27,0.96)_100%)]"
          />
        </>
      ) : null}

      {/* Photo band: H1 at its foot. Figma heights include the 128px header. */}
      <div
        className={cn(
          "relative flex flex-col justify-end",
          glass ? "h-360 md:h-400 lg:h-420 xl:h-440 min-[90rem]:h-460 min-[100rem]:h-480" : "h-420 md:h-460 lg:h-480 xl:h-500 min-[90rem]:h-520 min-[100rem]:h-540"
        )}
      >
        {!glass && image ? (
          <>
            <Image src={image} alt={str(data, "imageAlt")} fill preload sizes="100vw" className="object-cover" />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,13,27,0.2)_0%,rgba(10,13,27,0.35)_60%,#0A0D1B_100%)]"
            />
          </>
        ) : null}
        <Container className="relative z-10 flex flex-col gap-16 pb-32 md:gap-24 md:pb-48">{eyebrowAndTitle}</Container>
      </div>

      <Container
        className={cn(
          "relative z-10 grid gap-40 pb-56 md:pb-72 lg:pb-84 xl:pb-96 min-[90rem]:pb-104 min-[100rem]:pb-110",
          glass ? "pt-8" : "pt-24 md:pt-40",
          hasList && glass && "lg:items-end",
          hasList &&
            (glass
              ? "lg:grid-cols-[minmax(0,468fr)_minmax(0,380fr)] lg:gap-48 xl:grid-cols-[minmax(0,612fr)_minmax(0,420fr)] min-[90rem]:grid-cols-[minmax(0,704fr)_minmax(0,440fr)] min-[90rem]:gap-56 min-[100rem]:grid-cols-[minmax(0,640fr)_minmax(0,600fr)] min-[100rem]:gap-80"
              : "lg:grid-cols-[minmax(0,500fr)_minmax(0,340fr)] lg:gap-56 xl:grid-cols-[minmax(0,620fr)_minmax(0,380fr)] xl:gap-80 min-[90rem]:grid-cols-[minmax(0,704fr)_minmax(0,400fr)] min-[90rem]:gap-96 min-[100rem]:grid-cols-[minmax(0,640fr)_minmax(0,560fr)] min-[100rem]:gap-120")
        )}
      >
        {copy}
        {hasList ? <HelpList data={data} /> : null}
      </Container>
    </section>
  );
}

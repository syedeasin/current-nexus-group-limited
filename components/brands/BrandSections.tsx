import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import Button, { BUTTON_ICON_SIZE } from "@/components/ui/Button";
import { ArrowRight } from "@/components/icons/ArrowRight";
import RichText, { BODY_TEXT, CAPTION_TEXT } from "@/components/ui/RichText";
import SectionHeader, { SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import ProcurementTabs from "@/components/brands/ProcurementTabs";
import { pageIcon } from "@/lib/page-content/icons";
import { cascade, stagger } from "@/lib/motion/timing";
import { cn } from "@/lib/utils";
import type { BrandContent, BrandTextItem } from "@/lib/brands/content";

/** Sections of the Tier 1 brand pages (Figma part 05). Header to content is 56px at every width. */

/** Photo beside text: 400 / 480 / 560 wide at 1280 / 1440 / 1600, stacked below that. */
export const PHOTO_LEFT_GRID =
  "xl:grid xl:grid-cols-[minmax(0,400fr)_minmax(0,624fr)] xl:gap-x-56 min-[90rem]:grid-cols-[minmax(0,480fr)_minmax(0,656fr)] min-[90rem]:gap-x-64 min-[100rem]:grid-cols-[minmax(0,560fr)_minmax(0,680fr)] min-[100rem]:gap-x-80";

export function SectionPhoto({ src, alt = "", className }: { src: string; alt?: string; className?: string }) {
  if (!src) return null;
  return (
    <Reveal variant="fade" as="div" delay={cascade(1)} className={cn("relative h-240 w-full overflow-hidden rounded-24 md:h-360 lg:h-420", className)}>
      <Image src={src} alt={alt} fill sizes="(min-width: 1280px) 560px, 92vw" className="object-cover" />
    </Reveal>
  );
}

function NumberedItem({ item, index, dark = false }: { item: BrandTextItem; index: number; dark?: boolean }) {
  return (
    <Reveal as="li" delay={stagger(index, cascade(2))} className={cn("flex flex-col gap-12 border-t pt-24", dark ? "border-white/16" : "border-neutral-9")}>
      <span aria-hidden="true" className={cn(CAPTION_TEXT, "font-semibold tabular-nums", dark ? "text-secondary" : "text-primary")}>
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="flex flex-col gap-8">
        <h3 className={cn("text-h5 font-semibold", dark ? "text-white" : "text-neutral-1")}>{item.title}</h3>
        <p className={cn(BODY_TEXT, "text-pretty", dark ? "text-neutral-8" : "text-neutral-3")}>{item.body}</p>
      </div>
    </Reveal>
  );
}

/** Brand overview: copy and the brand's logo beside a photo. */
export function BrandOverview({ data, logo, caption }: { data: BrandContent["overview"]; logo: string; caption: string }) {
  return (
    <section aria-label={data.heading} className="w-full bg-white">
      <Container
        className={cn(
          "flex flex-col gap-40 xl:grid xl:grid-cols-[minmax(0,624fr)_minmax(0,400fr)] xl:gap-56 min-[90rem]:grid-cols-[minmax(0,676fr)_minmax(0,460fr)] min-[90rem]:gap-64 min-[100rem]:grid-cols-[minmax(0,720fr)_minmax(0,520fr)] min-[100rem]:gap-80",
          SECTION_PADDING
        )}
      >
        <div className="flex flex-col gap-32">
          <SectionHeader eyebrow={data.eyebrow} heading={data.heading} />
          <Reveal as="div" delay={cascade(2)}>
            <RichText text={data.paragraphs.join("\n")} className="gap-16" />
          </Reveal>
          {logo ? (
            <Reveal as="div" delay={cascade(3)} className="flex flex-col items-start gap-12 border-t border-neutral-9 pt-24 md:flex-row md:items-center md:gap-20">
              <span className="flex rounded-16 bg-surface-2 px-32 py-28">
                <Image src={logo} alt="" aria-hidden="true" width={180} height={36} className="h-36 w-auto max-w-200 object-contain opacity-50" />
              </span>
              <span className={cn(CAPTION_TEXT, "text-neutral-4")}>{caption}</span>
            </Reveal>
          ) : null}
        </div>
        <SectionPhoto src={data.image} alt={data.imageAlt} className="xl:h-full" />
      </Container>
    </section>
  );
}

/** Product advantages: a photo beside numbered points, on navy. The header comes first when stacked. */
export function BrandAdvantages({ data }: { data: BrandContent["advantages"] }) {
  return (
    <section aria-label={data.heading} className="w-full bg-neutral-1">
      <Container className={cn("flex flex-col gap-40 xl:grid-rows-[auto_1fr] xl:gap-y-48", PHOTO_LEFT_GRID, SECTION_PADDING)}>
        <SectionHeader eyebrow={data.eyebrow} heading={data.heading} dark className="xl:col-start-2 xl:row-start-1" />
        <SectionPhoto src={data.image} alt={data.imageAlt} className="xl:col-start-1 xl:row-span-2 xl:row-start-1 xl:h-full" />
        <ol className="grid gap-32 md:grid-cols-2 md:gap-x-32 md:gap-y-40 xl:col-start-2 xl:row-start-2">
          {data.items.map((item, index) => (
            <NumberedItem key={item.id} item={item} index={index} dark />
          ))}
        </ol>
      </Container>
    </section>
  );
}

/** Buyer checklist: two numbered lists either side of a photo. */
export function BrandBuyers({ data }: { data: BrandContent["buyers"] }) {
  const half = Math.ceil(data.items.length / 2);
  const list = (items: BrandTextItem[], offset: number, className: string) => (
    <ol start={offset + 1} className={cn("flex flex-col gap-32 md:gap-40 xl:grid xl:h-full xl:auto-rows-fr", className)}>
      {items.map((item, index) => (
        <NumberedItem key={item.id} item={item} index={index + offset} />
      ))}
    </ol>
  );
  return (
    <section aria-label={data.heading} className="w-full bg-white">
      <Container className={cn("flex flex-col gap-56", SECTION_PADDING)}>
        <SectionHeader eyebrow={data.eyebrow} heading={data.heading} centered />
        <div className="grid gap-32 md:grid-cols-2 md:gap-y-40 xl:grid-cols-[minmax(0,1fr)_320px_minmax(0,1fr)] xl:gap-40 min-[90rem]:grid-cols-[minmax(0,1fr)_380px_minmax(0,1fr)] min-[90rem]:gap-56 min-[100rem]:grid-cols-[minmax(0,1fr)_424px_minmax(0,1fr)] min-[100rem]:gap-64">
          <SectionPhoto
            src={data.image}
            alt={data.imageAlt}
            className="md:col-span-2 xl:order-2 xl:col-span-1 xl:h-480 xl:self-center min-[90rem]:h-520 min-[100rem]:h-560"
          />
          {list(data.items.slice(0, half), 0, "xl:order-1")}
          {list(data.items.slice(half), half, "xl:order-3")}
        </div>
      </Container>
    </section>
  );
}

/** Technical documents: one card per document type and a single request button. */
export function BrandDocuments({ data }: { data: BrandContent["documents"] }) {
  return (
    <section aria-label={data.heading} className="w-full bg-surface-2">
      <Container className={cn("flex flex-col items-center gap-56", SECTION_PADDING)}>
        <SectionHeader eyebrow={data.eyebrow} heading={data.heading} intro={data.paragraphs.join("\n")} centered introClassName="max-w-760" className="max-[480px]:[&_span]:text-[12px]" />
        {data.items.length > 0 ? (
          <ul className="flex w-full flex-wrap justify-center gap-12 md:gap-16">
            {data.items.map((item, index) => {
              const Icon = pageIcon(item.icon);
              return (
                <Reveal
                  key={item.id}
                  as="li"
                  delay={stagger(index, cascade(2))}
                  className="flex w-full items-start gap-16 rounded-16 bg-white p-24 md:w-[calc((100%-16px)/2)] md:flex-col md:gap-24 lg:w-[calc((100%-32px)/3)] xl:w-[calc((100%-64px)/5)]"
                >
                  <span className="flex size-48 shrink-0 items-center justify-center rounded-12 bg-surface-2 text-primary">
                    <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div className="flex min-w-0 flex-col gap-8">
                    <h3 className="text-h6 font-semibold text-neutral-1">{item.title}</h3>
                    <p className={cn(CAPTION_TEXT, "text-pretty text-neutral-3")}>{item.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        ) : null}
        {data.ctaLabel ? (
          <Reveal as="div" delay={cascade(3)} className="flex w-full justify-center pt-20">
            <Button href={data.ctaHref} className="w-full min-[481px]:w-auto">
              {data.ctaLabel}
              <ArrowRight size={BUTTON_ICON_SIZE} />
            </Button>
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}

/** Procurement & delivery support: heading and call to action over the step tabs, on navy. */
export function BrandProcurement({ data }: { data: BrandContent["procurement"] }) {
  return (
    <section aria-label={data.heading} className="w-full bg-neutral-1">
      <Container className={cn("flex flex-col gap-56", SECTION_PADDING)}>
        <div className="flex flex-col gap-24 xl:flex-row xl:items-end xl:justify-between xl:gap-48">
          <SectionHeader eyebrow={data.eyebrow} heading={data.heading} dark className="xl:max-w-680 min-[90rem]:max-w-760" />
          <Reveal as="div" delay={cascade(2)} className="flex flex-col items-start gap-20 xl:w-400 xl:shrink-0 min-[90rem]:w-440 min-[100rem]:w-480">
            <RichText text={data.paragraphs.join("\n")} className="max-w-640 text-neutral-8" />
            {data.ctaLabel ? (
              <Button href={data.ctaHref} className="w-full px-12 whitespace-nowrap min-[481px]:w-auto min-[481px]:px-24">
                {data.ctaLabel}
                <ArrowRight size={BUTTON_ICON_SIZE} />
              </Button>
            ) : null}
          </Reveal>
        </div>
        {data.steps.length > 0 ? <ProcurementTabs steps={data.steps} label={data.heading} /> : null}
      </Container>
    </section>
  );
}

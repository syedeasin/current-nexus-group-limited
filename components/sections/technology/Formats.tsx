import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import Button, { BUTTON_ICON_SIZE } from "@/components/ui/Button";
import ArrowLink from "@/components/ui/ArrowLink";
import RichText, { BODY_TEXT, CAPTION_TEXT } from "@/components/ui/RichText";
import SectionHeader, { SECTION_GAP, SECTION_PADDING_TIGHT_TOP } from "@/components/sections/shared/SectionHeader";
import Datasheets from "@/components/sections/technology/Datasheets";
import FormatTabs from "@/components/sections/technology/FormatTabs";
import ModuleDiagram from "@/components/sections/technology/ModuleDiagram";
import { ArrowRight } from "@/components/icons/ArrowRight";
import { cascade } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";
import type { MessageTree } from "@/lib/page-content/tree";
import { cn } from "@/lib/utils";

export interface ModuleFormat {
  id: string;
  tag: string;
  name: string;
  spec: string;
  use: string;
  diagram: string;
  linkLabel: string;
  linkHref: string;
  datasheets: { id: string; label: string; href: string }[];
}

function readFormats(raw: unknown): ModuleFormat[] {
  return entries(raw).map(([id, item]) => ({
    id,
    tag: str(item, "tag"),
    name: str(item, "name"),
    spec: str(item, "spec"),
    use: str(item, "use"),
    diagram: str(item, "diagram"),
    linkLabel: str(item, "linkLabel"),
    linkHref: str(item, "linkHref"),
    datasheets: entries(item.datasheets)
      .map(([sheetId, sheet]) => ({ id: sheetId, label: str(sheet, "label"), href: str(sheet, "href") }))
      .filter((sheet) => sheet.label && sheet.href),
  }));
}

/**
 * Module formats (Figma Template B): a to-scale line-up of the formats that
 * have a drawing, a comparison table from 1024 and tabs with one panel below
 * it, then the note and a button.
 */
export default function Formats({ data }: { data: MessageTree }) {
  const formats = readFormats(data.items);
  const labels = { format: str(data, "formatLabel"), spec: str(data, "specLabel"), use: str(data, "useLabel"), sheets: str(data, "sheetsLabel") };
  const drawn = formats.filter((format) => format.diagram);
  const note = str(data, "note");
  const asideTitle = str(data, "asideTitle");
  const asideBody = str(data, "asideBody");
  const headCell = "px-24 py-16 text-[14px] font-semibold leading-[20px] tracking-[-0.5px] text-neutral-1";
  const bodyCell = cn(BODY_TEXT, "border-t border-l border-neutral-9 p-24 align-top text-neutral-3");

  return (
    <section aria-label={str(data, "heading")} className="w-full bg-white">
      <Container className={cn("flex flex-col", SECTION_GAP, SECTION_PADDING_TIGHT_TOP)}>
        <SectionHeader eyebrow={str(data, "eyebrow")} heading={str(data, "heading")} intro={str(data, "intro")} introClassName="max-w-800" />

        {drawn.length > 0 ? (
          <Reveal as="div" delay={cascade(2)} className="hidden rounded-16 border border-neutral-9 bg-surface-2 p-32 lg:block">
            <ul className="flex items-end justify-between gap-16">
              {drawn.map((format) => (
                <li key={format.id} className="flex min-w-0 flex-col items-center gap-14 text-center">
                  <ModuleDiagram spec={format.diagram} className="max-xl:[zoom:0.75]" />
                  <span className="flex flex-col gap-2">
                    <span className="text-[14px] font-semibold leading-[20px] text-neutral-1">{format.name}</span>
                    <span className="text-[13px] font-medium leading-[18px] text-neutral-4">{format.tag}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        ) : null}

        <Reveal as="div" delay={cascade(2)} className="hidden overflow-hidden rounded-16 border border-neutral-9 lg:block">
          <table className="w-full table-fixed border-separate border-spacing-0 text-left">
            <colgroup>
              <col className="w-[34%] xl:w-[28%]" />
              <col />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th scope="col" className={cn(headCell, "bg-surface-2")}>{labels.format}</th>
                <th scope="col" className={cn(headCell, "border-l border-neutral-9")}>{labels.spec}</th>
                <th scope="col" className={cn(headCell, "border-l border-neutral-9")}>{labels.use}</th>
              </tr>
            </thead>
            <tbody>
              {formats.map((format) => (
                <tr key={format.id}>
                  <th scope="row" className="border-t border-neutral-9 bg-surface-2 p-24 align-top font-medium">
                    <span className="flex flex-col items-start gap-4">
                      <span className="text-[20px] font-semibold leading-[28px] tracking-[-1.3px] text-neutral-1">{format.name}</span>
                      <span className={cn(CAPTION_TEXT, "text-neutral-4")}>{format.tag}</span>
                      <ArrowLink size="sm" href={format.linkHref} label={format.linkLabel} />
                      <Datasheets sheets={format.datasheets} label={labels.sheets} name={format.name} />
                    </span>
                  </th>
                  <td className={bodyCell}>{format.spec}</td>
                  <td className={bodyCell}>{format.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        <Reveal as="div" delay={cascade(2)} className="lg:hidden">
          <FormatTabs formats={formats} labels={labels} ariaLabel={str(data, "heading")} />
        </Reveal>

        {note || asideTitle || asideBody || str(data, "ctaLabel") ? (
          <Reveal as="div" delay={cascade(1)} className="flex flex-col gap-24 pt-32">
            {asideTitle || asideBody ? (
              <div className="grid gap-16 lg:grid-cols-2 lg:gap-48 xl:gap-80">
                <RichText text={note} />
                <div className="flex flex-col gap-16 lg:gap-12">
                  {asideTitle ? <h3 className="text-h5 font-semibold text-neutral-1">{asideTitle}</h3> : null}
                  <RichText text={asideBody} />
                </div>
              </div>
            ) : (
              <RichText text={note} className="max-w-800" />
            )}
            {str(data, "ctaLabel") && str(data, "ctaHref") ? (
              <Button href={str(data, "ctaHref")} className="mt-8 w-full min-[481px]:w-fit">
                {str(data, "ctaLabel")}
                <ArrowRight size={BUTTON_ICON_SIZE} />
              </Button>
            ) : null}
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}

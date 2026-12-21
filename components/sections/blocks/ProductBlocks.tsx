import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import SectionNav from "@/components/sections/blocks/SectionNav";
import { BlockTitle, paragraphs } from "@/components/sections/blocks/BlockHeader";
import { BlockCta, BlockSection, SECTION_Y, TextLink, type BlockProps } from "@/components/sections/blocks/ContentBlocks";
import { entries, str } from "@/lib/page-content/read";
import type { MessageTree } from "@/lib/page-content/tree";
import { cascade } from "@/lib/motion/timing";
import { cn } from "@/lib/utils";

/*
 * Blocks for the Solar Panels product pages (client revision 1201: ODM & Private Label, Revamping). Copy lives in
 * messages/<locale>.json under blockPages.<page>.<section> like every other
 * content-block page, so it is all editable in Dashboard → Pages.
 */

/** A panel that sits on the section: white on grey, light grey on white. */
function panelBg(tone: BlockProps["tone"]): string {
  return tone === "muted" ? "bg-white" : "bg-surface-2";
}

/** The in-page menu under the banner (`links`: label + #anchor). */
export function SectionMenu({ data }: { data: MessageTree }) {
  const links = entries(data.links)
    .map(([id, link]) => ({ id, label: str(link, "label"), href: str(link, "href") }))
    .filter((link) => link.label && link.href);
  if (links.length === 0) return null;
  return <SectionNav label={str(data, "label") || "On this page"} links={links} />;
}

/**
 * Two-column reference table (what can be customised, what is checked before a
 * replacement is specified): the topic as a row header, the detail beside it.
 * On phones each row stacks, topic over detail.
 */
export function SpecTable({ data, tone }: BlockProps) {
  const rows = entries(data.rows);
  const notes = paragraphs(str(data, "note"));
  return (
    <BlockSection data={data} tone={tone}>
      <Reveal as="div" delay={cascade(2)} className={cn("overflow-hidden rounded-16 border border-neutral-10", panelBg(tone))}>
        <table className="w-full border-collapse text-left">
          <thead className="max-md:sr-only">
            <tr className="bg-neutral-1 text-white">
              <th scope="col" className="w-[32%] px-28 py-16 text-p4 font-semibold uppercase tracking-[0.08em]">
                {str(data, "col1Label")}
              </th>
              <th scope="col" className="px-28 py-16 text-p4 font-semibold uppercase tracking-[0.08em]">
                {str(data, "col2Label")}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-10">
            {rows.map(([id, row]) => (
              <tr key={id} className="max-md:flex max-md:flex-col max-md:gap-6 max-md:px-20 max-md:py-20">
                <th scope="row" className="align-top text-p3 font-semibold text-neutral-1 md:px-28 md:py-22">
                  {str(row, "label")}
                </th>
                <td className="align-top text-p3 text-neutral-4 md:px-28 md:py-22">{str(row, "detail")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
      {notes.map((line) => (
        <p key={line} className="-mt-16 max-w-[820px] text-p4 text-neutral-5">
          {line}
        </p>
      ))}
      <BlockCta data={data} />
    </BlockSection>
  );
}

/**
 * Copy beside a photo (technical documents and samples, launching in a new
 * market): eyebrow, heading, paragraphs, a button and an optional link (an
 * outside source opens in a new tab). Without a photo the copy sits in a
 * single bordered panel.
 */
export function TextMedia({ data, tone }: BlockProps) {
  const heading = str(data, "heading");
  const image = str(data, "image");
  const imageLeft = str(data, "imageSide") === "left";
  const body = paragraphs(str(data, "body"));
  const caption = str(data, "caption");

  const copy = (
    <div className="flex flex-col gap-24">
      <BlockTitle eyebrow={str(data, "eyebrow")} heading={heading} />
      <Reveal as="div" delay={cascade(2)} className="flex max-w-[620px] flex-col gap-16">
        {body.map((line) => (
          <p key={line} className="text-p3 text-neutral-4">
            {line}
          </p>
        ))}
      </Reveal>
      <div className="flex flex-col items-start gap-20 min-[481px]:flex-row min-[481px]:flex-wrap min-[481px]:items-center min-[481px]:gap-32">
        <BlockCta data={data} className="w-full min-[481px]:w-auto" />
        <TextLink href={str(data, "linkHref")} label={str(data, "linkLabel")} />
      </div>
    </div>
  );

  return (
    <section aria-label={heading || undefined} className={cn("w-full", tone === "muted" ? "bg-surface-2" : "bg-white")}>
      <Container className={SECTION_Y}>
        {image ? (
          <div className="grid items-center gap-40 lg:grid-cols-2 lg:gap-80">
            <div className={cn(imageLeft && "lg:order-2")}>{copy}</div>
            <Reveal as="figure" delay={cascade(2)} className={cn("flex flex-col gap-12", imageLeft && "lg:order-1")}>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-24 bg-surface-2">
                <Image src={image} alt={str(data, "imageAlt")} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
              {caption ? <figcaption className="text-p4 text-neutral-5">{caption}</figcaption> : null}
            </Reveal>
          </div>
        ) : (
          <div className={cn("rounded-24 border border-neutral-10 p-24 md:p-48", panelBg(tone))}>{copy}</div>
        )}
      </Container>
    </section>
  );
}

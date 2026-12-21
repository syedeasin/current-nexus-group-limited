"use client";

import { useId, useRef, useState, type CSSProperties } from "react";
import { X } from "lucide-react";
import Image from "@/components/ui/Picture";
import Button, { BUTTON_ICON_SIZE } from "@/components/ui/Button";
import { ArrowRight } from "@/components/icons/ArrowRight";
import { ArrowLinkContent, arrowLinkClass } from "@/components/ui/ArrowLink";
import { BODY_TEXT, CAPTION_TEXT } from "@/components/ui/RichText";
import { Link } from "@/i18n/navigation";
import { getLenis } from "@/lib/motion/lenis-instance";
import { cn } from "@/lib/utils";
import type { BrandContent, BrandProduct } from "@/lib/brands/content";

/** Fired by a product's "Request a quote": the brand inquiry form fills in the model. */
export const BRAND_QUOTE_EVENT = "cnx:brand-quote";

/** Products per comparison table; more products start another table below. */
const TABLE_COLUMNS = 3;
const MISSING_VALUE = "—";

function requestQuote(series: string) {
  window.dispatchEvent(new CustomEvent(BRAND_QUOTE_EVENT, { detail: series }));
  const target = document.getElementById("inquiry");
  if (!target) return;
  // Through Lenis when it runs, so the smooth scroller doesn't fight a native jump.
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(target, { offset: -96 });
  else target.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Every parameter used in a table, each one next to the parameter it follows on its own product. */
function specLabels(items: BrandProduct[]): string[] {
  const labels: string[] = [];
  for (const item of items) {
    let at = labels.length - 1;
    for (const { label } of item.specs) {
      const known = labels.indexOf(label);
      if (known >= 0) at = known;
      else {
        at += 1;
        labels.splice(at, 0, label);
      }
    }
  }
  return labels;
}

const CELL = "p-16 md:px-24 lg:px-16 xl:px-24 xl:py-20";
const ROW = cn(CELL, "grid gap-4 border-t border-neutral-9 md:grid-cols-[180px_minmax(0,1fr)] md:gap-24 lg:block");
const LABEL = cn(CAPTION_TEXT, "font-semibold text-neutral-1 md:leading-[24px] lg:sr-only");
const ACTION = cn(arrowLinkClass({ className: "ml-0" }), "flex min-h-53 w-full cursor-pointer justify-between rounded-none border-t border-neutral-9 px-4 py-14");

interface BrandProductsProps {
  brandName: string;
  logo: string;
  data: BrandContent["products"];
  specsDialogLabel: string;
}

/**
 * Product display (Figma "Products"): from 1024 a comparison table, one column
 * per product with the parameter names on the left; below that one card per
 * product. One set of markup: the columns share the table's rows by subgrid.
 */
export default function BrandProducts({ brandName, logo, data, specsDialogLabel }: BrandProductsProps) {
  const { items, viewSpecsLabel, datasheetLabel, quoteLabel, closeLabel } = data;
  const [openId, setOpenId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const baseId = useId();
  const open = items.find((item) => item.id === openId) ?? null;

  const tables = Array.from({ length: Math.ceil(items.length / TABLE_COLUMNS) }, (_, index) =>
    items.slice(index * TABLE_COLUMNS, (index + 1) * TABLE_COLUMNS)
  );
  const columns = { "--cols": Math.min(items.length, TABLE_COLUMNS) } as CSSProperties;

  function showSpecs(id: string) {
    setOpenId(id);
    dialogRef.current?.showModal();
  }

  return (
    <div className="flex w-full flex-col gap-24">
      {tables.map((products) => {
        const labels = specLabels(products);
        const rowSpan = { gridRow: `span ${labels.length + 2}` };
        return (
          <div
            key={products[0].id}
            style={columns}
            className="lg:grid lg:grid-cols-[160px_repeat(var(--cols),minmax(0,1fr))] lg:overflow-hidden lg:rounded-16 lg:border lg:border-neutral-9 lg:bg-white xl:grid-cols-[200px_repeat(var(--cols),minmax(0,1fr))] min-[90rem]:grid-cols-[220px_repeat(var(--cols),minmax(0,1fr))] min-[100rem]:grid-cols-[240px_repeat(var(--cols),minmax(0,1fr))]"
          >
            {/* Row names; each product repeats them for screen readers and small screens. */}
            <div aria-hidden="true" style={rowSpan} className="hidden bg-surface-2 lg:grid lg:grid-rows-subgrid">
              {[data.specificationLabel, ...labels, data.nextStepLabel].map((label, index) => (
                <span
                  key={`${index}-${label}`}
                  className={cn(CELL, CAPTION_TEXT, "font-semibold text-neutral-1", index === 0 ? "flex items-center" : "border-t border-neutral-9 leading-[24px]", index === labels.length + 1 && "flex items-center")}
                >
                  {label}
                </span>
              ))}
            </div>
            <ul className="flex flex-col gap-24 lg:contents">
              {products.map((item) => (
                <li
                  key={item.id}
                  style={rowSpan}
                  className="flex min-w-0 flex-col overflow-hidden rounded-16 border border-neutral-9 bg-white lg:grid lg:grid-rows-subgrid lg:rounded-none lg:border-0 lg:border-l"
                >
                  <div className={cn(CELL, "flex flex-col gap-16")}>
                    <div className="relative flex h-240 w-full items-center justify-center">
                      {item.image ? (
                        <Image src={item.image} alt={item.series} fill sizes="(min-width: 1024px) 320px, 90vw" className="object-contain p-20" />
                      ) : logo ? (
                        <Image src={logo} alt="" aria-hidden="true" width={180} height={48} className="h-32 w-auto max-w-[70%] object-contain opacity-50" />
                      ) : (
                        <span aria-hidden="true" className="text-h4 font-semibold text-neutral-7">
                          {brandName}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-col gap-4">
                      {item.category ? <span className={cn(CAPTION_TEXT, "text-neutral-4")}>{item.category}</span> : null}
                      <h3 className="text-h5 font-semibold text-neutral-1">{item.series}</h3>
                    </div>
                  </div>
                  {labels.map((label) => (
                    <div key={label} className={ROW}>
                      <span className={LABEL}>{label}</span>
                      <span className={cn(BODY_TEXT, "text-neutral-3")}>{item.specs.find((spec) => spec.label === label)?.value ?? MISSING_VALUE}</span>
                    </div>
                  ))}
                  <div className={cn(ROW, "gap-12")}>
                    <span className={LABEL}>{data.nextStepLabel}</span>
                    <div className="flex flex-col">
                      <Button type="button" onClick={() => requestQuote(item.series)} className="mb-16 w-full px-12">
                        {quoteLabel}
                        <span className="sr-only">: {item.series}</span>
                        <ArrowRight size={BUTTON_ICON_SIZE} />
                      </Button>
                      {item.datasheetHref ? (
                        <Link href={item.datasheetHref} className={ACTION}>
                          <ArrowLinkContent label={datasheetLabel} />
                        </Link>
                      ) : null}
                      {item.specsHref ? (
                        <Link href={item.specsHref} className={ACTION}>
                          <ArrowLinkContent label={viewSpecsLabel} />
                        </Link>
                      ) : (
                        <button type="button" onClick={() => showSpecs(item.id)} aria-haspopup="dialog" className={ACTION}>
                          <ArrowLinkContent label={viewSpecsLabel} />
                        </button>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
      })}

      <dialog
        ref={dialogRef}
        aria-labelledby={`${baseId}-dialog-title`}
        onClose={() => setOpenId(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        className="m-auto w-[min(640px,calc(100vw-32px))] rounded-16 bg-white p-0 text-neutral-1 backdrop:bg-neutral-1/60"
      >
        {open ? (
          <div className="flex flex-col gap-24 p-24 md:p-32">
            <div className="flex items-start justify-between gap-16">
              <div className="flex flex-col gap-4">
                <span className={cn(CAPTION_TEXT, "text-neutral-4")}>{specsDialogLabel}</span>
                <h3 id={`${baseId}-dialog-title`} className="text-h5 font-semibold">
                  {open.series}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label={closeLabel}
                className="flex size-44 shrink-0 cursor-pointer items-center justify-center rounded-full border border-neutral-9 transition-colors duration-[var(--dur-fast)] hover:border-neutral-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <dl className="flex flex-col divide-y divide-neutral-9 border-y border-neutral-9">
              {open.specs.map((spec) => (
                <div key={spec.label} className="flex items-baseline justify-between gap-16 py-12">
                  <dt className={cn(BODY_TEXT, "text-neutral-4")}>{spec.label}</dt>
                  <dd className={cn(BODY_TEXT, "text-right font-semibold")}>{spec.value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-col items-center gap-16 min-[481px]:flex-row min-[481px]:gap-24">
              <Button
                type="button"
                onClick={() => {
                  dialogRef.current?.close();
                  requestQuote(open.series);
                }}
                className="w-full min-[481px]:w-auto"
              >
                {quoteLabel}
                <ArrowRight size={BUTTON_ICON_SIZE} />
              </Button>
              {open.datasheetHref ? (
                <Link href={open.datasheetHref} className={arrowLinkClass({})}>
                  <ArrowLinkContent label={datasheetLabel} />
                </Link>
              ) : null}
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}

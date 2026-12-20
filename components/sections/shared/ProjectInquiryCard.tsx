import { getTranslations } from "next-intl/server";
import { ArrowRight, CircleCheck } from "lucide-react";
import Button, { BUTTON_ICON_SIZE } from "@/components/ui/Button";
import { entries, str } from "@/lib/page-content/read";

/**
 * "Project Inquiry Card" beside the FAQs (Figma "Inquiry card", node 419:1206).
 * Copy lives in Dashboard → Pages → Homepage → FAQ and is shared by the
 * product page FAQs, the FAQ block and the case study sidebar.
 *
 * Figma layout: caption + title, a divided checklist, then the M button. The
 * earlier icon tile, description and note are not part of the design; their
 * message keys stay in place so existing content is not lost.
 */
export default async function ProjectInquiryCard({ ctaHref }: { ctaHref?: string }) {
  const t = await getTranslations("home.faq.inquiry");
  const points = entries(t.raw("points" as never))
    .map(([id, point]) => ({ id, text: str(point, "text") }))
    .filter((point) => point.text);

  return (
    <div className="flex w-full flex-col items-start gap-24 rounded-16 bg-neutral-1 p-32 text-white">
      <div className="flex w-full flex-col gap-8">
        <span className="text-[12px] font-semibold uppercase leading-[16px] tracking-[1px] text-secondary">
          {t("subtitle")}
        </span>
        {/* A line break in the title (Pages editor) is kept: "…Energy / Storage Project?".
            Figma: 20/28/-0.8 at 375 and 1024 (narrow card), 24/32/-1.3 at 768 and 1280+. */}
        <h3 className="whitespace-pre-line text-[20px] font-semibold leading-[28px] tracking-[-0.8px] text-white md:text-[24px] md:leading-[32px] md:tracking-[-1.3px] lg:text-[20px] lg:leading-[28px] lg:tracking-[-0.8px] xl:text-[24px] xl:leading-[32px] xl:tracking-[-1.3px]">
          {t("title")}
        </h3>
      </div>

      {points.length > 0 && (
        <ul className="flex w-full flex-col gap-14 border-t border-white/10 pt-24">
          {points.map((point) => (
            <li
              key={point.id}
              className="flex items-start gap-12 text-[16px] font-medium leading-[24px] tracking-[-0.5px] text-white"
            >
              <CircleCheck size={20} aria-hidden="true" className="mt-2 shrink-0 text-secondary" />
              <span className="min-w-0 flex-1">{point.text}</span>
            </li>
          ))}
        </ul>
      )}

      <Button href={ctaHref || t("ctaHref")} size="lg" className="tracking-[-0.5px]!">
        {t("cta")}
        <ArrowRight size={BUTTON_ICON_SIZE} aria-hidden="true" />
      </Button>
    </div>
  );
}

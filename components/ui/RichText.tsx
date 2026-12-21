import { Fragment } from "react";
import { cn } from "@/lib/utils";

/** Figma body copy: 16/24/-0.5 medium. */
export const BODY_TEXT = "text-[16px] font-medium leading-[24px] tracking-[-0.5px]";
/** Figma caption: 14/20/-0.5 medium. */
export const CAPTION_TEXT = "text-[14px] font-medium leading-[20px] tracking-[-0.5px]";

/** Split a multi-paragraph field (a line break between paragraphs). */
export function toParagraphs(text: string): string[] {
  return text
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
}

/** Copy from Dashboard → Pages, with words between **two stars** drawn semibold. */
export function RichInline({ text }: { text: string }) {
  return text
    .split(/\*\*(.+?)\*\*/g)
    .map((part, index) => (index % 2 ? <strong key={index} className="font-semibold">{part}</strong> : <Fragment key={index}>{part}</Fragment>));
}

/** Body paragraphs in the site's 16/24 size; `className` sets colour and spacing between paragraphs. */
export default function RichText({ text, className }: { text: string; className?: string }) {
  const lines = toParagraphs(text);
  if (lines.length === 0) return null;
  return (
    <div className={cn("flex flex-col gap-12 text-neutral-3", BODY_TEXT, className)}>
      {lines.map((line) => (
        <p key={line} className="text-pretty">
          <RichInline text={line} />
        </p>
      ))}
    </div>
  );
}

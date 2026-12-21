import { Link } from "@/i18n/navigation";
import { ArrowRight } from "@/components/icons/ArrowRight";
import { cn } from "@/lib/utils";

interface ArrowLinkProps {
  href: string;
  label: string;
  /** Used when `href` is a page that may be unpublished. */
  fallbackHref?: string;
  /** "sm" is the 14px link in the formats table. */
  size?: "md" | "sm";
  tone?: "light" | "dark";
  className?: string;
}

/** Look of Figma "Button / Link": underlined semibold label and an 18px arrow. */
export function arrowLinkClass({ size = "md", tone = "light", className }: Pick<ArrowLinkProps, "size" | "tone" | "className">) {
  return cn(
    "group/link inline-flex w-fit items-center gap-8 rounded-4 font-semibold tracking-[-0.5px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary motion-reduce:transition-none",
    size === "md" ? "-ml-4 min-h-32 p-4 text-[16px] leading-[24px]" : "min-h-24 pr-4 text-[14px] leading-[20px]",
    tone === "dark" ? "text-white hover:text-secondary" : "text-neutral-1 hover:text-accent",
    className
  );
}

export function ArrowLinkContent({ label }: { label: string }) {
  return (
    <>
      <span className="underline underline-offset-4">{label}</span>
      <ArrowRight size={18} className="shrink-0 transition-transform duration-200 group-hover/link:translate-x-2 motion-reduce:transition-none" />
    </>
  );
}

/** Outside addresses open in a new tab. */
export default function ArrowLink({ href, label, fallbackHref, ...style }: ArrowLinkProps) {
  if (!href || !label) return null;
  if (/^https?:\/\//i.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={arrowLinkClass(style)}>
        <ArrowLinkContent label={label} />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} fallbackHref={fallbackHref} className={arrowLinkClass(style)}>
      <ArrowLinkContent label={label} />
    </Link>
  );
}

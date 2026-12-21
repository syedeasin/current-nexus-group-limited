import Image from "@/components/ui/Picture";
import { Link } from "@/i18n/navigation";
import { ArrowLinkContent, arrowLinkClass } from "@/components/ui/ArrowLink";
import { BODY_TEXT } from "@/components/ui/RichText";
import { cn } from "@/lib/utils";

interface ManufacturingProductCardProps {
  href: string;
  image: string;
  /** Decorative by default (empty): the title and description already name the product. */
  imageAlt?: string;
  title: string;
  description: string;
  learnMoreLabel: string;
}

/**
 * Figma "Product card" (Template A): the product on a light 5:4 tile, then
 * title, description and a text link. The whole card is one link.
 */
export default function ManufacturingProductCard({ href, image, imageAlt = "", title, description, learnMoreLabel }: ManufacturingProductCardProps) {
  return (
    <Link href={href} className="group/link flex h-full flex-col gap-20 rounded-16 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary">
      <span className="relative block aspect-[5/4] w-full overflow-hidden rounded-16 bg-surface-2">
        <Image
          src={image}
          alt={imageAlt}
          aria-hidden={imageAlt ? undefined : "true"}
          fill
          sizes="(min-width: 1280px) 648px, (min-width: 768px) 46vw, 90vw"
          className="object-contain transition-transform duration-500 ease-out group-hover/link:scale-[1.03] motion-reduce:transition-none"
        />
      </span>
      <span className="flex flex-col gap-12">
        <span className="text-h4 font-semibold text-neutral-1">{title}</span>
        <span className={cn(BODY_TEXT, "text-pretty text-neutral-3")}>{description}</span>
      </span>
      <span className={cn(arrowLinkClass({}), "mt-auto group-hover/link:text-accent")}>
        <ArrowLinkContent label={learnMoreLabel} />
      </span>
    </Link>
  );
}

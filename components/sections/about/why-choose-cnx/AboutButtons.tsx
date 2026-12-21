import { ArrowRight } from "lucide-react";
import Button, { BUTTON_ICON_SIZE } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface Cta {
  label: string;
  href: string;
}

/** Gold and glass button pair on the dark About Us sections; full width and stacked on phones. */
export default function AboutButtons({ primary, secondary, size = "lg", className }: { primary: Cta; secondary: Cta; size?: "lg" | "xl"; className?: string }) {
  return (
    <div className={cn("flex w-full flex-col gap-12 md:flex-row md:flex-wrap", className)}>
      {primary.label ? (
        <Button href={primary.href} size={size}>
          {primary.label}
          <ArrowRight size={BUTTON_ICON_SIZE} aria-hidden="true" />
        </Button>
      ) : null}
      {secondary.label ? (
        <Button href={secondary.href} size={size} variant="secondary" className="border-white/45 bg-white/10 backdrop-blur-none hover:bg-white/20">
          {secondary.label}
        </Button>
      ) : null}
    </div>
  );
}

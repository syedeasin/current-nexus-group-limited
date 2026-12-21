import { cn } from "@/lib/utils";

interface DotEyebrowProps {
  label: string;
  /** "sm" is the 12px section label, "md" the 16px label of photo banners. */
  size?: "sm" | "md";
  tone?: "light" | "dark" | "pale" | "muted";
  className?: string;
}

// Figma #7a83cc is too faint for 12px text on white (3.6:1), so the light tone
// keeps it for the dot and darkens the words.
const TONES = {
  light: { dot: "bg-tertiary", text: "text-[#5a63b3]" },
  dark: { dot: "bg-tertiary", text: "text-[#8b94d6]" },
  pale: { dot: "bg-[#b9bff2]", text: "text-[#b9bff2]" },
  muted: { dot: "bg-[#9da3b4]", text: "text-[#9da3b4]" },
};

/** Figma dot eyebrow (About Us, Contact, photo banners): a round dot and an uppercase label. */
export default function DotEyebrow({ label, size = "sm", tone = "light", className }: DotEyebrowProps) {
  const styles = TONES[tone];
  if (size === "md") {
    return (
      <p className={cn("flex items-center gap-8 text-[16px] font-medium uppercase leading-[24px] tracking-[-0.4px]", styles.text, className)}>
        <span aria-hidden="true" className="flex size-16 shrink-0 items-center justify-center rounded-full bg-tertiary/30">
          <span className={cn("size-8 rounded-full", styles.dot)} />
        </span>
        {label}
      </p>
    );
  }
  return (
    <p className={cn("flex items-center gap-8 text-[12px] font-medium uppercase leading-[20px] tracking-[1px]", styles.text, className)}>
      <span aria-hidden="true" className={cn("size-8 shrink-0 rounded-full", styles.dot)} />
      {label}
    </p>
  );
}

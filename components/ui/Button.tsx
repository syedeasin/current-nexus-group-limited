import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "light" | "ghost";
type ButtonSize = "lg" | "sm" | "xl";

interface ButtonSharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = ButtonSharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

type ButtonAsLink = ButtonSharedProps &
  Omit<ComponentProps<typeof Link>, "className" | "children" | "href"> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

/**
 * Icon size every button in the design uses, at every button size. Exported so
 * call sites pass `size={BUTTON_ICON_SIZE}` instead of guessing a number.
 */
export const BUTTON_ICON_SIZE = 20;

/** Figma: Button / Primary size S (44px tall, 14px Medium label) uses a 16px icon. */
export const BUTTON_ICON_SIZE_SM = 16;

const variantStyles: Record<ButtonVariant, string> = {
  /** Figma: Button / Primary. Hover #CAA358, pressed #BB9752, focus = 2px primary border. */
  primary:
    "border-2 border-transparent bg-secondary text-neutral-1 hover:bg-secondary-hover active:bg-secondary-pressed focus-visible:border-primary focus-visible:outline-none",
  /** Glass button for dark sections (Figma node 4031:5043/4013:9986: white 5% fill, white 10% border, 10.45px blur). */
  secondary:
    "border border-white/10 bg-white/5 text-white backdrop-blur-[10.45px] hover:bg-white/10",
  outline:
    "border border-secondary bg-transparent text-secondary hover:bg-secondary hover:text-neutral-1",
  /** Figma: Button / Outline on light sections. White fill, light grey border. */
  light: "border border-neutral-10 bg-white text-neutral-1 hover:border-neutral-1 active:bg-surface-2",
  ghost: "bg-transparent text-neutral-1 hover:text-secondary",
};

/**
 * Button sizes: large is 32px side padding (60px tall), medium 24px (48px
 * tall). All use 18px text, an 8px text-icon gap, 20px icons and a pill radius.
 */
const sizeStyles: Record<ButtonSize, string> = {
  xl: "h-60 gap-8 px-32 text-btn-lg",
  lg: "h-48 gap-8 px-24 text-btn-sm",
  sm: "h-44 gap-8 px-20 text-btn-xs font-medium",
};

// Hover is a colour shift only and press is a 2% squeeze — deliberately small,
// so a page of buttons reads as calm. Timing comes from the motion tokens, and
// focus uses an outline (not a ring) so it stays visible on light and dark
// surfaces alike.
const baseStyles = [
  "inline-flex shrink-0 items-center justify-center rounded-full font-semibold [&_svg]:shrink-0",
  "transition-[background-color,border-color,color,transform] duration-[var(--dur-fast)] ease-[var(--ease-out)]",
  "active:scale-[0.98] active:duration-100",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary",
  "disabled:pointer-events-none disabled:opacity-50",
  "motion-reduce:transition-none motion-reduce:active:scale-100",
].join(" ");

export default function Button(props: ButtonProps) {
  const { variant = "primary", size = "lg", className, children, href, ...rest } = props;
  const classes = cn(baseStyles, variantStyles[variant], sizeStyles[size], className);

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        {...(rest as Omit<ComponentProps<typeof Link>, "href" | "className" | "children">)}
      >
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}

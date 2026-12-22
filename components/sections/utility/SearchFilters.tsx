"use client";

import { useRef } from "react";
import { ChevronDown } from "lucide-react";

/**
 * The filter form submits itself when a box or the date changes (GET, so the
 * results stay a plain server-rendered page and every state has a URL). The
 * Apply button stays for keyboard users who prefer to set several boxes first
 * and for visitors without JavaScript.
 */
export function AutoSubmitForm({ children, className, label }: { children: React.ReactNode; className?: string; label: string }) {
  const ref = useRef<HTMLFormElement>(null);
  return (
    <form ref={ref} action="" method="get" aria-label={label} className={className} onChange={() => ref.current?.requestSubmit()}>
      {children}
    </form>
  );
}

/** Native select styled like Figma's dropdown, so it stays accessible everywhere. */
export function SelectField({
  name,
  value,
  label,
  options,
  compact = false,
  submitOnChange = false,
}: {
  name: string;
  value: string;
  label: string;
  options: { value: string; label: string }[];
  compact?: boolean;
  submitOnChange?: boolean;
}) {
  return (
    <span className="relative inline-flex w-full">
      <select
        name={name}
        defaultValue={value}
        aria-label={label}
        onChange={submitOnChange ? (event) => event.currentTarget.form?.requestSubmit() : undefined}
        className={
          compact
            ? "w-full cursor-pointer appearance-none rounded-12 border border-neutral-9 bg-white py-10 pr-40 pl-16 text-[14px] font-medium leading-[20px] text-neutral-1 transition-colors duration-150 hover:border-neutral-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            : "w-full cursor-pointer appearance-none rounded-12 border border-neutral-9 bg-white py-12 pr-44 pl-16 text-[16px] leading-[24px] text-neutral-1 transition-colors duration-150 hover:border-neutral-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        }
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-14 size-16 -translate-y-1/2 text-neutral-1" />
    </span>
  );
}

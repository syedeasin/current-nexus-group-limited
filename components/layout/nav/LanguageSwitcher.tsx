"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Globe, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLocaleSwitch } from "@/src/hooks/useLocaleSwitch";
import type { Locale } from "@/i18n/routing";

const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  fr: "Français",
};

/** Language menu in the desktop top bar (Figma: Top bar → Item / Language). */
export default function LanguageSwitcher() {
  const t = useTranslations("nav");
  const { locale, locales, selectLocale } = useLocaleSwitch();
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }
    function onPointerDown(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isOpen]);

  function handleSelect(code: Locale) {
    setIsOpen(false);
    selectLocale(code);
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-label={`${LOCALE_NAMES[locale]}, ${t("changeLanguage")}`}
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((value) => !value)}
        className="flex h-40 items-center gap-6 whitespace-nowrap rounded-4 text-p4 tracking-[-0.5px] text-white transition-colors duration-150 hover:text-secondary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary"
      >
        <Globe size={16} className="shrink-0 opacity-88" aria-hidden="true" />
        <span>{LOCALE_NAMES[locale]}</span>
        <ChevronDown
          size={16}
          aria-hidden="true"
          className={cn("shrink-0 opacity-72 transition-transform duration-200 motion-reduce:transition-none", isOpen && "rotate-180")}
        />
      </button>

      <div
        id={menuId}
        role="menu"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={cn(
          "absolute right-0 top-full z-50 mt-4 min-w-140 rounded-8 py-8 shadow-lg",
          "bg-white border border-neutral-10",
          "transition-opacity duration-200 ease-out motion-reduce:transition-none",
          isOpen ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
        )}
      >
        {locales.map((code) => (
          <button
            key={code}
            type="button"
            role="menuitemradio"
            aria-checked={locale === code}
            onClick={() => handleSelect(code)}
            className={cn(
              "flex w-full items-center gap-8 tracking-normal px-16 py-8 text-p3 text-neutral-1 transition-colors hover:bg-neutral-10",
              locale === code && "font-medium text-secondary"
            )}
          >
            <span className="w-24 shrink-0">{code.toUpperCase()}</span>
            <span className="text-neutral-4">{LOCALE_NAMES[code]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

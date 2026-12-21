"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Search } from "lucide-react";
import { ArrowRight } from "@/components/icons/ArrowRight";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";
import MobileDrawer from "./MobileDrawer";
import MenuPanel from "./MenuPanel";
import SearchOverlay from "./SearchOverlay";
import Logo from "./Logo";
import { cn } from "@/lib/utils";
import { NAV_ITEMS, type NavItem } from "@/config/nav.config";
import { useMenuState } from "@/src/hooks/useMenuState";
import { useHeaderScroll } from "@/src/hooks/useHeaderScroll";

interface NavbarProps {
  navItems?: NavItem[];
  /** 40px bar above the menu row on desktop (<TopBar>, rendered on the server). */
  topBar?: ReactNode;
}

export default function Navbar({ navItems = NAV_ITEMS, topBar }: NavbarProps) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement | null>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement | null>(null);

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const { openKey, open, scheduleOpen, scheduleClose, close } = useMenuState(headerRef, pathname);

  const forceOpen = openKey !== null || isSearchOpen || isMobileOpen;
  const { visual, hidden } = useHeaderScroll({ forceOpen, pathname });
  const isTransparent = visual === "transparent";
  const barShown = !isTransparent && !hidden;

  // Lets sticky in-page menus (product-page section nav) sit under the white
  // bar while it is on screen and move up to the top edge once it slides away.
  useEffect(() => {
    document.documentElement.dataset.header = barShown ? "shown" : "hidden";
  }, [barShown]);

  // The top bar belongs to the top of the page: once the header is fixed it
  // scrolls off with the page and only the 88px menu row stays. The offset is
  // written straight to the element so scrolling never re-renders the header.
  useEffect(() => {
    function syncTopBar() {
      headerRef.current?.style.setProperty("--page-scroll", `${-Math.max(0, Math.min(window.scrollY, 40))}px`);
    }
    syncTopBar();
    window.addEventListener("scroll", syncTopBar, { passive: true });
    return () => window.removeEventListener("scroll", syncTopBar);
  }, [pathname]);

  function handleHoverItem(key: string) {
    setIsSearchOpen(false);
    scheduleOpen(key);
  }

  // Click opens (never toggles closed): hover already auto-opens the panel, so a
  // toggle would race — by the time the click lands the panel is usually open,
  // and toggling would close it, which read as "the click did nothing". Opening
  // is idempotent, so one click is always deterministic. Close via hover-away,
  // outside-click, or Escape.
  function handleToggleItem(key: string) {
    setIsSearchOpen(false);
    open(key);
  }

  function handleOpenSearch() {
    close();
    setIsSearchOpen((value) => !value);
  }

  function handleCloseSearch() {
    setIsSearchOpen(false);
  }

  function handleMobileOpenChange(next: boolean) {
    if (next) {
      close();
      setIsSearchOpen(false);
    }
    setIsMobileOpen(next);
  }

  return (
      <>
        <header
            ref={headerRef}
            onMouseLeave={scheduleClose}
            style={{
              // No opacity here: the white bar must stay fully opaque as it moves,
              // otherwise the page scrolls through it while it slides. Only the
              // transform animates the show/hide; colour props cover the
              // transparent <-> white swap over the hero.
              transitionProperty: "transform, background-color, border-color, box-shadow, color",
              // Slide DOWN into view: long and gently decelerated (ease-out-cubic) — a
              // slow, smooth settle rather than a snap. Slide UP out of view: short
              // and accelerated (ease-in) — gets out of the way fast.
              // Order: transform, background-color, border-color, box-shadow, color.
              transitionDuration: hidden
                ? "280ms, 400ms, 300ms, 250ms, 250ms"
                : "820ms, 400ms, 300ms, 450ms, 250ms",
              transitionTimingFunction: hidden
                ? "cubic-bezier(0.4, 0, 1, 1), ease-out, ease-out, ease-out, ease-out"
                : "cubic-bezier(0.33, 1, 0.68, 1), ease-out, ease-out, ease-out, ease-out",
            }}
            className={cn(
                "inset-x-0 z-50 transform-gpu will-change-transform motion-reduce:transition-none",
                // Over the hero: absolute, so it scrolls away with the section (not sticky).
                // Past the hero: fixed, with the hide-on-down / show-on-up behavior.
                isTransparent ? "absolute top-0" : "fixed top-0 xl:top-[var(--page-scroll,0px)]",
                hidden ? "-translate-y-full" : "translate-y-0",
                isTransparent
                    ? "bg-transparent text-white"
                    : "bg-white text-neutral-1 border-b border-border-divider",
                // Subtle shadow lifts the white bar off the page. While a mega
                // panel is open the shadow belongs to the panel, not the bar, so
                // drop it here to avoid a second seam under the header.
                !isTransparent &&
                    openKey === null &&
                    "shadow-[0_4px_12px_-6px_rgba(10,13,27,0.10)]"
            )}
        >
          {topBar}

          {/* ডেস্কটপ রো */}
          {/* Desktop row uses the Figma header gutter (--header-gutter: 100 at 1280,
              120 at 1440, 140 at 1600), capped at the 1320 content width, so the
              content column matches the Figma header frames. Gaps step up at
              1400/1500 for the nav; the search and contact buttons step to
              48px / 24px padding at 1440 (min-[90rem]). */}
          <div className="mx-auto hidden h-88 w-full max-w-[calc(var(--container-max)+var(--header-gutter)*2)] items-center justify-between gap-8 px-[var(--header-gutter)] py-20 min-[1400px]:gap-16 min-[1500px]:gap-24 xl:flex">
            <Link href="/" className="shrink-0">
              <Logo isTransparent={isTransparent} width={129} height={32} className="h-32 w-129" />
            </Link>

            <DesktopNav
                items={navItems}
                isTransparent={isTransparent}
                pathname={pathname}
                openKey={openKey}
                onHover={handleHoverItem}
                onToggle={handleToggleItem}
                onLeaveAll={close}
            />

            <div className="flex shrink-0 items-center">
              <button
                  type="button"
                  aria-label={t("search")}
                  onClick={handleOpenSearch}
                  className={cn(
                      "rounded-full p-10 transition-colors hover:text-secondary min-[90rem]:p-14",
                      isTransparent ? "text-white" : "text-neutral-1"
                  )}
              >
                <Search size={20} />
              </button>

              <Link
                  href="/contact"
                  className="flex h-48 shrink-0 items-center gap-8 rounded-full bg-secondary px-16 text-btn-sm font-semibold text-neutral-1 transition-colors duration-[var(--dur-base)] ease-[var(--ease-out)] hover:brightness-95 min-[90rem]:px-24"
              >
                <span className="whitespace-nowrap">{t("contact")}</span>
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>

          {/* মোবাইল কম্প্যাক্ট বার */}
          <MobileNav
              isTransparent={isTransparent}
              isOpen={isMobileOpen}
              onOpenChange={handleMobileOpenChange}
              onOpenSearch={handleOpenSearch}
              triggerRef={mobileTriggerRef}
          />

          {/* মেগা মেনু প্যানেল — হেডারের সাথে অ্যাংকর করা, ফুল উইড্থ */}
          {navItems.map((item) => (
              <MenuPanel
                  key={item.labelKey}
                  item={item}
                  panelId={`mega-${item.labelKey}`}
                  isOpen={openKey === item.labelKey}
                  pathname={pathname}
                  onClose={close}
              />
          ))}

          <SearchOverlay isOpen={isSearchOpen} onClose={handleCloseSearch} />
        </header>

        {/* ফুল-স্ক্রিন মোবাইল ড্রয়ার — হেডারের বাইরে, DOM-এ পরে থাকায় এটি হেডারের উপরে বসে (z-50 উভয়ই) */}
        <MobileDrawer items={navItems} isOpen={isMobileOpen} onClose={() => setIsMobileOpen(false)} triggerRef={mobileTriggerRef} />

        {/* স্পেসার - হেডারের উচ্চতা অনুযায়ী (হিরো পেজে HeroCarousel এর negative margin এটা ক্যান্সেল করে) */}
        <div className="h-56 xl:h-128" />
      </>
  );
}

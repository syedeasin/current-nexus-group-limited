"use client";

import { Fragment } from "react";
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent } from "react";
import Image from "@/components/ui/Picture";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { NAV_BRAND_LOGO_HEIGHT, type NavGroup, type NavItem, type NavLink } from "@/config/nav.config";

interface MenuPanelProps {
  item: NavItem;
  panelId: string;
  isOpen: boolean;
  pathname: string;
  onClose: () => void;
}

/** Web/16px/Medium · 24 · -0.5 — every label in the panels (Figma "03 · Navigation — Mega menu"). */
const LABEL = "text-p3 font-medium tracking-[-0.5px]";

/** Flat-panel link (About Us / Services when they list more than one page). */
const PANEL_LINK = cn(LABEL, "text-neutral-1 transition-colors duration-150 hover:text-primary focus-visible:text-primary");

/** Same left/right edge as the header row above it. */
const PANEL_ROW = "mx-auto w-full max-w-[calc(var(--container-max)+var(--header-gutter)*2)]";

const FOCUS_RING = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2";

/** Thin vertical rule between flat-panel items. */
function Divider({ className }: { className?: string }) {
  return <div aria-hidden className={cn("w-1 shrink-0 bg-neutral-10", className)} />;
}

/** Moves focus between the panel's own links with Up/Down/Home/End. */
function handlePanelKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
  if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;

  const root = event.currentTarget;
  const links = Array.from(root.querySelectorAll<HTMLAnchorElement>("a[href]"));
  if (links.length === 0) return;
  const currentIndex = links.indexOf(document.activeElement as HTMLAnchorElement);

  let nextIndex = currentIndex;
  if (event.key === "ArrowDown") nextIndex = currentIndex + 1 >= links.length ? 0 : currentIndex + 1;
  else if (event.key === "ArrowUp") nextIndex = currentIndex - 1 < 0 ? links.length - 1 : currentIndex - 1;
  else if (event.key === "Home") nextIndex = 0;
  else if (event.key === "End") nextIndex = links.length - 1;

  event.preventDefault();
  links[nextIndex]?.focus();
}

/**
 * Columns each group gets out of the panel's three: a lone group spreads over
 * all three (Manufacturing → Solar Panels: 2 + 2 + 1), and with two groups the
 * longer list takes two (Solutions: 3 + 2, Renewable Projects: 3).
 */
function groupColumns(groups: NavGroup[]): number[] {
  if (groups.length === 1) return [3];
  const columns = groups.map(() => 1);
  let spare = Math.max(0, 3 - groups.length);
  const byLength = groups
    .map((group, index) => ({ index, count: group.links?.length ?? 0 }))
    .sort((a, b) => b.count - a.count);
  for (const { index } of byLength) {
    if (spare === 0) break;
    columns[index] += 1;
    spare -= 1;
  }
  return columns;
}

/** Thumbnail + label row. Hover: light surface and primary label (Figma "Menu item / Hover"). */
function MenuItem({ link, pathname, onClose }: { link: NavLink; pathname: string; onClose: () => void }) {
  const t = useTranslations("nav");
  const active = pathname === link.href;
  const label = link.label ?? (link.labelKey ? t(link.labelKey) : "");
  return (
    <Link
      href={link.href}
      onClick={onClose}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group/item flex items-center gap-16 rounded-8 p-8 transition-colors duration-150 hover:bg-surface-2 focus-visible:bg-surface-2",
        FOCUS_RING,
        active && "bg-surface-2"
      )}
    >
      <span aria-hidden className="relative h-54 w-72 shrink-0 overflow-hidden rounded-[6px] bg-surface-2">
        {link.image ? (
          <Image
            src={link.image}
            alt=""
            fill
            sizes="72px"
            className="object-cover transition-transform duration-300 ease-out group-hover/item:scale-105 motion-reduce:transition-none"
          />
        ) : null}
      </span>
      <span
        className={cn(
          LABEL,
          "min-w-0 flex-1 text-neutral-1 transition-colors duration-150 group-hover/item:text-primary group-focus-visible/item:text-primary",
          active && "text-primary"
        )}
      >
        {label}
      </span>
    </Link>
  );
}

/**
 * Every group side by side, each headed by a link to its overview page and
 * split from the next by a hairline: Manufacturing shows Solar Panels (and
 * BESS once it has pages), Solutions & Projects shows Solutions | Renewable
 * Projects. Items run down each column first.
 */
function GroupsPanel({ groups: allGroups, pathname, onClose }: { groups: NavGroup[]; pathname: string; onClose: () => void }) {
  const t = useTranslations("nav");
  // A group with no published pages yet (BESS today) would be a lone heading:
  // leave it out, so Manufacturing shows Solar Panels across the full row.
  const filled = allGroups.filter((group) => (group.links?.length ?? 0) > 0);
  const groups = filled.length > 0 ? filled : allGroups;
  const columns = groupColumns(groups);

  return (
    <div className={cn(PANEL_ROW, "flex items-start px-[calc(var(--header-gutter)-8px)] py-32")}>
      {groups.map((group, index) => {
        const links = group.links ?? [];
        const cols = columns[index];
        const rows = Math.max(1, Math.ceil(links.length / cols));
        const headerActive = pathname === group.href;
        return (
          <Fragment key={group.href}>
            {index > 0 && <div aria-hidden className="mx-40 w-1 shrink-0 self-stretch bg-border-divider" />}
            <div className="flex min-w-0 flex-col gap-12" style={{ flex: `${cols} 1 0%` }}>
              <Link
                href={group.href}
                onClick={onClose}
                aria-current={headerActive ? "page" : undefined}
                className={cn(
                  LABEL,
                  "group/head inline-flex w-fit items-center gap-6 rounded-4 pl-8 text-primary",
                  FOCUS_RING
                )}
              >
                <span className="underline-offset-4 group-hover/head:underline">{t(group.labelKey)}</span>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-200 ease-out group-hover/head:translate-x-2 motion-reduce:transition-none"
                />
              </Link>
              {links.length > 0 && (
                <ul
                  className="grid grid-flow-col gap-x-24 gap-y-4"
                  style={
                    {
                      gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
                      gridTemplateRows: `repeat(${rows}, auto)`,
                    } as CSSProperties
                  }
                >
                  {links.map((link) => (
                    <li key={link.href} className="min-w-0">
                      <MenuItem link={link} pathname={pathname} onClose={onClose} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}

export default function MenuPanel({ item, panelId, isOpen, pathname, onClose }: MenuPanelProps) {
  const t = useTranslations("nav");
  const panel = item.panel;

  return (
    <div
      id={panelId}
      role="region"
      aria-label={t(item.labelKey)}
      aria-hidden={!isOpen}
      inert={!isOpen}
      onKeyDown={handlePanelKeyDown}
      className={cn(
        "absolute left-0 right-0 top-full z-40 hidden xl:block",
        // No top border: the header's 1px bottom border already draws the seam.
        // A soft downward shadow separates the panel from the page content below.
        "bg-white shadow-[0_20px_28px_-16px_rgba(10,13,27,0.16)]",
        "transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none",
        isOpen ? "visible translate-y-0 opacity-100" : "invisible pointer-events-none -translate-y-8 opacity-0"
      )}
    >
      {panel.kind === "flat" && (
        // One horizontal row, items separated by a hairline rule.
        <div className={cn(PANEL_ROW, "flex flex-wrap items-center gap-y-20 px-[var(--header-gutter)] py-40")}>
          {panel.items.map((link, index) => {
            const active = pathname === link.href;
            return (
              <Fragment key={link.href}>
                {index > 0 && <Divider className="mx-20 h-16" />}
                <Link
                  href={link.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={cn(PANEL_LINK, active && "text-primary")}
                >
                  {link.label ?? (link.labelKey ? t(link.labelKey) : "")}
                </Link>
              </Fragment>
            );
          })}
        </div>
      )}

      {panel.kind === "brands" && (
        <div className={cn(PANEL_ROW, "flex flex-col gap-24 px-[var(--header-gutter)] py-40")}>
          {panel.items.length > 0 && (
            // Seven equal cards across the row (Figma "Brand grid"); fewer
            // published brands keep the same card width and sit to the left.
            <ul className="grid grid-cols-7 gap-12">
              {panel.items.map((brand) => {
                const active = pathname === brand.href;
                const name = brand.label ?? (brand.labelKey ? t(brand.labelKey) : "");
                return (
                  <li key={brand.href}>
                    <Link
                      href={brand.href}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      aria-label={brand.logo ? name : undefined}
                      className={cn(
                        "group/brand flex h-72 items-center justify-center rounded-8 border bg-white px-16 transition-colors duration-150",
                        "hover:border-primary focus-visible:border-primary",
                        FOCUS_RING,
                        active ? "border-primary" : "border-neutral-10"
                      )}
                    >
                      {brand.logo ? (
                        // Logos sit desaturated at 80% until pointed at, then show their own colours.
                        <Image
                          src={brand.logo}
                          alt=""
                          // Uploaded logos have no known width: let the height fix
                          // the size and the browser keep the aspect ratio.
                          width={brand.logoWidth ?? 160}
                          height={NAV_BRAND_LOGO_HEIGHT}
                          style={{ height: NAV_BRAND_LOGO_HEIGHT, width: brand.logoWidth ?? "auto" }}
                          className={cn(
                            "max-w-full object-contain transition-[filter,opacity] duration-150",
                            active
                              ? "opacity-100 grayscale-0"
                              : "opacity-80 grayscale group-hover/brand:opacity-100 group-hover/brand:grayscale-0 group-focus-visible/brand:opacity-100 group-focus-visible/brand:grayscale-0"
                          )}
                        />
                      ) : (
                        <span className={cn(LABEL, "text-neutral-1 group-hover/brand:text-primary")}>{name}</span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
          {panel.viewAll ? (
            <Link
              href={panel.viewAll.href}
              onClick={onClose}
              aria-current={pathname === panel.viewAll.href ? "page" : undefined}
              className={cn(LABEL, "group/all inline-flex w-fit items-center gap-6 rounded-4 text-primary", FOCUS_RING)}
            >
              <span className="underline-offset-4 group-hover/all:underline">
                {panel.viewAll.label ?? (panel.viewAll.labelKey ? t(panel.viewAll.labelKey) : "")}
              </span>
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-200 ease-out group-hover/all:translate-x-2 motion-reduce:transition-none"
              />
            </Link>
          ) : null}
        </div>
      )}

      {panel.kind === "groups" && <GroupsPanel groups={panel.groups} pathname={pathname} onClose={onClose} />}
    </div>
  );
}

import type { ReactNode } from "react";
import { getLocale, getTranslations } from "next-intl/server";
import { Mail } from "lucide-react";
import { ArrowRight } from "@/components/icons/ArrowRight";
import { Whatsapp } from "@/components/icons/Whatsapp";
import { Link } from "@/i18n/navigation";
import { getNewsLinkFallbackLocale } from "@/lib/data/news";
import { cn } from "@/lib/utils";
import LanguageSwitcher from "./LanguageSwitcher";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary";
const ITEM_CLASS = cn(
  "flex items-center gap-8 whitespace-nowrap rounded-4 transition-colors duration-150 hover:text-secondary",
  FOCUS
);

function Divider() {
  return <span aria-hidden="true" className="h-14 w-px shrink-0 bg-white" />;
}

/**
 * Figma: Top bar / Desktop (40px, 1280 and up). Tablet and mobile have no top
 * bar by design; the language choice lives in the mobile menu there.
 *
 * Copy: Dashboard → Pages → Header navigation → Top bar. Email and WhatsApp:
 * Dashboard → Pages → Footer → Contact info (defaults in site.config.ts). An
 * empty value hides its item together with the divider.
 */
export default async function TopBar() {
  const [t, footer] = await Promise.all([getTranslations("topBar"), getTranslations("footer")]);
  const value = (key: string) => (footer.has(`contact.${key}` as never) ? footer(`contact.${key}` as never).trim() : "");
  const email = value("email");
  const whatsapp = value("whatsapp").replace(/\D/g, "");
  const showNews = t("show") === "true" && t("message").trim() !== "";
  const newsLocale = showNews ? await getNewsLinkFallbackLocale(t("href"), await getLocale()) : undefined;

  const contactItems: { key: string; node: ReactNode }[] = [];
  if (whatsapp) {
    contactItems.push({
      key: "whatsapp",
      node: (
        <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className={ITEM_CLASS}>
          <Whatsapp size={16} className="shrink-0 opacity-88" />
          {t("whatsapp")}
        </a>
      ),
    });
  }
  if (email) {
    contactItems.push({
      key: "email",
      node: (
        <a href={`mailto:${email}`} className={ITEM_CLASS}>
          <Mail size={16} className="shrink-0 opacity-88" aria-hidden="true" />
          {email.toLowerCase()}
        </a>
      ),
    });
  }

  return (
    <div className="hidden h-40 bg-primary text-p4 tracking-[-0.5px] text-white xl:block">
      <div className="mx-auto flex h-full w-full max-w-[calc(var(--container-max)+var(--header-gutter)*2)] items-center justify-between gap-24 px-[var(--header-gutter)]">
        {showNews ? (
          <Link
            href={t("href")}
            locale={newsLocale}
            hrefLang={newsLocale}
            className={cn("group flex min-w-0 items-center gap-12 rounded-4", FOCUS)}
          >
            <span className="shrink-0 font-semibold text-secondary">{t("tag")}</span>
            <Divider />
            <span className="truncate">{t("message")}</span>
            <span className="flex shrink-0 items-center gap-4 transition-colors duration-150 group-hover:text-secondary">
              {t("cta")}
              <ArrowRight size={16} className="opacity-72" />
            </span>
          </Link>
        ) : (
          <span />
        )}

        <div className="flex shrink-0 items-center gap-20">
          {contactItems.map(({ key, node }) => (
            <div key={key} className="flex items-center gap-20">
              {node}
              <Divider />
            </div>
          ))}
          <LanguageSwitcher />
        </div>
      </div>
    </div>
  );
}

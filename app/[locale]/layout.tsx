import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale, type AbstractIntlMessages } from "next-intl";
import { getMessages } from "next-intl/server";
import { switzer } from "@/app/fonts";
import { routing } from "@/i18n/routing";
import { siteConfig } from "@/site.config";
import { getSiteSettings } from "@/lib/site-settings";
import SmoothScrollProvider from "@/lib/motion/smooth-scroll-provider";
import "@/app/globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const { allowIndexing } = await getSiteSettings();
  return {
    title: {
      default: siteConfig.name,
      template: `%s | ${siteConfig.name}`,
    },
    description:
      "Solar, BESS and energy manufacturing partner. Tier 1 brands, global distribution and end to end project support.",
    // Dashboard → Settings → Website. robots.txt is the main switch; this
    // covers pages that don't set robots themselves.
    ...(allowIndexing ? {} : { robots: { index: false, follow: false } }),
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Only the namespaces client components read (useTranslations in "use client"
  // files: nav, contact.form, home.applicationScenes). Passing every message
  // put ~300 KB of copy into each page's HTML.
  const messages = (await getMessages()) as Record<string, Record<string, unknown>>;
  const clientMessages = {
    nav: messages.nav,
    contact: { form: messages.contact?.form },
    home: { applicationScenes: messages.home?.applicationScenes },
  } as AbstractIntlMessages;

  return (
    <html lang={locale} className={`${switzer.variable} h-full antialiased`}>
      {/* Browser extensions (Grammarly, ColorZilla…) add attributes to <body> before
          React hydrates; that mismatch is not ours, so it is not reported. */}
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <NextIntlClientProvider messages={clientMessages}>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

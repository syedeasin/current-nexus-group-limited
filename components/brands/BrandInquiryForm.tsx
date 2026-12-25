"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { CheckCircle2 } from "lucide-react";
import { usePathname } from "@/i18n/navigation";
import Button, { BUTTON_ICON_SIZE } from "@/components/ui/Button";
import { CAPTION_TEXT } from "@/components/ui/RichText";
import { ArrowRight } from "@/components/icons/ArrowRight";
import SectionHeader, { SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import Container from "@/components/layout/Container";
import { Field, FieldControl } from "@/components/sections/contact/FormFields";
import { BRAND_QUOTE_EVENT } from "@/components/brands/BrandProducts";
import { submitBrandInquiry, type ContactErrorKey, type ContactFieldError } from "@/lib/inquiries/actions";
import { revealOnMount } from "@/lib/motion/reveal-on-mount";
import { cn } from "@/lib/utils";
import type { BrandContent } from "@/lib/brands/content";

/** The field a product's "Request a quote" fills in. */
const MODEL_FIELD_ID = "model";

/**
 * Final inquiry (brief §11). Fields are edited per brand in Dashboard → Tier 1
 * Brands → Final inquiry; validation messages, consent and success copy are
 * shared with the Contact form (Pages → Contact) so they're edited once.
 */
export default function BrandInquiryForm({ slug, data }: { slug: string; data: BrandContent["inquiry"] }) {
  const t = useTranslations("contact.form");
  const locale = useLocale();
  const pathname = usePathname();
  const formRef = useRef<HTMLFormElement>(null);
  const [pending, setPending] = useState(false);
  const [errorKey, setErrorKey] = useState<ContactErrorKey | null>(null);
  const [fieldErrors, setFieldErrors] = useState<ContactFieldError[]>([]);
  const [sentTo, setSentTo] = useState<string | null>(null);

  // A product's "Request a quote" button names its series here.
  useEffect(() => {
    function onQuote(event: Event) {
      const series = (event as CustomEvent<string>).detail;
      const input = formRef.current?.elements.namedItem(MODEL_FIELD_ID);
      if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) {
        input.value = series;
      }
    }
    window.addEventListener(BRAND_QUOTE_EVENT, onQuote);
    return () => window.removeEventListener(BRAND_QUOTE_EVENT, onQuote);
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setPending(true);
    setErrorKey(null);
    setFieldErrors([]);
    try {
      const result = await submitBrandInquiry(locale, slug, formData);
      if (result.ok) {
        setSentTo(String(formData.get("email") ?? ""));
        form.reset();
      } else {
        setErrorKey(result.error);
        setFieldErrors(result.fields ?? []);
        const first = result.fields?.[0];
        if (first) form.querySelector<HTMLElement>(`[name="${first.id}"]`)?.focus();
      }
    } catch {
      setErrorKey("generic");
    }
    setPending(false);
  }

  const err = (id: string) => {
    const found = fieldErrors.find((e) => e.id === id);
    return found ? t(`errors.${found.error}`) : undefined;
  };
  const bannerError = errorKey && fieldErrors.length === 0 ? t(`errors.${errorKey}`) : null;

  return (
    <section id="inquiry" aria-label={data.heading} className="w-full scroll-mt-96 bg-white">
      <Container className={cn("grid gap-32 md:gap-40 xl:grid-cols-[minmax(0,588fr)_minmax(0,652fr)] xl:gap-80", SECTION_PADDING)}>
        <SectionHeader eyebrow={data.eyebrow} heading={data.heading} intro={data.body} introClassName="max-w-535" className="xl:sticky xl:top-120 xl:self-start" />

        {sentTo !== null ? (
          <div ref={revealOnMount} tabIndex={-1} role="status" className="outline-none flex flex-col items-start gap-16 self-start rounded-16 bg-surface-2 p-24 xl:p-32">
            <span className="flex size-56 items-center justify-center rounded-full bg-success/10 text-success">
              <CheckCircle2 size={28} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <h3 className="text-h4 font-semibold text-neutral-1">{t("successHeading")}</h3>
            <p className="text-p3 text-neutral-3">{t("successBody", { email: sentTo })}</p>
            <button
              type="button"
              onClick={() => setSentTo(null)}
              className="mt-8 text-p3 font-medium text-primary underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {t("sendAnother")}
            </button>
          </div>
        ) : (
          <form ref={formRef} onSubmit={handleSubmit} noValidate className="relative min-w-0 self-start rounded-16 bg-surface-2 p-20 md:p-24 xl:p-32">
            <p className="sr-only">{t("requiredNote")}</p>

            {bannerError && (
              <p role="alert" className="mb-24 rounded-8 border border-error/30 bg-error/5 px-16 py-12 text-p4 text-error">
                {bannerError}
              </p>
            )}

            <div className="grid gap-x-16 gap-y-24 md:grid-cols-2 xl:gap-x-24">
              {data.fields.map((field) => (
                <Field
                  key={field.id}
                  id={`brand-${field.id}`}
                  label={field.label}
                  required={field.required}
                  error={err(field.id)}
                  className={cn("min-w-0 [&>label]:tracking-[-0.5px] [&>label]:text-neutral-1", field.fullWidth && "col-span-full")}
                >
                  <FieldControl
                    field={field}
                    compact
                    idPrefix="brand"
                    invalid={Boolean(err(field.id))}
                    describedBy={err(field.id) ? `brand-${field.id}-error` : undefined}
                  />
                </Field>
              ))}
            </div>

            {/* Honeypot: hidden from people and assistive tech; bots fill every field. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor="brand-website">Website</label>
              <input id="brand-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <input type="hidden" name="sourcePath" value={pathname} />

            <div className="mt-24">
              <label className="flex cursor-pointer items-start gap-12">
                <input
                  type="checkbox"
                  name="consent"
                  required
                  className="mt-1 size-18 shrink-0 accent-primary"
                  aria-invalid={Boolean(err("consent")) || undefined}
                  aria-describedby={err("consent") ? "brand-consent-error" : undefined}
                />
                <span className={cn(CAPTION_TEXT, "text-neutral-3")}>{t("consent")}</span>
              </label>
              {err("consent") && (
                <p id="brand-consent-error" className="mt-6 text-p4 text-error">
                  {err("consent")}
                </p>
              )}
            </div>

            <Button type="submit" disabled={pending} className="mt-24 w-full min-[481px]:w-fit">
              {pending ? t("sending") : data.submitLabel}
              <ArrowRight size={BUTTON_ICON_SIZE} />
            </Button>
          </form>
        )}
      </Container>
    </section>
  );
}

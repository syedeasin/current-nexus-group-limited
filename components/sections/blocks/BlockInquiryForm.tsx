"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { CheckCircle2, CircleCheck } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import Button, { BUTTON_ICON_SIZE } from "@/components/ui/Button";
import { CAPTION_TEXT } from "@/components/ui/RichText";
import { ArrowRight } from "@/components/icons/ArrowRight";
import SectionHeader, { SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import { Field, FieldControl } from "@/components/sections/contact/FormFields";
import { submitBlockInquiry, type ContactErrorKey, type ContactFieldError } from "@/lib/inquiries/actions";
import { readContactFields } from "@/lib/inquiries/form-fields";
import { entries, str } from "@/lib/page-content/read";
import type { MessageTree } from "@/lib/page-content/tree";
import { cascade } from "@/lib/motion/timing";
import { revealOnMount } from "@/lib/motion/reveal-on-mount";
import { cn } from "@/lib/utils";

/**
 * Inquiry section of a content-block page: heading, intro and an optional
 * "what to prepare" checklist beside a form whose fields are edited in
 * Dashboard → Pages. Validation and error texts are shared with the Contact
 * form; the privacy line under the button replaces the consent checkbox.
 */
export default function BlockInquiryForm({
  pageKey,
  sectionId,
  data,
  tone = "muted",
  layout = "split",
}: {
  pageKey: string;
  sectionId: string;
  data: MessageTree;
  /** Section background; the form card and checklist switch to grey on white. */
  tone?: "white" | "muted";
  /** `project` (Renewable Projects, Figma 701:116985): centred header, then a navy checklist card beside a bordered white form. */
  layout?: "split" | "project";
}) {
  const project = layout === "project";
  const t = useTranslations("contact.form");
  const locale = useLocale();
  const pathname = usePathname();
  const [pending, setPending] = useState(false);
  const [errorKey, setErrorKey] = useState<ContactErrorKey | null>(null);
  const [fieldErrors, setFieldErrors] = useState<ContactFieldError[]>([]);
  const [sent, setSent] = useState(false);

  const fields = readContactFields(data.fields);
  const checklist = entries(data.items)
    .map(([id, item]) => ({ id, text: str(item, "text") }))
    .filter((item) => item.text);
  const idPrefix = `${pageKey}-${sectionId}`;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setPending(true);
    setErrorKey(null);
    setFieldErrors([]);
    try {
      const result = await submitBlockInquiry(locale, pageKey, formData);
      if (result.ok) {
        setSent(true);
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
  const heading = str(data, "heading");

  return (
    <section id={sectionId} aria-label={heading} className={cn("w-full scroll-mt-96", tone === "white" ? "bg-white" : "bg-surface-2")}>
      <Container className={cn("flex flex-col gap-32 md:gap-40 xl:gap-48", SECTION_PADDING)}>
        {project ? <SectionHeader eyebrow={str(data, "eyebrow")} heading={heading} intro={str(data, "body")} centered introClassName="max-w-720" /> : null}
      <div
        className={cn(
          "grid gap-32 md:gap-40",
          project
            ? "mx-auto w-full max-w-1200 lg:grid-cols-[minmax(0,340fr)_minmax(0,532fr)] lg:gap-24 xl:grid-cols-[minmax(0,400fr)_minmax(0,656fr)] min-[90rem]:grid-cols-[minmax(0,440fr)_minmax(0,736fr)] min-[100rem]:grid-cols-[minmax(0,480fr)_minmax(0,816fr)]"
            : "lg:grid-cols-[minmax(0,588fr)_minmax(0,652fr)] lg:gap-48 xl:gap-80"
        )}
      >
        <div className={cn("flex flex-col gap-24", !project && "lg:sticky lg:top-120 lg:self-start", project && "lg:self-start")}>
          {project ? null : <SectionHeader eyebrow={str(data, "eyebrow")} heading={heading} intro={str(data, "body")} introClassName="lg:max-w-535" />}
          {project && checklist.length > 0 ? (
            <Reveal as="div" delay={cascade(2)} className="flex flex-col gap-24 rounded-16 bg-neutral-1 p-24 md:p-28 xl:p-32">
              <div className="flex flex-col gap-8 border-b border-white/10 pb-24">
                {str(data, "checklistCaption") ? <p className="text-[12px] leading-[16px] font-semibold tracking-[1px] text-secondary uppercase">{str(data, "checklistCaption")}</p> : null}
                {str(data, "checklistTitle") ? <h3 className="text-[20px] leading-[28px] font-semibold tracking-[-0.8px] text-white xl:text-[24px] xl:leading-[32px] xl:tracking-[-1px]">{str(data, "checklistTitle")}</h3> : null}
                {str(data, "checklistNote") ? <p className="text-[16px] leading-[24px] text-neutral-8">{str(data, "checklistNote")}</p> : null}
              </div>
              <ul className="flex flex-col gap-14">
                {checklist.map((item) => (
                  <li key={item.id} className="flex items-start gap-12 text-[15px] leading-[23px] font-medium text-white">
                    <CircleCheck size={20} aria-hidden="true" className="mt-2 shrink-0 text-secondary" />
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}
          {!project && checklist.length > 0 ? (
            <Reveal as="div" delay={cascade(3)} className={cn("flex flex-col gap-16 rounded-16 p-24", tone === "white" ? "bg-surface-2" : "bg-white")}>
              {str(data, "checklistTitle") ? <h3 className="text-h6 font-semibold text-neutral-1">{str(data, "checklistTitle")}</h3> : null}
              <ul className="flex flex-col gap-12">
                {checklist.map((item) => (
                  <li key={item.id} className="flex items-start gap-12 text-p3 text-neutral-2">
                    <CircleCheck size={20} aria-hidden="true" className="mt-2 shrink-0 text-secondary" />
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
              {str(data, "checklistNote") ? <p className="border-t border-neutral-10 pt-16 text-p4 text-neutral-4">{str(data, "checklistNote")}</p> : null}
            </Reveal>
          ) : null}
        </div>

        {sent ? (
          <div ref={revealOnMount} tabIndex={-1} role="status" className={cn("outline-none flex flex-col items-start gap-16 self-start rounded-16 p-24 xl:p-32", tone === "white" ? "bg-surface-2" : "bg-white")}>
            <span className="flex size-56 items-center justify-center rounded-full bg-success/10 text-success">
              <CheckCircle2 size={28} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <h3 className="text-h4 font-semibold text-neutral-1">{str(data, "successHeading") || t("successHeading")}</h3>
            <p className="text-p3 text-neutral-3">{str(data, "successBody")}</p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="mt-8 text-p3 font-medium text-primary underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {t("sendAnother")}
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className={cn(
              "relative min-w-0 self-start rounded-16",
              project ? "border border-neutral-10 bg-white p-24 md:p-40 min-[90rem]:p-48" : cn("p-20 md:p-24 xl:p-32", tone === "white" ? "bg-surface-2" : "bg-white")
            )}
          >
            {str(data, "formTitle") ? <h3 className={cn("text-h5 font-semibold text-neutral-1", project ? "mb-8" : "mb-24")}>{str(data, "formTitle")}</h3> : null}
            <p className={project ? "mb-24 text-[13px] leading-[20px] text-neutral-4" : "sr-only"}>{t("requiredNote")}</p>

            {bannerError && (
              <p role="alert" className="mb-24 rounded-8 border border-error/30 bg-error/5 px-16 py-12 text-p4 text-error">
                {bannerError}
              </p>
            )}

            <div className={cn("grid gap-x-16 gap-y-24 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2", project ? "xl:gap-x-16 xl:gap-y-20" : "xl:gap-x-24")}>
              {fields.map((field) => (
                <Field
                  key={field.id}
                  id={`${idPrefix}-${field.id}`}
                  label={field.label}
                  required={field.required}
                  error={err(field.id)}
                  className={cn(
                    field.fullWidth || field.type === "file" ? "col-span-full" : "",
                    "min-w-0 rounded-8 [&>label]:tracking-[-0.5px] [&>label]:text-neutral-1 transition-shadow duration-300"
                  )}
                >
                  <FieldControl
                    field={field}
                    compact
                    idPrefix={idPrefix}
                    invalid={Boolean(err(field.id))}
                    describedBy={err(field.id) ? `${idPrefix}-${field.id}-error` : undefined}
                  />
                </Field>
              ))}
            </div>

            {/* Honeypot: hidden from people and assistive tech; bots fill every field. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor={`${idPrefix}-website`}>Website</label>
              <input id={`${idPrefix}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <input type="hidden" name="sourcePath" value={pathname} />

            <Button type="submit" disabled={pending} size={project ? "xl" : "lg"} className="mt-24 w-full px-12 whitespace-nowrap min-[481px]:w-fit min-[481px]:px-24">
              {pending ? t("sending") : str(data, "submitLabel") || t("submit")}
              <ArrowRight size={BUTTON_ICON_SIZE} />
            </Button>
            {str(data, "privacy") ? (
              <p className={cn(CAPTION_TEXT, "mt-24 text-neutral-1")}>
                {str(data, "privacy")}{" "}
                {str(data, "privacyLinkLabel") && str(data, "privacyHref") ? (
                  <Link href={str(data, "privacyHref")} className="underline underline-offset-4 hover:text-primary">
                    {str(data, "privacyLinkLabel")}
                  </Link>
                ) : null}
              </p>
            ) : null}
          </form>
        )}
      </div>
      </Container>
    </section>
  );
}

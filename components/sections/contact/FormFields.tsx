import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import DatePicker from "@/components/sections/contact/DatePicker";
import FilePicker from "@/components/sections/contact/FilePicker";
import { cn } from "@/lib/utils";
import { FIELD_MAX_LENGTH, INQUIRY_FILE_ACCEPT, type ContactField } from "@/lib/inquiries/form-fields";

/**
 * Field rendering shared by every enquiry form built in the dashboard (the
 * Contact page and the Tier 1 brand pages): one control per field type, a
 * label with the required marker and an error line wired to aria-describedby.
 */

/** Browser autofill hints for the built-in fields. */
const AUTOCOMPLETE: Record<string, string> = {
  name: "name",
  email: "email",
  company: "organization",
  phone: "tel",
  country: "country-name",
};

const INPUT_CLASS =
  "min-h-52 w-full rounded-12 border border-[#d5d8df] bg-white px-16 py-13 text-[16px] leading-[24px] tracking-[-0.3px] text-neutral-1 outline-none transition-colors duration-200 placeholder:text-neutral-5 focus:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-[invalid=true]:border-error";

const COMPACT_INPUT_CLASS =
  "min-h-48 w-full rounded-8 border border-neutral-10 bg-white px-16 py-11 text-[16px] font-medium leading-[24px] tracking-[-0.5px] text-neutral-1 outline-none transition-colors duration-200 placeholder:text-neutral-4 focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-[invalid=true]:border-error";

export function FieldControl({
  field,
  compact = false,
  idPrefix,
  describedBy,
  invalid,
  defaultValue,
}: {
  field: ContactField;
  /** Figma "Form field": 48px controls with an 8px radius, one-line message box, designed file picker. */
  compact?: boolean;
  idPrefix: string;
  describedBy?: string;
  invalid: boolean;
  defaultValue?: string;
}) {
  const inputClass = compact ? COMPACT_INPUT_CLASS : INPUT_CLASS;
  const common = {
    id: `${idPrefix}-${field.id}`,
    name: field.id,
    required: field.required,
    "aria-invalid": invalid || undefined,
    "aria-describedby": describedBy,
  };
  if (field.type === "file") {
    if (compact) return <FilePicker {...common} accept={INQUIRY_FILE_ACCEPT} className={inputClass} />;
    return (
      <input
        {...common}
        type="file"
        accept={INQUIRY_FILE_ACCEPT}
        className={`${INPUT_CLASS} cursor-pointer file:mr-16 file:cursor-pointer file:rounded-full file:border-0 file:bg-surface-2 file:px-16 file:py-8 file:text-p4 file:font-semibold file:text-neutral-1 hover:file:bg-neutral-10`}
      />
    );
  }
  if (field.type === "date") {
    return (
      <DatePicker
        {...common}
        defaultValue={defaultValue}
        placeholder={field.placeholder || undefined}
        className={inputClass}
      />
    );
  }
  if (field.type === "textarea") {
    return (
      <textarea
        {...common}
        maxLength={FIELD_MAX_LENGTH.textarea}
        rows={compact ? 1 : 5}
        defaultValue={defaultValue}
        placeholder={field.placeholder || undefined}
        className={`block ${inputClass} resize-y ${compact ? "min-h-48 [field-sizing:content]" : "min-h-140"}`}
      />
    );
  }
  if (field.type === "select") {
    return (
      <span className="relative block">
      <select {...common} defaultValue={defaultValue ?? ""} className={cn(inputClass, "cursor-pointer appearance-none truncate pr-44 has-[option[value='']:checked]:text-neutral-4")}>
        <option value="" disabled={field.required}>
          {field.placeholder || "—"}
        </option>
        {field.options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
        <ChevronDown size={20} aria-hidden="true" className={cn("pointer-events-none absolute right-16 text-neutral-5", compact ? "top-14" : "top-16")} />
      </span>
    );
  }
  return (
    <input
      {...common}
      type={field.type === "number" ? "text" : field.type}
      inputMode={field.type === "number" ? "decimal" : undefined}
      maxLength={FIELD_MAX_LENGTH[field.type]}
      autoComplete={AUTOCOMPLETE[field.id]}
      defaultValue={defaultValue}
      placeholder={field.placeholder || undefined}
      className={inputClass}
    />
  );
}

export function Field({
  id,
  label,
  required,
  hint,
  error,
  children,
  className = "",
}: {
  id: string;
  label: string;
  required?: boolean;
  /** Small helper line under the control (e.g. accepted file types). */
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-8 block text-[14px] font-medium leading-[22px] tracking-[-0.2px] text-neutral-1">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-4 text-secondary">
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && <p className="mt-6 text-p4 text-neutral-5">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className="mt-6 text-p4 text-error">
          {error}
        </p>
      )}
    </div>
  );
}

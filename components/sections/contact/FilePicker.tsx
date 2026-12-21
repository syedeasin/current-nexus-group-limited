"use client";

import { useEffect, useRef, useState, type ComponentProps } from "react";
import { useTranslations } from "next-intl";
import { Paperclip } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * File field drawn like the other fields: the accepted types as grey text,
 * then the chosen file's name. The real file input lies over it, invisible, so
 * clicking, dropping a file, the keyboard and form.reset() all work natively.
 */
export default function FilePicker({ className, ...input }: ComponentProps<"input">) {
  const t = useTranslations("contact.form");
  const inputRef = useRef<HTMLInputElement>(null);
  const hintId = `${input.id}-file`;
  const [fileName, setFileName] = useState("");

  useEffect(() => {
    const form = inputRef.current?.form;
    const clear = () => setFileName("");
    form?.addEventListener("reset", clear);
    return () => form?.removeEventListener("reset", clear);
  }, []);

  return (
    <span
      className={cn(
        className,
        "relative flex items-center justify-between gap-12 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary has-[[aria-invalid=true]]:border-error",
        !fileName && "text-neutral-4"
      )}
    >
      <span id={hintId} className={fileName ? "truncate" : undefined}>
        {fileName || t("fileShort")}
      </span>
      <Paperclip size={20} aria-hidden="true" className="shrink-0 text-neutral-5 max-[480px]:hidden" />
      <input {...input} ref={inputRef} type="file" aria-describedby={[input["aria-describedby"], hintId].filter(Boolean).join(" ")} onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")} className="absolute inset-0 size-full cursor-pointer opacity-0" />
    </span>
  );
}

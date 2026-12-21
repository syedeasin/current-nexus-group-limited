import { ChevronDown, FileDown } from "lucide-react";
import { cn } from "@/lib/utils";

const LINK =
  "inline-flex min-h-24 items-center gap-8 rounded-4 text-left text-[14px] font-semibold leading-[20px] tracking-[-0.5px] text-neutral-1 transition-colors duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary";

interface DatasheetsProps {
  sheets: { id: string; label: string; href: string }[];
  /** "Datasheets", the name of the folded list. */
  label: string;
  /** Format name, read out before each file name. */
  name: string;
}

/** PDF datasheets of one module format: a single link, or a folded list when there are several. */
export default function Datasheets({ sheets, label, name }: DatasheetsProps) {
  if (sheets.length === 0) return null;
  const link = (sheet: DatasheetsProps["sheets"][number]) => (
    <a href={sheet.href} className={LINK}>
      <FileDown size={16} aria-hidden="true" className="shrink-0" />
      <span className="sr-only">{name}: </span>
      <span className="underline underline-offset-4">{sheet.label}</span>
      <span className="sr-only"> (PDF)</span>
    </a>
  );
  if (sheets.length === 1) return link(sheets[0]);

  return (
    <details className="group/sheets w-full">
      <summary className={cn(LINK, "cursor-pointer list-none [&::-webkit-details-marker]:hidden")}>
        <FileDown size={16} aria-hidden="true" className="shrink-0" />
        <span className="sr-only">{name}: </span>
        <span className="underline underline-offset-4">
          {label} ({sheets.length})
        </span>
        <ChevronDown size={16} aria-hidden="true" className="shrink-0 transition-transform duration-200 group-open/sheets:rotate-180 motion-reduce:transition-none" />
      </summary>
      <ul className="mt-4 flex flex-col gap-4 pl-24">
        {sheets.map((sheet) => (
          <li key={sheet.id}>{link(sheet)}</li>
        ))}
      </ul>
    </details>
  );
}

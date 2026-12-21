import type { ReactNode } from "react";
import { ArrowLeft } from "@/components/icons/ArrowLeft";
import { ArrowRight } from "@/components/icons/ArrowRight";
import { arrowButtonClass } from "@/components/ui/arrowButton";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
  ariaLabel: string;
  previousLabel: string;
  nextLabel: string;
}

/** Figma shows three page numbers, which is also what fits a 320px phone. */
const PAGE_WINDOW = 3;

function pageHref(basePath: string, page: number) {
  return page <= 1 ? { pathname: basePath } : { pathname: basePath, query: { page: String(page) } };
}

/** Page numbers between two 48px round arrows; the current page is a navy disc. */
export default function Pagination({ currentPage, totalPages, basePath, ariaLabel, previousLabel, nextLabel }: PaginationProps) {
  if (totalPages <= 1) return null;

  const first = Math.max(1, Math.min(currentPage - 1, totalPages - PAGE_WINDOW + 1));
  const pages = Array.from({ length: Math.min(PAGE_WINDOW, totalPages) }, (_, index) => first + index);

  const arrow = (page: number, label: string, icon: ReactNode) =>
    page >= 1 && page <= totalPages ? (
      <Link href={pageHref(basePath, page)} aria-label={label} className={arrowButtonClass(true, "border-neutral-9")}>
        {icon}
      </Link>
    ) : (
      <span aria-hidden="true" className={arrowButtonClass(false)}>
        {icon}
      </span>
    );

  return (
    <nav aria-label={ariaLabel} className="flex items-center justify-center gap-8">
      {arrow(currentPage - 1, previousLabel, <ArrowLeft size={20} />)}
      {pages.map((page) => {
        const active = page === currentPage;
        return (
          <Link
            key={page}
            href={pageHref(basePath, page)}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex size-48 items-center justify-center rounded-full text-[16px] font-semibold leading-[24px] tracking-[-0.5px] transition-colors duration-[var(--dur-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary motion-reduce:transition-none",
              active ? "bg-accent text-white" : "text-neutral-1 hover:bg-neutral-10"
            )}
          >
            {page}
          </Link>
        );
      })}
      {arrow(currentPage + 1, nextLabel, <ArrowRight size={20} />)}
    </nav>
  );
}

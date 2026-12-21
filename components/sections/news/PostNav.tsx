import { ArrowLeft } from "@/components/icons/ArrowLeft";
import { ArrowRight } from "@/components/icons/ArrowRight";
import { Link } from "@/i18n/navigation";
import type { NewsPost } from "@/lib/data/news";

interface PostNavProps {
  prev: NewsPost | null;
  next: NewsPost | null;
  previousLabel: string;
  nextLabel: string;
}

const LINK =
  "group flex items-center gap-12 rounded-full text-[16px] font-semibold leading-[24px] tracking-[-0.5px] text-neutral-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary";
const DISC =
  "flex size-48 shrink-0 items-center justify-center rounded-full border border-neutral-9 transition-colors duration-[var(--dur-fast)] group-hover:border-secondary group-hover:bg-secondary motion-reduce:transition-none";

/** Previous (newer) and next (older) post at the foot of an article. */
export default function PostNav({ prev, next, previousLabel, nextLabel }: PostNavProps) {
  if (!prev && !next) return null;
  return (
    <div className="flex w-full items-center justify-between gap-16 border-t border-neutral-9 pt-32">
      {prev ? (
        <Link href={`/news/${prev.slug}`} className={LINK}>
          <span className={DISC}>
            <ArrowLeft size={20} />
          </span>
          {previousLabel}
          <span className="sr-only">: {prev.title}</span>
        </Link>
      ) : null}
      {next ? (
        <Link href={`/news/${next.slug}`} className={`${LINK} ml-auto text-right`}>
          {nextLabel}
          <span className="sr-only">: {next.title}</span>
          <span className={DISC}>
            <ArrowRight size={20} />
          </span>
        </Link>
      ) : null}
    </div>
  );
}

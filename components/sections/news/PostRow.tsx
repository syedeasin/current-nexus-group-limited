import Image from "@/components/ui/Picture";
import { Link } from "@/i18n/navigation";
import Heading from "@/components/ui/Heading";
import { postDetail } from "@/components/sections/news/PostMeta";
import { CARD_IMAGE_ZOOM, CARD_TITLE_TINT } from "@/lib/motion/interactions";
import { postDateLabel } from "@/lib/formatDate";
import type { NewsPost } from "@/lib/data/news";
import { cn } from "@/lib/utils";

interface PostRowProps {
  post: NewsPost;
  /** From 1024 up, stand the row on end as a normal post card (Related articles). */
  cardFromLg?: boolean;
}

/** Figma "Card / Post row": a small photo with the date and title beside it. */
export default async function PostRow({ post, cardFromLg = false }: PostRowProps) {
  const detail = await postDetail(post);
  return (
    <Link
      href={`/news/${post.slug}`}
      aria-label={post.title}
      className={cn(
        "group flex w-full items-start gap-16 rounded-12 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary md:gap-24",
        cardFromLg && "lg:flex-col"
      )}
    >
      <div
        className={cn(
          "relative aspect-video w-120 shrink-0 overflow-hidden rounded-12 bg-neutral-2 md:w-200",
          cardFromLg ? "lg:aspect-[424/239] lg:w-full" : "lg:w-240 xl:w-200 min-[100rem]:w-240"
        )}
      >
        {post.coverImage ? (
          <Image
            src={post.coverImage}
            alt={post.coverImageAlt}
            aria-hidden={post.coverImageAlt ? undefined : true}
            fill
            sizes={cardFromLg ? "(min-width: 1024px) 33vw, 200px" : "240px"}
            className={cn("object-cover", CARD_IMAGE_ZOOM)}
          />
        ) : null}
      </div>
      <div className={cn("flex min-w-0 flex-1 flex-col gap-8", cardFromLg && "lg:w-full lg:gap-12")}>
        <p
          className={cn(
            "flex flex-wrap items-center gap-x-8 text-[14px] font-medium leading-[20px] tracking-[-0.5px] text-neutral-4 md:gap-x-12",
            cardFromLg && "lg:text-[16px] lg:leading-[24px]"
          )}
        >
          <span>{postDateLabel(post)}</span>
          {detail ? (
            <>
              <span aria-hidden="true" className="hidden h-14 w-px bg-neutral-9 md:block" />
              <span>{detail}</span>
            </>
          ) : null}
        </p>
        <Heading
          level={3}
          size="h6"
          className={cn(
            "line-clamp-3 text-[16px] leading-[22px] text-neutral-1 md:text-[18px] md:leading-[26px]",
            cardFromLg && "lg:line-clamp-2 lg:min-h-52 lg:pr-24",
            CARD_TITLE_TINT
          )}
        >
          {post.title}
        </Heading>
      </div>
    </Link>
  );
}

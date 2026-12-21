import { getTranslations } from "next-intl/server";
import type { NewsPost } from "@/lib/data/news";

/** Second line of a post card: an event's venue, otherwise its reading time. */
export async function postDetail(post: NewsPost): Promise<string | undefined> {
  if (post.section === "EVENTS") return post.eventLocation || undefined;
  if (post.readingMinutes <= 0) return undefined;
  const t = await getTranslations("news");
  return t("minRead", { count: post.readingMinutes });
}



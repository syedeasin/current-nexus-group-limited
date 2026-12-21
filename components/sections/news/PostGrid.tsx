import BlogCard from "@/components/ui/BlogCard";
import Reveal from "@/components/ui/Reveal";
import { postDetail } from "@/components/sections/news/PostMeta";
import type { NewsPost } from "@/lib/data/news";
import { postDateLabel } from "@/lib/formatDate";
import { cascade, stagger } from "@/lib/motion/timing";
import { cn } from "@/lib/utils";

/** Post cards: one column on phones, two from 768 and `columns` from 1280. */
export default async function PostGrid({ posts, columns = 3 }: { posts: NewsPost[]; columns?: 2 | 3 }) {
  const details = await Promise.all(posts.map(postDetail));
  return (
    <ul className={cn("grid w-full grid-cols-1 gap-x-16 gap-y-40 md:grid-cols-2 md:gap-y-48 lg:gap-x-20 xl:gap-x-24", columns === 3 && "xl:grid-cols-3")}>
      {posts.map((post, index) => (
        <Reveal key={post.slug} as="li" delay={stagger(index, cascade(1))}>
          <BlogCard
            href={`/news/${post.slug}`}
            image={post.coverImage}
            imageAlt={post.coverImageAlt}
            title={post.title}
            date={post.publishedAt}
            dateLabel={postDateLabel(post)}
            readTime={details[index]}
            imageSizes={columns === 3 ? "(min-width: 1280px) 424px, (min-width: 768px) 45vw, 92vw" : "(min-width: 1280px) 648px, (min-width: 768px) 45vw, 92vw"}
          />
        </Reveal>
      ))}
    </ul>
  );
}

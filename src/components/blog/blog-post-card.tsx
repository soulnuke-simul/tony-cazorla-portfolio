import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ProjectVisual } from "@/components/projects/project-visual";
import type { BlogPostMetadata } from "@/types/content";

export function BlogPostCard({
  post,
  index,
}: {
  post: BlogPostMetadata;
  index: number;
}) {
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(post.publishedAt));

  return (
    <article className="group grid gap-5 rounded-xl border border-white/[0.08] bg-white/[0.018] p-5 transition-all hover:-translate-y-0.5 hover:border-violet-400/25 hover:bg-white/[0.028] sm:grid-cols-[110px_1fr_130px] sm:items-center">
      <div className="text-xs leading-5 text-slate-500">
        <time dateTime={post.publishedAt}>{formattedDate}</time>
        <span className="block">{post.readingTime}</span>
      </div>
      <div>
        <span className="text-[0.67rem] tracking-[0.14em] text-violet-300 uppercase">
          {post.category}
        </span>
        <h2 className="mt-2 text-lg font-medium tracking-[-0.02em] text-white">
          <Link
            href={`/blog/${post.slug}`}
            className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
          >
            {post.title}
          </Link>
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          {post.description}
        </p>
      </div>
      <div className="relative hidden sm:block">
        <ProjectVisual index={index + 1} />
        <ArrowUpRight className="absolute right-0 bottom-0 h-4 w-4 text-slate-500 transition-colors group-hover:text-white" />
      </div>
    </article>
  );
}

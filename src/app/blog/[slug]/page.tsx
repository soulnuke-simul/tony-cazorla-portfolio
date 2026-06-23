import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPost } from "@/content/blog";
import { profile } from "@/data/profile";

type BlogPostPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.publishedAt,
      authors: [profile.name],
      url: `/blog/${post.slug}`,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  const index = blogPosts.findIndex((item) => item.slug === post.slug);
  const previous = blogPosts[index + 1];
  const next = blogPosts[index - 1];

  return (
    <article className="page-shell page-section">
      <Link href="/blog" className="text-link">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to blog
      </Link>
      <header className="mt-10 max-w-4xl border-b border-white/[0.08] pb-10">
        <div className="flex flex-wrap gap-3 text-xs text-slate-500">
          <span className="text-violet-300">{post.category}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={post.publishedAt}>{post.publishedAt}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readingTime}</span>
        </div>
        <h1 className="mt-5 text-4xl font-medium tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
          {post.title}
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-slate-400">
          {post.description}
        </p>
      </header>
      <div className="article-prose mt-10">
        <post.Content />
      </div>
      <nav
        className="mt-16 grid gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-2"
        aria-label="Article pagination"
      >
        {previous ? (
          <Link href={`/blog/${previous.slug}`} className="article-nav-link">
            <ArrowLeft className="h-4 w-4" />
            <span>
              <small>Previous article</small>
              {previous.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/blog/${next.slug}`}
            className="article-nav-link justify-end text-right"
          >
            <span>
              <small>Next article</small>
              {next.title}
            </span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </nav>
    </article>
  );
}

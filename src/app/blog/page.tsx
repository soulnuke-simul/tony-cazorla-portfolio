import { BlogPostCard } from "@/components/blog/blog-post-card";
import { GradientText } from "@/components/ui/gradient-text";
import { PageHeader } from "@/components/ui/page-header";
import { blogPosts } from "@/content/blog";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Blog",
  "Practical writing about data engineering, data quality, modeling, and useful analytics.",
  "/blog",
);

export default function BlogPage() {
  return (
    <div className="page-shell page-section">
      <PageHeader
        eyebrow="Blog"
        title={
          <>
            Thoughts on <GradientText>data.</GradientText>
          </>
        }
        description="Practical notes on building dependable data systems and translating technical work into better decisions."
      />
      <div className="mt-12 grid gap-4">
        {blogPosts.map((post, index) => (
          <BlogPostCard key={post.slug} post={post} index={index} />
        ))}
      </div>
    </div>
  );
}

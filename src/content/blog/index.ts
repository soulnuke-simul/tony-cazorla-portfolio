import { z } from "zod";
import ExecutiveDashboards, {
  metadata as executiveDashboardsMetadata,
} from "./building-executive-analytics-dashboards.mdx";
import ScalablePipelines, {
  metadata as scalablePipelinesMetadata,
} from "./building-scalable-data-pipelines.mdx";
import DataVault, {
  metadata as dataVaultMetadata,
} from "./data-vault-2-in-practice.mdx";
import DataQuality, {
  metadata as dataQualityMetadata,
} from "./designing-reliable-data-quality-checks.mdx";
import type { BlogPost } from "@/types/content";

const metadataSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  publishedAt: z.iso.date(),
  readingTime: z.string().min(1),
  category: z.string().min(1),
});

function createPost(metadata: unknown, Content: BlogPost["Content"]): BlogPost {
  return { ...metadataSchema.parse(metadata), Content };
}

export const blogPosts: BlogPost[] = [
  createPost(scalablePipelinesMetadata, ScalablePipelines),
  createPost(dataQualityMetadata, DataQuality),
  createPost(dataVaultMetadata, DataVault),
  createPost(executiveDashboardsMetadata, ExecutiveDashboards),
].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

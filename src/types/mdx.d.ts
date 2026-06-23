declare module "*.mdx" {
  import type { ComponentType } from "react";
  import type { BlogPostMetadata } from "@/types/content";

  export const metadata: BlogPostMetadata;
  const MDXContent: ComponentType;
  export default MDXContent;
}

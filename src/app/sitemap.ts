import type { MetadataRoute } from "next";
import { blogPosts } from "@/content/blog";
import { projects } from "@/data/projects";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const routes = ["", "/about", "/projects", "/skills", "/blog", "/contact"];
  const staticRoutes = routes.map((route) => ({
    url: new URL(route || "/", baseUrl).toString(),
    lastModified: new Date(),
    changeFrequency: route === "" ? ("monthly" as const) : ("yearly" as const),
    priority: route === "" ? 1 : 0.8,
  }));
  const projectRoutes = projects.map((project) => ({
    url: new URL(`/projects/${project.slug}`, baseUrl).toString(),
    lastModified: new Date(),
    changeFrequency: "yearly" as const,
    priority: 0.7,
  }));
  const articleRoutes = blogPosts.map((post) => ({
    url: new URL(`/blog/${post.slug}`, baseUrl).toString(),
    lastModified: new Date(post.publishedAt),
    changeFrequency: "yearly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes, ...articleRoutes];
}

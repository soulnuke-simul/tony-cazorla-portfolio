import type { ComponentType } from "react";

export type NavigationItem = {
  href: "/" | "/about" | "/projects" | "/skills" | "/blog" | "/contact";
  label: string;
};

export type SocialLink = {
  href: string;
  label: string;
  kind: "github" | "linkedin" | "email";
};

export type ProjectCategory = "Data Engineering" | "Analytics" | "Cloud";

export type Project = {
  slug: string;
  title: string;
  problem: string;
  solution: string;
  result: string;
  category: ProjectCategory;
  technologies: string[];
  featured: boolean;
  year: string;
  links: {
    github?: string;
    live?: string;
  };
};

export type SkillIcon =
  | "activity"
  | "bar-chart"
  | "blocks"
  | "braces"
  | "cloud"
  | "code"
  | "database"
  | "factory"
  | "git-branch"
  | "layers"
  | "network"
  | "server"
  | "workflow";

export type Skill = {
  name: string;
  detail?: string;
  icon: SkillIcon;
};

export type SkillGroupData = {
  title: string;
  description: string;
  skills: Skill[];
};

export type Experience = {
  period: string;
  role: string;
  organization: string;
  summary: string;
  placeholder: boolean;
};

export type BlogPostMetadata = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  readingTime: string;
  category: string;
};

export type BlogPost = BlogPostMetadata & {
  Content: ComponentType;
};

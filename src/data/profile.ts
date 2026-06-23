import type { NavigationItem, SocialLink } from "@/types/content";

export const navigation: NavigationItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const profile = {
  name: "Antonio Gonzalez",
  initials: "TA",
  role: "Data Engineer & Analytics",
  headline: "I turn data into decisions.",
  introduction:
    "I design reliable data platforms, shape complex information into trusted products, and build analytics that help teams make better decisions.",
  about:
    "I am a data engineer focused on dependable pipelines, thoughtful data models, and analytics people can trust. I enjoy making complex systems easier to operate and complex ideas easier to understand.",
  email: "hello@your-domain.com",
  location: "United States · Remote",
  availability:
    "Available for select data engineering and analytics opportunities",
  resumePath: "/resume-placeholder.txt",
  contentNotice:
    "Sample portfolio content — replace placeholder details and outcomes with verified experience before publishing.",
} as const;

export const socialLinks: SocialLink[] = [
  { href: "https://github.com/replace-me", label: "GitHub", kind: "github" },
  {
    href: "https://www.linkedin.com/in/replace-me",
    label: "LinkedIn",
    kind: "linkedin",
  },
  { href: `mailto:${profile.email}`, label: "Email", kind: "email" },
];

export const metrics = [
  { value: "5+*", label: "Years of experience" },
  { value: "20+*", label: "Projects completed" },
  { value: "15+*", label: "Technologies used" },
] as const;

export const specializations = [
  {
    title: "Data Engineering",
    description:
      "Reliable batch and streaming pipelines, observability, data quality, and maintainable platform foundations.",
    icon: "workflow",
  },
  {
    title: "Analytics & Business Intelligence",
    description:
      "Well-modeled metrics and decision-ready dashboards that make complex operational signals understandable.",
    icon: "bar-chart",
  },
  {
    title: "Cloud & Data Platforms",
    description:
      "Pragmatic cloud architectures built for secure delivery, repeatable deployment, and sustainable operations.",
    icon: "cloud",
  },
] as const;

export const technologyStack = [
  "Python",
  "SQL",
  "PySpark",
  "Databricks",
  "Azure Data Factory",
  "Power BI",
  "Delta Lake",
  "Git",
] as const;

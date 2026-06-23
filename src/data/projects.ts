import type { Project } from "@/types/content";

export const projects: Project[] = [
  {
    slug: "real-time-sales-analytics-pipeline",
    title: "Real-Time Sales Analytics Pipeline",
    problem:
      "Operational teams were making decisions from delayed, fragmented sales data.",
    solution:
      "Designed an event-driven ingestion and transformation path with governed business metrics and reliability checks.",
    result:
      "Sample outcome: reduced insight latency from daily reporting to near real time.",
    category: "Data Engineering",
    technologies: ["Python", "PySpark", "Databricks", "Delta Lake"],
    featured: true,
    year: "Sample · 2025",
    links: {},
  },
  {
    slug: "data-warehouse-modernization",
    title: "Data Warehouse Modernization",
    problem:
      "A legacy warehouse was difficult to change, costly to operate, and slow to refresh.",
    solution:
      "Introduced layered lakehouse modeling, incremental loads, automated deployment, and workload observability.",
    result:
      "Sample outcome: shortened refresh windows and simplified release cycles.",
    category: "Cloud",
    technologies: ["Azure", "Synapse", "ADF", "SQL"],
    featured: true,
    year: "Sample · 2025",
    links: {},
  },
  {
    slug: "customer-behavior-analytics",
    title: "Customer Behavior Analytics",
    problem:
      "Customer signals were split across channels with inconsistent identity and definitions.",
    solution:
      "Created a trusted customer model and reusable behavioral features for segmentation and retention analysis.",
    result:
      "Sample outcome: enabled consistent cohort and journey reporting across teams.",
    category: "Analytics",
    technologies: ["Python", "SQL", "Power BI", "Azure"],
    featured: true,
    year: "Sample · 2024",
    links: {},
  },
  {
    slug: "data-quality-monitoring-system",
    title: "Data Quality Monitoring System",
    problem:
      "Data issues were discovered by report consumers after downstream delivery.",
    solution:
      "Built contract checks, anomaly detection, freshness monitoring, and actionable ownership-based alerts.",
    result:
      "Sample outcome: moved issue detection earlier in the pipeline lifecycle.",
    category: "Data Engineering",
    technologies: ["Python", "Great Expectations", "SQL", "Azure DevOps"],
    featured: false,
    year: "Sample · 2024",
    links: {},
  },
  {
    slug: "data-vault-elt-pipeline",
    title: "ELT Pipeline with Data Vault 2.0",
    problem:
      "Rapid source changes made historical integration brittle and difficult to audit.",
    solution:
      "Modeled auditable hubs, links, and satellites with metadata-driven loading and business vault outputs.",
    result:
      "Sample outcome: improved traceability and made source onboarding repeatable.",
    category: "Cloud",
    technologies: ["Data Vault 2.0", "Databricks", "PySpark", "Delta Lake"],
    featured: false,
    year: "Sample · 2024",
    links: {},
  },
  {
    slug: "executive-exceptions-dashboard",
    title: "Executive Exceptions Dashboard",
    problem:
      "Leadership reporting emphasized totals but obscured operational exceptions requiring action.",
    solution:
      "Designed a concise exception model with drill-through context, ownership, and refresh-health indicators.",
    result:
      "Sample outcome: focused review meetings on decisions rather than reconciliation.",
    category: "Analytics",
    technologies: ["Power BI", "DAX", "SQL", "Logic Apps"],
    featured: false,
    year: "Sample · 2023",
    links: {},
  },
];

export const projectCategories = [
  "All",
  "Data Engineering",
  "Analytics",
  "Cloud",
] as const;

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

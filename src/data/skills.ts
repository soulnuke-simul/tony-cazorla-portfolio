import type { SkillGroupData } from "@/types/content";

export const skillGroups: SkillGroupData[] = [
  {
    title: "Data Engineering",
    description:
      "Pipelines, transformation, orchestration, and reliable data products.",
    skills: [
      { name: "Databricks", icon: "blocks" },
      { name: "SQL", detail: "PL/SQL · T-SQL", icon: "database" },
      { name: "Python", icon: "code" },
      { name: "PySpark", icon: "activity" },
      { name: "Delta Lake", icon: "layers" },
      { name: "Data Vault 2.0", icon: "network" },
    ],
  },
  {
    title: "Cloud & DevOps",
    description:
      "Cloud services, delivery automation, and platform operations.",
    skills: [
      { name: "Azure Data Factory", icon: "factory" },
      { name: "Azure Synapse", icon: "cloud" },
      { name: "Logic Apps", icon: "workflow" },
      { name: "Azure DevOps", icon: "git-branch" },
      { name: "Git", icon: "git-branch" },
      { name: "CI/CD", icon: "workflow" },
    ],
  },
  {
    title: "Analytics & Visualization",
    description:
      "Semantic models and focused reporting for operational decisions.",
    skills: [
      { name: "Power BI", icon: "bar-chart" },
      { name: "DAX", icon: "braces" },
      { name: "Pandas", icon: "activity" },
      { name: "Executive Reporting", icon: "bar-chart" },
      { name: "Data Storytelling", icon: "layers" },
    ],
  },
  {
    title: "Databases & Warehousing",
    description:
      "Relational systems, dimensional models, and analytical storage.",
    skills: [
      { name: "Oracle", icon: "database" },
      { name: "SQL Server", icon: "server" },
      { name: "PostgreSQL", icon: "database" },
      { name: "Azure SQL", icon: "cloud" },
      { name: "Dimensional Modeling", icon: "blocks" },
    ],
  },
  {
    title: "Languages & Development Tools",
    description:
      "The practical tools used to design, test, and ship maintainable work.",
    skills: [
      { name: "TypeScript", icon: "braces" },
      { name: "JavaScript", icon: "code" },
      { name: "VS Code", icon: "code" },
      { name: "Linux", icon: "server" },
      { name: "REST APIs", icon: "network" },
    ],
  },
];

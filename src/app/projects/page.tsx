import { ProjectFilter } from "@/components/projects/project-filter";
import { ContentNotice } from "@/components/ui/content-notice";
import { GradientText } from "@/components/ui/gradient-text";
import { PageHeader } from "@/components/ui/page-header";
import { projects } from "@/data/projects";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Projects",
  "Selected data engineering, analytics, and cloud platform projects.",
  "/projects",
);

export default function ProjectsPage() {
  return (
    <div className="page-shell page-section">
      <PageHeader
        eyebrow="Projects"
        title={
          <>
            Things I&apos;ve <GradientText>built.</GradientText>
          </>
        }
        description="A selection of practical data systems designed around reliability, traceability, and useful business outcomes."
      />
      <ContentNotice />
      <ProjectFilter projects={projects} />
    </div>
  );
}

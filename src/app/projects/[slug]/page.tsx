import { ArrowLeft, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectVisual } from "@/components/projects/project-visual";
import { SectionLabel } from "@/components/ui/section-label";
import { getProject, projects } from "@/data/projects";
import { createPageMetadata } from "@/lib/metadata";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return createPageMetadata(
    project.title,
    project.solution,
    `/projects/${project.slug}`,
  );
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const index = projects.findIndex((item) => item.slug === project.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.solution,
    keywords: project.technologies.join(", "),
  };

  return (
    <article className="page-shell page-section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replaceAll("<", "\\u003c"),
        }}
      />
      <Link href="/projects" className="text-link">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to projects
      </Link>
      <header className="mt-10 grid gap-10 xl:grid-cols-[1fr_380px] xl:items-end">
        <div>
          <SectionLabel>{project.category}</SectionLabel>
          <h1 className="mt-6 max-w-4xl text-4xl font-medium tracking-[-0.045em] text-white sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-400">
            {project.solution}
          </p>
        </div>
        <ProjectVisual index={index} />
      </header>
      <div className="mt-14 grid gap-8 border-t border-white/[0.08] pt-10 lg:grid-cols-[1fr_290px]">
        <div className="space-y-10">
          <CaseStudySection title="Context & problem">
            {project.problem}
          </CaseStudySection>
          <CaseStudySection title="Approach">
            {project.solution}
          </CaseStudySection>
          <CaseStudySection title="Sample outcome">
            {project.result}
          </CaseStudySection>
          <CaseStudySection title="What this demonstrates">
            A structured approach to data contracts, operational reliability,
            maintainable modeling, and clear delivery to downstream consumers.
          </CaseStudySection>
        </div>
        <aside className="h-fit rounded-xl border border-white/[0.08] bg-white/[0.018] p-6">
          <h2 className="text-xs tracking-[0.14em] text-slate-400 uppercase">
            Technology stack
          </h2>
          <ul className="mt-5 space-y-3">
            {project.technologies.map((technology) => (
              <li
                key={technology}
                className="flex items-center gap-3 text-sm text-slate-300"
              >
                <CheckCircle2
                  className="h-4 w-4 text-violet-400"
                  aria-hidden="true"
                />
                {technology}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </article>
  );
}

function CaseStudySection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="text-xl font-medium text-white">{title}</h2>
      <p className="mt-3 max-w-3xl text-[0.95rem] leading-7 text-slate-400">
        {children}
      </p>
    </section>
  );
}

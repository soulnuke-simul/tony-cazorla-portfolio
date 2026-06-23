import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import Link from "next/link";
import { ProjectVisual } from "@/components/projects/project-visual";
import type { Project } from "@/types/content";

type ProjectCardProps = {
  project: Project;
  index?: number;
  compact?: boolean;
};

export function ProjectCard({
  project,
  index = 0,
  compact = false,
}: ProjectCardProps) {
  return (
    <article
      className={`group project-card ${compact ? "project-card-compact" : ""}`}
    >
      {!compact && <ProjectVisual index={index} />}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-3 text-[0.67rem] tracking-[0.12em] text-slate-500 uppercase">
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.year}</span>
        </div>
        <h2 className="mt-3 text-lg font-medium tracking-[-0.025em] text-white">
          <Link
            href={`/projects/${project.slug}`}
            className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
          >
            {project.title}
          </Link>
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-400">
          {project.solution}
        </p>
        {!compact && (
          <p className="mt-2 text-xs leading-5 text-slate-500">
            {project.result}
          </p>
        )}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.slice(0, compact ? 3 : 5).map((technology) => (
            <span key={technology} className="technology-tag">
              {technology}
            </span>
          ))}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-1 self-end">
        {project.links.github && (
          <a
            href={project.links.github}
            aria-label={`${project.title} on GitHub`}
            className="icon-link"
          >
            <Code2 className="h-4 w-4" />
          </a>
        )}
        {project.links.live && (
          <a
            href={project.links.live}
            aria-label={`${project.title} live demo`}
            className="icon-link"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        )}
        <Link
          href={`/projects/${project.slug}`}
          aria-label={`Read ${project.title} case study`}
          className="icon-link text-slate-300 group-hover:text-white"
        >
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

import { ArrowDownToLine, ArrowRight } from "lucide-react";
import Link from "next/link";
import { ParticleHero } from "@/components/home/particle-hero";
import { ProjectCard } from "@/components/projects/project-card";
import { GradientText } from "@/components/ui/gradient-text";
import { SectionLabel } from "@/components/ui/section-label";
import { profile, technologyStack } from "@/data/profile";
import { projects } from "@/data/projects";

export default function HomePage() {
  const featuredProjects = projects
    .filter((project) => project.featured)
    .slice(0, 3);

  return (
    <div className="page-shell home-page">
      <section className="home-hero">
        <div className="relative z-10 max-w-[650px] py-14 sm:py-20 lg:py-24">
          <p className="eyebrow-gradient">{profile.role}</p>
          <h1 className="mt-7 text-[2.9rem] leading-[1.04] font-medium tracking-[-0.055em] text-white sm:text-6xl lg:text-[4.65rem]">
            I turn data
            <br />
            into <GradientText>decisions.</GradientText>
          </h1>
          <p className="mt-7 max-w-[590px] text-base leading-7 text-slate-400 sm:text-[1.05rem]">
            {profile.introduction}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href="/projects" className="primary-button">
              View projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={profile.resumePath} download className="secondary-button">
              Download resume
              <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="home-particle-slot">
          <ParticleHero />
        </div>
      </section>

      <section
        className="border-t border-white/[0.07] py-12 sm:py-14"
        aria-labelledby="featured-projects"
      >
        <div className="flex items-center justify-between gap-5">
          <div id="featured-projects">
            <SectionLabel>Featured projects</SectionLabel>
          </div>
          <Link href="/projects" className="text-link hidden sm:inline-flex">
            View all projects <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="mt-7 grid gap-4 xl:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              compact
            />
          ))}
        </div>
      </section>

      <section className="pb-14" aria-labelledby="technology-stack">
        <div id="technology-stack">
          <SectionLabel>Technology stack</SectionLabel>
        </div>
        <ul className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/[0.06] pt-6 sm:grid-cols-4 xl:grid-cols-8">
          {technologyStack.map((technology) => (
            <li
              key={technology}
              className="font-mono text-xs text-slate-500 transition-colors hover:text-slate-200"
            >
              {technology}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

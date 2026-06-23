"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { ProjectCard } from "@/components/projects/project-card";
import { projectCategories } from "@/data/projects";
import type { Project, ProjectCategory } from "@/types/content";

type Filter = (typeof projectCategories)[number];

export function ProjectFilter({ projects }: { projects: Project[] }) {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const reduceMotion = useReducedMotion();
  const visibleProjects = projects.filter(
    (project) =>
      activeFilter === "All" ||
      project.category === (activeFilter as ProjectCategory),
  );

  return (
    <div className="mt-10">
      <div className="flex flex-wrap gap-2" aria-label="Filter projects">
        {projectCategories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveFilter(category)}
            aria-pressed={activeFilter === category}
            className={`filter-button ${activeFilter === category ? "filter-button-active" : ""}`}
          >
            {category}
          </button>
        ))}
      </div>
      <motion.div layout={!reduceMotion} className="mt-8 grid gap-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleProjects.map((project, index) => (
            <motion.div
              layout={!reduceMotion}
              key={project.slug}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <ProjectCard project={project} index={index} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

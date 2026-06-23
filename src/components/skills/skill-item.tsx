import {
  Activity,
  BarChart3,
  Blocks,
  Braces,
  Cloud,
  Code2,
  Database,
  Factory,
  GitBranch,
  Layers3,
  Network,
  Server,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { Skill } from "@/types/content";

const icons: Record<Skill["icon"], LucideIcon> = {
  activity: Activity,
  "bar-chart": BarChart3,
  blocks: Blocks,
  braces: Braces,
  cloud: Cloud,
  code: Code2,
  database: Database,
  factory: Factory,
  "git-branch": GitBranch,
  layers: Layers3,
  network: Network,
  server: Server,
  workflow: Workflow,
};

export function SkillItem({ skill }: { skill: Skill }) {
  const Icon = icons[skill.icon];

  return (
    <li className="group flex min-h-20 items-center gap-4 rounded-lg border border-transparent px-3 py-3 transition-colors hover:border-white/[0.08] hover:bg-white/[0.025]">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/[0.07] bg-white/[0.025] text-violet-300 transition-colors group-hover:border-violet-400/20 group-hover:text-cyan-300">
        <Icon className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />
      </span>
      <span>
        <span className="block text-sm text-slate-200">{skill.name}</span>
        {skill.detail && (
          <span className="mt-1 block text-[0.68rem] text-slate-600">
            {skill.detail}
          </span>
        )}
      </span>
    </li>
  );
}

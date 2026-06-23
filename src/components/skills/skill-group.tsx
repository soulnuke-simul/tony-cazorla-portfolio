import { SkillItem } from "@/components/skills/skill-item";
import type { SkillGroupData } from "@/types/content";

export function SkillGroup({ group }: { group: SkillGroupData }) {
  return (
    <section className="border-t border-white/[0.07] pt-7">
      <div className="grid gap-5 md:grid-cols-[220px_1fr] md:gap-10">
        <div>
          <h2 className="text-sm font-medium tracking-[0.08em] text-white uppercase">
            {group.title}
          </h2>
          <p className="mt-3 text-xs leading-5 text-slate-500">
            {group.description}
          </p>
        </div>
        <ul className="grid sm:grid-cols-2 xl:grid-cols-3">
          {group.skills.map((skill) => (
            <SkillItem key={skill.name} skill={skill} />
          ))}
        </ul>
      </div>
    </section>
  );
}

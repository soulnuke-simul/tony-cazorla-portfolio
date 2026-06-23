import { GradientText } from "@/components/ui/gradient-text";
import { PageHeader } from "@/components/ui/page-header";
import { SkillGroup } from "@/components/skills/skill-group";
import { skillGroups } from "@/data/skills";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Skills",
  "Data engineering, cloud, analytics, database, and development tools.",
  "/skills",
);

export default function SkillsPage() {
  return (
    <div className="page-shell page-section">
      <PageHeader
        eyebrow="Skills"
        title={
          <>
            The tools I <GradientText>work with.</GradientText>
          </>
        }
        description="Technologies are grouped by the capability they support. Project evidence matters more than arbitrary proficiency scores."
      />
      <div className="mt-14 space-y-12">
        {skillGroups.map((group) => (
          <SkillGroup key={group.title} group={group} />
        ))}
      </div>
    </div>
  );
}

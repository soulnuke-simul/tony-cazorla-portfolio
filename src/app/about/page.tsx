import { BarChart3, Cloud, Workflow } from "lucide-react";
import { ExperienceTimeline } from "@/components/about/experience-timeline";
import { ContentNotice } from "@/components/ui/content-notice";
import { GradientText } from "@/components/ui/gradient-text";
import { PageHeader } from "@/components/ui/page-header";
import { SectionLabel } from "@/components/ui/section-label";
import { metrics, profile, specializations } from "@/data/profile";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "About",
  "A data engineer focused on dependable platforms, trusted analytics, and clear technical communication.",
  "/about",
);

const specializationIcons = {
  workflow: Workflow,
  "bar-chart": BarChart3,
  cloud: Cloud,
};

export default function AboutPage() {
  return (
    <div className="page-shell page-section">
      <div className="grid items-start gap-12 xl:grid-cols-[1fr_330px]">
        <div>
          <PageHeader
            eyebrow="About me"
            title={
              <>
                Building with data.
                <br />
                Driven by <GradientText>curiosity.</GradientText>
              </>
            }
            description={profile.about}
          />
          <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-3">
            {metrics.map((metric) => (
              <div key={metric.label} className="bg-[#0a101b] p-5">
                <strong className="gradient-text text-2xl font-medium">
                  {metric.value}
                </strong>
                <span className="mt-1 block text-xs text-slate-500">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
          <ContentNotice />
        </div>
        <div
          className="portrait-placeholder"
          role="img"
          aria-label="Professional portrait placeholder"
        >
          <div className="portrait-grid" />
          <div className="portrait-monogram">{profile.initials}</div>
          <p>Replace with approved portrait</p>
        </div>
      </div>

      <section className="mt-20" aria-labelledby="specializations-title">
        <div id="specializations-title">
          <SectionLabel>What I do</SectionLabel>
        </div>
        <div className="mt-7 grid gap-4 lg:grid-cols-3">
          {specializations.map((item) => {
            const Icon = specializationIcons[item.icon];
            return (
              <article key={item.title} className="info-card">
                <Icon className="h-5 w-5 text-violet-300" aria-hidden="true" />
                <h2 className="mt-5 text-base font-medium text-white">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mt-20 pb-8" aria-labelledby="experience-title">
        <div id="experience-title" className="mb-8">
          <SectionLabel>Experience</SectionLabel>
        </div>
        <ExperienceTimeline />
      </section>
    </div>
  );
}

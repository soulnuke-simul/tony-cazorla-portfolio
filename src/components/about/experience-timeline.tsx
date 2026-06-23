import { experience } from "@/data/experience";

export function ExperienceTimeline() {
  return (
    <ol className="relative ml-2 border-l border-white/[0.09]">
      {experience.map((item) => (
        <li
          key={`${item.period}-${item.role}`}
          className="relative pb-5 pl-8 last:pb-0"
        >
          <span className="absolute top-6 -left-[5px] h-2.5 w-2.5 rounded-full border-2 border-[#0a101b] bg-violet-400 shadow-[0_0_14px_rgba(139,92,246,0.65)]" />
          <article className="rounded-xl border border-white/[0.08] bg-white/[0.018] p-5 transition-colors hover:border-white/[0.14]">
            <div className="grid gap-3 md:grid-cols-[150px_1fr]">
              <p className="text-xs tracking-[0.08em] text-slate-500 uppercase">
                {item.period}
              </p>
              <div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-base font-medium text-white">
                    {item.role}
                  </h3>
                  <span className="text-xs text-violet-300">
                    {item.organization}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {item.summary}
                </p>
              </div>
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}

import type { ReactNode } from "react";

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3 text-[0.7rem] font-medium tracking-[0.18em] text-slate-400 uppercase">
      <span
        className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_10px_rgba(139,92,246,0.7)]"
        aria-hidden="true"
      />
      <span>{children}</span>
    </div>
  );
}

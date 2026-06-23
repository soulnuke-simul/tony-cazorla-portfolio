import { Info } from "lucide-react";
import { profile } from "@/data/profile";

export function ContentNotice() {
  return (
    <aside className="mt-8 flex max-w-3xl gap-3 border-l border-violet-400/50 pl-4 text-xs leading-5 text-slate-500">
      <Info
        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-400"
        aria-hidden="true"
      />
      <p>{profile.contentNotice}</p>
    </aside>
  );
}

import { MoonStar } from "lucide-react";

export function ThemeToggle() {
  return (
    <div className="flex items-center justify-between text-[0.65rem] tracking-[0.16em] text-slate-500 uppercase">
      <span>Theme</span>
      <span
        className="flex items-center gap-2 text-slate-400"
        aria-label="Dark theme active"
      >
        <MoonStar className="h-3.5 w-3.5" aria-hidden="true" />
        Dark
      </span>
    </div>
  );
}

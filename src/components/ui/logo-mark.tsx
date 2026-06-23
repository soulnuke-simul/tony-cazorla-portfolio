import Link from "next/link";
import { profile } from "@/data/profile";

export function LogoMark() {
  return (
    <Link
      href="/"
      className="group inline-flex h-11 w-11 items-center justify-center rounded-md text-xl font-medium tracking-[-0.12em] text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
      aria-label={`${profile.name}, home`}
    >
      <span>{profile.initials}</span>
      <span
        className="ml-0.5 h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(139,92,246,0.8)] transition-transform group-hover:scale-125"
        aria-hidden="true"
      />
    </Link>
  );
}

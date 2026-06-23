"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/data/profile";

export function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary navigation">
      <ul className="space-y-1.5">
        {navigation.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={isActive ? "page" : undefined}
                className={`group flex min-h-11 items-center justify-between rounded-md px-1 py-2 text-[0.95rem] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 ${
                  isActive
                    ? "text-white"
                    : "text-slate-500 hover:text-slate-200"
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`mr-1 h-1.5 w-1.5 rounded-full transition-all ${
                    isActive
                      ? "bg-violet-400 shadow-[0_0_10px_rgba(139,92,246,0.8)]"
                      : "bg-transparent group-hover:bg-slate-700"
                  }`}
                  aria-hidden="true"
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

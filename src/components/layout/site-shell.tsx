import type { ReactNode } from "react";
import { MobileNavigation } from "@/components/navigation/mobile-navigation";
import { Sidebar } from "@/components/navigation/sidebar";
import { PageTransition } from "@/components/ui/page-transition";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <a
        href="#main-content"
        className="fixed top-3 left-3 z-50 -translate-y-20 rounded-md bg-violet-500 px-4 py-2 text-sm font-medium text-white transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <Sidebar />
      <MobileNavigation />
      <main
        id="main-content"
        className="min-h-screen pt-16 lg:pl-[204px] lg:pt-0"
      >
        <PageTransition>{children}</PageTransition>
      </main>
    </div>
  );
}

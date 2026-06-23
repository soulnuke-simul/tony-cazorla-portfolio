import { NavLinks } from "@/components/navigation/nav-links";
import { LogoMark } from "@/components/ui/logo-mark";
import { SocialLinks } from "@/components/ui/social-links";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[204px] flex-col border-r border-white/[0.07] bg-[#070b13]/85 px-9 py-8 backdrop-blur-xl lg:flex">
      <LogoMark />
      <div className="mt-16">
        <NavLinks />
      </div>
      <div className="mt-auto space-y-8">
        <ThemeToggle />
        <SocialLinks compact />
      </div>
    </aside>
  );
}

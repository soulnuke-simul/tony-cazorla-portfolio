"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NavLinks } from "@/components/navigation/nav-links";
import { LogoMark } from "@/components/ui/logo-mark";
import { SocialLinks } from "@/components/ui/social-links";

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-white/[0.07] bg-[#070b13]/88 px-5 backdrop-blur-xl lg:hidden">
        <LogoMark />
        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md text-slate-300 hover:bg-white/[0.05] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-30 bg-[#070b13]/98 px-8 pt-28 pb-10 transition-all duration-300 lg:hidden ${
          isOpen ? "visible opacity-100" : "invisible -translate-y-3 opacity-0"
        }`}
        aria-hidden={!isOpen}
      >
        <NavLinks onNavigate={() => setIsOpen(false)} />
        <div className="absolute right-8 bottom-9 left-8 flex items-center justify-between border-t border-white/[0.07] pt-6">
          <span className="text-xs tracking-[0.15em] text-slate-600 uppercase">
            Connect
          </span>
          <SocialLinks compact />
        </div>
      </div>
    </>
  );
}

import { BriefcaseBusiness, Code2, Mail } from "lucide-react";
import { socialLinks } from "@/data/profile";

const socialIcons = {
  github: Code2,
  linkedin: BriefcaseBusiness,
  email: Mail,
};

export function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2" aria-label="Social links">
      {socialLinks.map((link) => {
        const Icon = socialIcons[link.kind];
        return (
          <a
            key={link.label}
            href={link.href}
            target={link.kind === "email" ? undefined : "_blank"}
            rel={link.kind === "email" ? undefined : "noreferrer"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-white/[0.04] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
            aria-label={link.label}
          >
            <Icon
              className={compact ? "h-4 w-4" : "h-[1.1rem] w-[1.1rem]"}
              aria-hidden="true"
            />
          </a>
        );
      })}
    </div>
  );
}

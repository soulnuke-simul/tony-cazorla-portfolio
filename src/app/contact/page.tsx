import {
  BriefcaseBusiness,
  Code2,
  Mail,
  MapPin,
  type LucideIcon,
} from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { GradientText } from "@/components/ui/gradient-text";
import { PageHeader } from "@/components/ui/page-header";
import { profile, socialLinks } from "@/data/profile";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Contact",
  "Discuss a data engineering, analytics, or cloud platform opportunity.",
  "/contact",
);

export default function ContactPage() {
  const github = socialLinks.find((link) => link.kind === "github");
  const linkedin = socialLinks.find((link) => link.kind === "linkedin");

  return (
    <div className="page-shell page-section">
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Let&apos;s build something
            <br />
            <GradientText>useful together.</GradientText>
          </>
        }
        description="Open to thoughtful conversations about data platforms, analytics products, and the systems that connect them."
      />
      <div className="mt-12 grid gap-10 xl:grid-cols-[0.78fr_1.22fr] xl:gap-16">
        <div>
          <ul className="space-y-7">
            <ContactItem
              icon={Mail}
              label="Email"
              value={profile.email}
              href={`mailto:${profile.email}`}
            />
            <ContactItem
              icon={MapPin}
              label="Location"
              value={profile.location}
            />
            {linkedin && (
              <ContactItem
                icon={BriefcaseBusiness}
                label="LinkedIn"
                value="Replace profile URL"
                href={linkedin.href}
              />
            )}
            {github && (
              <ContactItem
                icon={Code2}
                label="GitHub"
                value="Replace profile URL"
                href={github.href}
              />
            )}
          </ul>
          <div className="mt-10 rounded-xl border border-white/[0.08] bg-white/[0.018] p-5">
            <div className="flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <p className="text-sm text-slate-200">Currently available</p>
            </div>
            <p className="mt-3 text-xs leading-5 text-slate-500">
              {profile.availability}
            </p>
          </div>
        </div>
        <div className="rounded-xl border border-white/[0.08] bg-[#0b111d]/80 p-5 sm:p-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}

function ContactItem({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <li className="flex gap-4">
      <Icon
        className="mt-0.5 h-4 w-4 shrink-0 text-violet-300"
        aria-hidden="true"
      />
      <div>
        <p className="text-xs tracking-[0.12em] text-slate-500 uppercase">
          {label}
        </p>
        {href ? (
          <a
            href={href}
            className="mt-1 block rounded-sm text-sm text-slate-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
          >
            {value}
          </a>
        ) : (
          <p className="mt-1 text-sm text-slate-300">{value}</p>
        )}
      </div>
    </li>
  );
}

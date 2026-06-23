import type { ReactNode } from "react";
import { SectionLabel } from "@/components/ui/section-label";

type PageHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
};

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header className="max-w-3xl">
      <SectionLabel>{eyebrow}</SectionLabel>
      <h1 className="mt-6 text-4xl font-medium tracking-[-0.045em] text-white sm:text-5xl lg:text-[3.6rem] lg:leading-[1.03]">
        {title}
      </h1>
      <p className="mt-5 max-w-2xl text-[0.98rem] leading-7 text-slate-400">
        {description}
      </p>
    </header>
  );
}

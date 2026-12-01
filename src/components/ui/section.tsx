import type { ReactNode } from "react";

type SectionProps = {
  title: string;
  id?: string;
  children: ReactNode;
};

/** Page section with the site's standard eyebrow heading and spacing. */
export function Section({ title, id, children }: SectionProps) {
  return (
    <section id={id} className="mb-20 last:mb-0 scroll-mt-10">
      <h2 className="text-sm font-medium text-muted uppercase tracking-widest mb-6">
        {title}
      </h2>
      {children}
    </section>
  );
}

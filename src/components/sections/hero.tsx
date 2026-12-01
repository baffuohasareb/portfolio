import { ArrowDown } from "lucide-react";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="mb-20">
      <h1 className="text-3xl font-semibold tracking-tight mb-3">{site.name}</h1>
      <p className="text-muted text-lg mb-6">{site.role}</p>
      <p className="text-foreground/80 leading-relaxed">
        I build web and mobile products from end to end, with deep expertise in
        the frontend. I mostly work with Next.js, React, React Native, and
        WordPress.
      </p>
      <a
        href="#contact"
        className="inline-flex items-center gap-1.5 mt-6 text-sm font-medium text-foreground underline underline-offset-4 decoration-muted hover:decoration-foreground transition-colors"
      >
        Get in touch
        <ArrowDown className="w-3.5 h-3.5" />
      </a>
    </section>
  );
}

import { site } from "@/content/site";
import { ExternalLink, inlineLinkClass } from "@/components/ui/external-link";
import { Section } from "@/components/ui/section";

export function About() {
  return (
    <Section title="About" id="about">
      <div className="space-y-4 text-foreground/80 leading-relaxed">
        <p>
          I&apos;m a software engineer based in {site.location}. I studied
          Computer Engineering at KNUST and graduated with First Class Honours,
          but that&apos;s not the point. I&apos;ve shipped production code at a
          couple of startups, built a mobile e-commerce app from scratch, and
          led frontend redesigns that moved real business metrics.
        </p>
        <p>
          Outside of engineering, I run{" "}
          <ExternalLink href="https://kraphto.vercel.app" className={inlineLinkClass}>
            Kraphto
          </ExternalLink>
          , a creative studio handling design, web, and merch customization, and{" "}
          <ExternalLink href="https://dripafrika.com" className={inlineLinkClass}>
            DripAfrika
          </ExternalLink>
          , an African clothing (streetwear) brand. I organize tech communities,
          have directed award-winning presentation videos, and run a design
          fellowship. But the code comes first.
        </p>
      </div>
    </Section>
  );
}

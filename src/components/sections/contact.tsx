import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import type { ComponentType } from "react";
import { site } from "@/content/site";
import type { SocialIcon } from "@/types/content";
import { LinkedinIcon } from "@/components/icons/linkedin";
import { CopyEmailButton } from "@/components/ui/copy-email-button";
import { ExternalLink } from "@/components/ui/external-link";
import { Section } from "@/components/ui/section";

const socialIcons: Record<SocialIcon, ComponentType<{ className?: string }>> = {
  linkedin: LinkedinIcon,
  whatsapp: MessageCircle,
};

export function Contact() {
  return (
    <Section title="Contact" id="contact">
      <div className="border border-border rounded-lg p-5">
        <p className="text-foreground/70 text-sm leading-relaxed mb-4">
          I&apos;m open to software engineering roles and freelance projects. The
          quickest way to reach me is email.
        </p>
        <div className="flex flex-wrap items-center gap-1 -ml-3 mb-4">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 text-foreground font-medium text-sm rounded-md px-3 py-2 hover:bg-foreground/5 transition-colors"
          >
            <Mail className="w-4 h-4" />
            Get in touch
          </a>
          <CopyEmailButton email={site.email} />
        </div>
        <div className="flex gap-6 border-t border-border pt-4">
          {site.socials.map(({ label, href, icon }) => {
            const Icon = socialIcons[icon];
            return (
              <ExternalLink
                key={label}
                href={href}
                className="text-muted hover:text-foreground transition-colors flex items-center gap-2 text-sm"
              >
                <Icon className="w-4 h-4" />
                {label}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </ExternalLink>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

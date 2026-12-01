import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";
import { ExternalLink } from "@/components/ui/external-link";
import { Section } from "@/components/ui/section";
import { Tag } from "@/components/ui/tag";

export function Projects() {
  return (
    <Section title="Projects" id="projects">
      <div className="space-y-8">
        {projects.map((project) => (
          <div
            key={project.name}
            className="border border-border rounded-lg p-5 hover:border-muted/50 transition-colors"
          >
            <div className="flex items-start justify-between mb-2">
              <h3 className="text-lg font-medium">{project.name}</h3>
              {project.link && (
                <ExternalLink
                  href={project.link.href}
                  className="text-muted hover:text-foreground transition-colors flex items-center gap-1 text-sm shrink-0"
                >
                  {project.link.label}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </ExternalLink>
              )}
            </div>
            <p className="text-foreground/70 text-sm leading-relaxed mb-3">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <Tag key={tech}>{tech}</Tag>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

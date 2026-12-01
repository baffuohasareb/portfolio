import { experience } from "@/content/experience";
import { RichText } from "@/components/ui/rich-text";
import { Section } from "@/components/ui/section";

export function Experience() {
  return (
    <Section title="Experience" id="experience">
      <div className="space-y-8">
        {experience.map((job) => (
          <div key={`${job.role}-${job.company}`}>
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4 mb-2">
              <h3 className="font-medium">
                {job.role}
                <span className="text-muted font-normal"> · {job.company}</span>
              </h3>
              <span className="text-muted text-sm shrink-0">{job.duration}</span>
            </div>
            <ul className="space-y-1.5 text-foreground/70 text-sm leading-relaxed">
              {job.points.map((point, i) => (
                <li
                  key={i}
                  className="pl-4 relative before:content-['–'] before:absolute before:left-0 before:text-muted"
                >
                  <RichText value={point} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

import { stack } from "@/content/stack";
import { Section } from "@/components/ui/section";

export function Stack() {
  return (
    <Section title="Stack" id="stack">
      <div className="space-y-4">
        {stack.map((group) => (
          <div key={group.category} className="flex gap-4">
            <span className="text-muted text-sm w-20 shrink-0">{group.category}</span>
            <span className="text-foreground/80 text-sm">{group.tools.join(", ")}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

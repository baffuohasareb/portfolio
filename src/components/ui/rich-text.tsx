import type { RichText as RichTextValue } from "@/types/content";
import { ExternalLink, inlineLinkClass } from "./external-link";

/** Renders content-layer rich text: plain strings with optional inline links. */
export function RichText({ value }: { value: RichTextValue }) {
  if (typeof value === "string") return value;

  return value.map((part, i) =>
    typeof part === "string" ? (
      part
    ) : (
      <ExternalLink key={i} href={part.href} className={inlineLinkClass}>
        {part.text}
      </ExternalLink>
    ),
  );
}

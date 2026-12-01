import type { ComponentProps } from "react";

/** Anchor that opens in a new tab with safe `rel` defaults. */
export function ExternalLink(props: Omit<ComponentProps<"a">, "target" | "rel">) {
  return <a target="_blank" rel="noopener noreferrer" {...props} />;
}

/** Underlined link style used inside running text. */
export const inlineLinkClass = "underline hover:text-muted transition-colors";

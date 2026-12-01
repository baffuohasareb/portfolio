import type { ReactNode } from "react";

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="text-xs text-muted border border-border rounded-full px-2.5 py-0.5">
      {children}
    </span>
  );
}

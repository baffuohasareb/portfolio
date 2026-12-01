import { cacheLife } from "next/cache";
import { site } from "@/content/site";

// Cached so it stays in the static shell; revalidates daily so the year
// rolls over without a redeploy.
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export function Footer() {
  return (
    <footer className="border-t border-border pt-6 mt-10">
      <p className="text-muted text-xs">
        &copy; <CurrentYear /> {site.name}
      </p>
    </footer>
  );
}

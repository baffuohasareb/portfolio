import Link from "next/link";
import { navigation } from "@/content/navigation";
import { Logo } from "@/components/ui/logo";
import { MobileNav } from "./mobile-nav";

export function Header() {
  return (
    // Floating glass pill aligned to the page column. The outer strip is
    // click-through so it never blocks content scrolling beneath it.
    // Its height (pt-4 + h-14) is cleared by the scroll offset in <Section>.
    <header className="sticky top-0 z-50 px-6 pt-4 pointer-events-none">
      <div className="relative max-w-2xl mx-auto h-14 pl-5 pr-2 sm:pr-5 flex items-center justify-between gap-6 rounded-full border border-border/60 bg-background/85 backdrop-blur-md supports-backdrop-filter:bg-background/60 pointer-events-auto">
        <Link
          href="/"
          aria-label="Home"
          className="inline-flex shrink-0 text-foreground hover:text-muted transition-colors"
        >
          <Logo className="h-7" />
        </Link>
        <nav aria-label="Main" className="hidden sm:block">
          <ul className="flex items-center gap-6">
            {navigation.map((item) => (
              <li key={item.id}>
                {/* Rooted at "/" so the links also work from any future subpage. */}
                <Link
                  href={`/#${item.id}`}
                  className="text-sm text-muted hover:text-foreground transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <MobileNav items={navigation} />
      </div>
    </header>
  );
}

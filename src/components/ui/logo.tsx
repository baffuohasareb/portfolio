import { site } from "@/content/site";

// Intrinsic size of public/brand/mark.png (see scripts/generate-brand-assets.mjs).
const MARK_ASPECT = "596 / 460";

type LogoProps = {
  /** Height utility, e.g. "h-7". Width follows the mark's aspect ratio. */
  className?: string;
};

/**
 * The BAB mark, drawn as a CSS mask so it takes the current text colour
 * and follows the theme tokens.
 */
export function Logo({ className = "h-7" }: LogoProps) {
  return (
    <span
      role="img"
      aria-label={site.name}
      className={`inline-block bg-current ${className}`}
      style={{
        aspectRatio: MARK_ASPECT,
        maskImage: "url(/brand/mark.png)",
        maskSize: "contain",
        maskRepeat: "no-repeat",
        maskPosition: "center",
      }}
    />
  );
}

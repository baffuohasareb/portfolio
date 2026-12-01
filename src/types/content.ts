/** A link embedded inside a sentence. */
export type InlineLink = { text: string; href: string };

/**
 * Text that may contain inline links, kept as plain data so content files
 * stay free of JSX. A plain string is the common case.
 */
export type RichText = string | Array<string | InlineLink>;

export type NavItem = {
  label: string;
  /** Id of the page section the link scrolls to. */
  id: string;
};

export type SocialIcon ="linkedin" | "whatsapp";

export type SocialLink = {
  label: string;
  href: string;
  icon: SocialIcon;
};

export type SiteConfig = {
  name: string;
  shortName: string;
  role: string;
  location: string;
  url: string;
  email: string;
  description: string;
  socials: SocialLink[];
};

export type Experience = {
  role: string;
  company: string;
  duration: string;
  points: RichText[];
};

export type Project = {
  name: string;
  description: string;
  stack: string[];
  link?: { href: string; label: string };
};

export type StackGroup = {
  category: string;
  tools: string[];
};

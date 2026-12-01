import type { Project } from "@/types/content";

export const projects: Project[] = [
  {
    name: "Sika Puduo",
    description:
      "Personal finance tracker for Android. Track income, expenses, and balances with a clean dark-mode interface designed so onlookers can't easily read your finances in public.",
    stack: ["React Native", "Expo", "TypeScript"],
    link: {
      href: "https://github.com/baffuohasareb/sika-puduo/releases",
      label: "GitHub Releases",
    },
  },
  {
    name: "Genes '26",
    description:
      "The website for a real wedding, designed to feel like the day itself: sleek, modern, and true to the couple's style. Guests leave well wishes on a shared wall and send the photos they took straight to the couple through a private upload page. The site also carries a 30-photo gallery, the full itinerary, the wedding party, and gift details.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Cloudinary"],
    link: { href: "https://genes26.vercel.app", label: "Live site" },
  },
  {
    name: "Showdown",
    description:
      "Planning poker for agile teams, played at a real poker table. Create a room once and it keeps its settings, so the team just reopens the link each sprint. A passcode protects whoever runs the meeting. Teammates join, vote on story points in real time, and reveal results together.",
    stack: ["Next.js", "Supabase", "TypeScript", "Tailwind CSS"],
    link: { href: "https://show-down.vercel.app", label: "Live app" },
  },
  {
    name: "Kraphto",
    description:
      "Website for my creative studio. Showcases design, web development, and merchandise customization services.",
    stack: ["Next.js", "Tailwind CSS", "TypeScript"],
    link: { href: "https://kraphto.vercel.app", label: "Live site" },
  },
  {
    name: "Kraphto Finance",
    description:
      "Internal finance tracker for Kraphto. Tracks income, expenses, and profit per month, customer, and project.",
    stack: ["Next.js", "Supabase", "TypeScript"],
  },
];

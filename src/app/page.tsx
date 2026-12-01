import { ArrowDown, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { cacheLife } from "next/cache";
import { CopyEmail } from "./copy-email";

const EMAIL = "asarebediakobaffuoh@gmail.com";

// Cached so it stays in the static shell; revalidates daily so the year rolls over without a redeploy.
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const projects = [
  {
    name: "Sika Puduo",
    description:
      "Personal finance tracker for Android. Track income, expenses, and balances with a clean dark-mode interface designed so onlookers can't easily read your finances in public.",
    stack: ["React Native", "Expo", "TypeScript"],
    link: "https://github.com/baffuohasareb/sika-puduo/releases",
    linkLabel: "GitHub Releases",
  },
  {
    name: "Genes '26",
    description:
      "The website for a real wedding, designed to feel like the day itself: sleek, modern, and true to the couple's style. Guests leave well wishes on a shared wall and send the photos they took straight to the couple through a private upload page. The site also carries a 30-photo gallery, the full itinerary, the wedding party, and gift details.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Cloudinary"],
    link: "https://genes26.vercel.app",
    linkLabel: "Live site",
  },
  {
    name: "Showdown",
    description:
      "Planning poker for agile teams, played at a real poker table. Create a room once and it keeps its settings, so the team just reopens the link each sprint. A passcode protects whoever runs the meeting. Teammates join, vote on story points in real time, and reveal results together.",
    stack: ["Next.js", "Supabase", "TypeScript", "Tailwind CSS"],
    link: "https://show-down.vercel.app",
    linkLabel: "Live app",
  },
  {
    name: "Kraphto",
    description:
      "Website for my creative studio. Showcases design, web development, and merchandise customization services.",
    stack: ["Next.js", "Tailwind CSS", "TypeScript"],
    link: "https://kraphto.vercel.app",
    linkLabel: "Live site",
  },
  {
    name: "Kraphto Finance",
    description:
      "Internal finance tracker for Kraphto. Tracks income, expenses, and profit per month, customer, and project.",
    stack: ["Next.js", "Supabase", "TypeScript"],
    link: null,
    linkLabel: null,
  },
];

const inlineLink = "underline hover:text-muted transition-colors";

const experience = [
  {
    role: "Frontend Developer",
    company: "Remotown GmbH",
    duration: "Sep 2025 – Present",
    points: [
      <>
        Own core frontend development of{" "}
        <a href="https://ats.aihrly.com" target="_blank" rel="noopener noreferrer" className={inlineLink}>
          aiHRly
        </a>
        , the startup&apos;s flagship AI-powered applicant tracking system,
        and its{" "}
        <a href="https://aihrly.com" target="_blank" rel="noopener noreferrer" className={inlineLink}>
          marketing website
        </a>
        .
      </>,
    ],
  },
  {
    role: "Mobile Developer",
    company: "StoreDash",
    duration: "Jul 2024 – May 2025",
    points: [
      "Built an e-commerce mobile app that lets distributors and retailers trade with each other.",
    ],
  },
  {
    role: "VP Technology & Lead Video Editor",
    company: "Enactus KNUST",
    duration: "Aug 2023 – Aug 2025",
    points: [
      "Led the technology division of an entrepreneurial student network, covering web development and maintenance as well as multimedia production.",
      "Designed and directed the presentation videos behind the team's 2nd-place finish in 2024 and 1st-place finish in 2025 at the Enactus Ghana National Expo.",
    ],
  },
  {
    role: "Team Lead",
    company: "Ardort",
    duration: "Sep 2024 – Feb 2026",
    points: [
      "Founded and led a tech startup focused on developing African tech talent.",
      "Ran a webinar for 80+ junior high school students on the evolution of technology and their place in it, and a 31 Days of Code challenge on data structures and algorithms.",
    ],
  },
];

const stack = [
  { category: "Frontend", tools: "Next.js, React, React Native, TypeScript, Tailwind CSS" },
  { category: "Backend", tools: "Supabase, WordPress, WooCommerce" },
  { category: "Tools", tools: "Git, Figma, Vercel, Expo" },
];

export default function Home() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="mb-20">
        <h1 className="text-3xl font-semibold tracking-tight mb-3">
          Baffuoh Asare-Bediako
        </h1>
        <p className="text-muted text-lg mb-6">Software Engineer</p>
        <p className="text-foreground/80 leading-relaxed">
          I build web and mobile products from end to end, with deep expertise
          in the frontend. I mostly work with Next.js, React, React Native, and
          WordPress.
        </p>
        <a
          href="#contact"
          className="inline-flex items-center gap-1.5 mt-6 text-sm font-medium text-foreground underline underline-offset-4 decoration-muted hover:decoration-foreground transition-colors"
        >
          Get in touch
          <ArrowDown className="w-3.5 h-3.5" />
        </a>
      </section>

      {/* About */}
      <section className="mb-20">
        <h2 className="text-sm font-medium text-muted uppercase tracking-widest mb-6">
          About
        </h2>
        <div className="space-y-4 text-foreground/80 leading-relaxed">
          <p>
            I&apos;m a software engineer based in Kumasi, Ghana. I studied
            Computer Engineering at KNUST and graduated with First Class Honours, but that&apos;s not the point.
            I&apos;ve shipped production code at a couple of startups, built a mobile
            e-commerce app from scratch, and led frontend redesigns that moved
            real business metrics.
          </p>
          <p>
            Outside of engineering, I run <a href="https://kraphto.vercel.app" className="hover:text-muted transition-colors underline">Kraphto</a>, a creative studio handling
            design, web, and merch customization, and <a href="https://dripafrika.com" className="hover:text-muted transition-colors underline">DripAfrika</a>, an African clothing (streetwear)
            brand. I organize tech communities, have directed award-winning presentation videos, and run a design
            fellowship. But the code comes first.
          </p>
        </div>
      </section>

      {/* Experience */}
      <section className="mb-20">
        <h2 className="text-sm font-medium text-muted uppercase tracking-widest mb-6">
          Experience
        </h2>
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
                  <li key={i} className="pl-4 relative before:content-['–'] before:absolute before:left-0 before:text-muted">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="mb-20">
        <h2 className="text-sm font-medium text-muted uppercase tracking-widest mb-6">
          Projects
        </h2>
        <div className="space-y-8">
          {projects.map((project) => (
            <div
              key={project.name}
              className="group border border-border rounded-lg p-5 hover:border-muted/50 transition-colors"
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-lg font-medium">{project.name}</h3>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted hover:text-foreground transition-colors flex items-center gap-1 text-sm shrink-0"
                  >
                    {project.linkLabel}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
              <p className="text-foreground/70 text-sm leading-relaxed mb-3">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs text-muted border border-border rounded-full px-2.5 py-0.5"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stack */}
      <section className="mb-20">
        <h2 className="text-sm font-medium text-muted uppercase tracking-widest mb-6">
          Stack
        </h2>
        <div className="space-y-4">
          {stack.map((row) => (
            <div key={row.category} className="flex gap-4">
              <span className="text-muted text-sm w-20 shrink-0">
                {row.category}
              </span>
              <span className="text-foreground/80 text-sm">{row.tools}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mb-10 scroll-mt-10">
        <h2 className="text-sm font-medium text-muted uppercase tracking-widest mb-6">
          Contact
        </h2>
        <div className="border border-border rounded-lg p-5">
          <p className="text-foreground/70 text-sm leading-relaxed mb-4">
            I&apos;m open to software engineering roles and freelance projects.
            The quickest way to reach me is email.
          </p>
          <div className="flex flex-wrap items-center gap-1 -ml-3 mb-4">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 text-foreground font-medium text-sm rounded-md px-3 py-2 hover:bg-foreground/5 transition-colors"
            >
              <Mail className="w-4 h-4" />
              Get in touch
            </a>
            <CopyEmail email={EMAIL} />
          </div>
          <div className="flex gap-6 border-t border-border pt-4">
            <a
              href="https://linkedin.com/in/baffuohasareb"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-foreground transition-colors flex items-center gap-2 text-sm"
            >
              <LinkedinIcon className="w-4 h-4" />
              LinkedIn
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://wa.me/233593718384"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-foreground transition-colors flex items-center gap-2 text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border pt-6 mt-10">
        <p className="text-muted text-xs">
          &copy; <CurrentYear /> Baffuoh Asare-Bediako
        </p>
      </footer>
    </main>
  );
}

# Portfolio

Personal site for Baffuoh Asare-Bediako, built with Next.js 16 (App Router, Cache Components) and Tailwind CSS 4.

```bash
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Structure

```
src/
├── app/                  # Routes only: layout (frame, footer, metadata) and pages
├── components/
│   ├── layout/           # Site-wide chrome rendered by the layout (header, footer)
│   ├── sections/         # One file per page section (hero, about, experience, …)
│   ├── ui/               # Reusable building blocks (Section, Logo, ExternalLink, Tag, …)
│   └── icons/            # Custom SVG icons not available in lucide-react
├── content/              # All copy and data, as typed plain objects
└── types/                # Shared types for the content layer
```

## Where to change things

- **Copy and data** (projects, experience, stack, contact details, socials): edit the files in `src/content/`. No markup changes needed.
- **Name, role, email, site URL, SEO description**: `src/content/site.ts`. The layout builds page metadata from it.
- **Inline links inside a bullet**: use the `RichText` format, an array of strings and `{ text, href }` objects (see `src/content/experience.ts`).
- **A new section**: add a component in `src/components/sections/` wrapped in `<Section title="…">`, then place it in `src/app/page.tsx`.
- **A new page**: add a route under `src/app/`. It inherits the page frame and footer from the layout.

## Brand assets

The logo source lives in `assets/brand/` (`bab-light.png` is the one used). `npm run brand` regenerates everything derived from it:

- `public/brand/mark.png` and `wordmark.png`: transparent cut-outs. The `Logo` component draws the mark as a CSS mask, so it takes the current text colour.
- `src/app/favicon.ico`, `icon.png`, `apple-icon.png`: browser and home-screen icons.

The social preview image is rendered at build time by `src/app/opengraph-image.tsx` from those cut-outs and `src/content/site.ts`.

import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { site } from "@/content/site";
import "./globals.css";

const title = `${site.shortName} | ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: `${site.description} Based in ${site.location}.`,
  openGraph: {
    siteName: site.name,
    title,
    description: site.description,
    url: site.url,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
};

export const viewport: Viewport = {
  // Matches --background; used by Discord embeds and mobile browser chrome.
  themeColor: "#0a0a0a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Header />
        <div className="w-full max-w-2xl mx-auto px-6 pt-16 pb-20">
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

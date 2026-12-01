import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Baffuoh | Software Engineer",
  description:
    "Software engineer with deep frontend expertise, building web and mobile products with Next.js, React, React Native, and WordPress. Based in Kumasi, Ghana.",
  openGraph: {
    title: "Baffuoh | Software Engineer",
    description:
      "Software engineer with deep frontend expertise, building web and mobile products with Next.js, React, React Native, and WordPress.",
    url: "https://baffuoh.vercel.app",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Baffuoh | Software Engineer",
    description:
      "Software engineer with deep frontend expertise, building web and mobile products with Next.js, React, React Native, and WordPress.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

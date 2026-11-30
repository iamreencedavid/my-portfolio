import type { Metadata, Viewport } from "next";
import { Funnel_Sans } from "next/font/google";
import { about, site } from "@/content/about";
import { pageMetadata } from "./_components/seo";
import "./globals.css";

const funnelSans = Funnel_Sans({
  variable: "--font-funnel-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...pageMetadata({ description: site.description, path: "/" }),
  metadataBase: new URL(site.url),
  // Sub-pages set a short title, e.g. "Projects · <site.title>".
  title: { default: site.title, template: `%s · ${site.title}` },
  applicationName: site.brand,
  authors: [{ name: site.owner, url: site.url }],
  creator: site.owner,
  keywords: [
    site.owner,
    "Full-Stack Engineer",
    "AI Engineer",
    ...about.stack,
    "Philippines",
  ],
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

// Before paint: the theme the visitor picked with the toggle, else light.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark")document.documentElement.setAttribute("data-theme","dark")}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${funnelSans.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col font-sans">{children}</body>
    </html>
  );
}

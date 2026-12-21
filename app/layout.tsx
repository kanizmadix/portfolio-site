import type { Metadata } from "next";
import "@fontsource-variable/geist";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./globals.css";
import { ThemeModeProvider } from "@/lib/theme-context";
import { portfolioUrl } from "@/data/portfolio";

const title = "Kanishk S — Generative AI Engineer";
const description = "Projects, research and experience of Kanishk S, a Generative AI Engineer building LLM pipelines, RAG systems and AI agents on AWS.";

export const metadata: Metadata = {
  metadataBase: new URL(portfolioUrl),
  title,
  description,
  alternates: { canonical: portfolioUrl },
  openGraph: {
    title, description, url: portfolioUrl, siteName: title, type: "website",
    images: [{ url: portfolioUrl + "og.png", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: [portfolioUrl + "og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <ThemeModeProvider>{children}</ThemeModeProvider>
      </body>
    </html>
  );
}

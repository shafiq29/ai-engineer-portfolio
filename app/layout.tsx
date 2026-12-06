import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://your-domain.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AI Systems Engineer — Portfolio",
    template: "%s · AI Systems Engineer",
  },
  description:
    "Production AI systems engineer building RAG, agents, LLMOps, and evals. Case studies, benchmarks, and build-in-public engineering notes.",
  keywords: [
    "AI Engineer",
    "RAG",
    "LLMOps",
    "Agents",
    "MCP",
    "Evals",
    "Next.js",
  ],
  openGraph: {
    title: "AI Systems Engineer — Portfolio",
    description:
      "Production AI systems: RAG, agents, LLMOps, and evals — with benchmarks and build logs.",
    url: siteUrl,
    siteName: "AI Systems Engineer",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Systems Engineer — Portfolio",
    description:
      "Production AI systems: RAG, agents, LLMOps, and evals — with benchmarks and build logs.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="min-h-dvh antialiased">
        <Navbar />
        <main className="mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

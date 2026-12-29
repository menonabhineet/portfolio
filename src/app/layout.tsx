import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://menonabhineet.github.io/portfolio"),
  generator: "Abhineet Menon Portfolio Engine (https://github.com/menonabhineet/portfolio)",
  title: {
    default: "Abhineet Menon | Portfolio | Software, Data & AI Engineer",
    template: "%s | Abhineet Menon",
  },
  description:
    "Official portfolio of Abhineet Menon - MS in Computer Science graduate from UIC (4.0 GPA), ex-Senior Data Engineer at LTIMindtree, building AI and backend systems at BalanX Bio and Shop SCOUT.",
  keywords: [
    "Abhineet Menon",
    "Abhineet",
    "Abhineet Portfolio",
    "Abhineet UIC",
    "Abhineet UIC Portfolio",
    "Abhinith",
    "Abhinit",
    "Abhineet Chicago",
    "Abhineet Austin",
    "Menon",
    "Abhineet Menon Portfolio",
    "Abhineet Menon UIC",
    "Abhineet Menon University of Illinois Chicago",
    "Abhineet Menon Software Engineer",
    "Abhineet Menon Backend Engineer",
    "Abhineet Menon Data Engineer",
    "Abhineet Menon Full-Stack",
    "Abhineet Menon AI",
    "Abhineet Menon BalanX Bio",
    "Abhineet Menon Shop SCOUT",
    "Abhineet Menon LTIMindtree",
    "Software Engineer",
    "Backend Engineer",
    "Data Engineer",
    "AI Engineer",
    "RAG Systems",
    "LLM Evaluation",
    "Distributed Systems",
    "AWS",
    "Snowflake",
    "Next.js",
    "Compiler Design",
    "Pro Pundits League FPL",
  ],
  authors: [{ name: "Abhineet Menon", url: "https://menonabhineet.github.io/portfolio" }],
  creator: "Abhineet Menon",
  publisher: "Abhineet Menon",
  alternates: {
    canonical: "https://menonabhineet.github.io/portfolio",
  },
  openGraph: {
    type: "profile",
    firstName: "Abhineet",
    lastName: "Menon",
    username: "menonabhineet",
    gender: "male",
    title: "Abhineet Menon | Portfolio | Software, Data & AI Engineer",
    description:
      "Official portfolio of Abhineet Menon - MS in Computer Science graduate from UIC (4.0 GPA), ex-Senior Data Engineer at LTIMindtree, building AI and backend systems at BalanX Bio and Shop SCOUT.",
    url: "https://menonabhineet.github.io/portfolio",
    siteName: "Abhineet Menon",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Abhineet Menon - Software, Data & AI Engineer",
      },
    ],
    locale: "en_US",
  },
  icons: {
    icon: [
      { url: "/portfolio/favicon.ico", sizes: "48x48" },
      { url: "/portfolio/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/portfolio/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/portfolio/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/portfolio/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/portfolio/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/portfolio/favicon.ico"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhineet Menon | Portfolio | Software, Data & AI Engineer",
    description:
      "MS CS graduate from UIC (4.0 GPA), ex-Senior Data Engineer at LTIMindtree, building AI and backend systems at BalanX Bio and Shop SCOUT.",
    images: ["/opengraph-image"],
    creator: "@menonabhineet",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://menonabhineet.github.io/portfolio/#person",
      "name": "Abhineet Menon",
      "givenName": "Abhineet",
      "familyName": "Menon",
      "email": "menonabhineet@gmail.com",
      "url": "https://menonabhineet.github.io/portfolio",
      "image": "https://menonabhineet.github.io/portfolio/opengraph-image",
      "jobTitle": "Software, Data & AI Engineer",
      "worksFor": [
        {
          "@type": "Organization",
          "name": "BalanX Bio",
        },
        {
          "@type": "Organization",
          "name": "Shop SCOUT",
        },
      ],
      "alumniOf": [
        {
          "@type": "CollegeOrUniversity",
          "name": "University of Illinois Chicago",
        },
        {
          "@type": "CollegeOrUniversity",
          "name": "University of Mumbai",
        },
      ],
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "USA",
      },
      "sameAs": [
        "https://github.com/menonabhineet",
        "https://linkedin.com/in/menonabhineet",
      ],
      "knowsAbout": [
        "Computer Science",
        "Artificial Intelligence",
        "Machine Learning",
        "Large Language Models",
        "Retrieval-Augmented Generation",
        "Distributed Systems",
        "Backend Engineering",
        "Data Engineering",
        "Full-Stack Development",
        "AWS",
        "Snowflake",
        "SQL Server",
        "Next.js",
        "Python",
        "C# / .NET",
        "TypeScript",
        "Model Context Protocol",
        "Compiler Design",
      ],
      "hasPart": [
        {
          "@type": "WebApplication",
          "name": "Pro Pundits League - FPL Addon Platform",
          "url": "https://pro-pundits-league.vercel.app",
          "applicationCategory": "SportsApplication",
          "operatingSystem": "All",
          "description":
            "Full-stack companion platform for Fantasy Premier League mini-leagues featuring real-time data sync with official FPL REST APIs and automated scoring.",
          "author": {
            "@id": "https://menonabhineet.github.io/portfolio/#person",
          },
        },
        {
          "@type": "WebApplication",
          "name": "MCP & LLM Security Gateway Suite",
          "url": "https://menonabhineet.github.io/QuilrAI-assessment/",
          "applicationCategory": "DeveloperApplication",
          "operatingSystem": "All",
          "description":
            "Interactive visualizer and TypeScript monorepo implementing an MCP server, RBAC security gateway proxy, streaming PII guardrail, and resilient fallback router.",
          "author": {
            "@id": "https://menonabhineet.github.io/portfolio/#person",
          },
        },
        {
          "@type": "WebApplication",
          "name": "HVAC Field Estimate - On-Site Quoting Tool",
          "url": "https://menonabhineet.github.io/hvac-field-estimate/",
          "applicationCategory": "BusinessApplication",
          "operatingSystem": "All",
          "description":
            "Mobile-first, offline-resilient Progressive Web App (PWA) for HVAC technicians to generate on-site service estimates and client quotes.",
          "author": {
            "@id": "https://menonabhineet.github.io/portfolio/#person",
          },
        },
        {
          "@type": "WebApplication",
          "name": "NYC Restaurant Inspection Analytics & UMAP Explorer",
          "url": "https://menonabhineet.github.io/NYC-restaurant-viz/",
          "applicationCategory": "DataVisualization",
          "operatingSystem": "All",
          "description":
            "Interactive multi-view visual analytics platform analyzing 280,000+ NYC restaurant inspections with UMAP semantic clustering.",
          "author": {
            "@id": "https://menonabhineet.github.io/portfolio/#person",
          },
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://menonabhineet.github.io/portfolio/#website",
      "url": "https://menonabhineet.github.io/portfolio",
      "name": "Abhineet Menon",
      "alternateName": ["Abhineet Menon Portfolio", "Portfolio - Abhineet Menon"],
      "description":
        "Portfolio of Abhineet Menon - MS in Computer Science graduate from UIC (4.0 GPA), Software, Data, and AI Engineer.",
      "publisher": {
        "@id": "https://menonabhineet.github.io/portfolio/#person",
      },
    },
    {
      "@type": "ProfilePage",
      "@id": "https://menonabhineet.github.io/portfolio/#webpage",
      "url": "https://menonabhineet.github.io/portfolio",
      "name": "Abhineet Menon - Personal Portfolio & Resume",
      "about": {
        "@id": "https://menonabhineet.github.io/portfolio/#person",
      },
      "mainEntity": {
        "@id": "https://menonabhineet.github.io/portfolio/#person",
      },
    }
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} dark`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `console.log("%c Designed & Developed by Abhineet Menon \\n%c https://github.com/menonabhineet/portfolio ", "background: #0f172a; color: #2dd4bf; font-size: 12px; font-weight: bold; padding: 4px 8px; border-radius: 4px 4px 0 0; border: 1px solid #1e293b;", "background: #1e293b; color: #94a3b8; font-size: 11px; padding: 3px 8px; border-radius: 0 0 4px 4px; border: 1px solid #1e293b;");`,
          }}
        />
        <link rel="icon" href="/portfolio/favicon.ico" sizes="48x48" />
        <link rel="icon" type="image/png" sizes="48x48" href="/portfolio/icon-48.png" />
        <link rel="icon" type="image/png" sizes="96x96" href="/portfolio/icon-96.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/portfolio/icon-192.png" />
        <link rel="icon" type="image/svg+xml" href="/portfolio/favicon.svg" />
        <link rel="apple-touch-icon" sizes="180x180" href="/portfolio/apple-touch-icon.png" />
      </head>
      <body className="font-sans bg-[#050608] text-[#f4f5f7] antialiased selection:bg-teal-400 selection:text-slate-950 overflow-x-hidden">
        {children}
        <GoogleAnalytics gaId="G-2CTHLDW5BH" />
      </body>
    </html>
  );
}
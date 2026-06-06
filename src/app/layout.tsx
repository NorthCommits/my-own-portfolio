import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz", "wdth"],
  weight: "variable",
});

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://swapnilbhattacharya.dev"),
  title: "Swapnil Bhattacharya — AI/ML Engineer",
  description:
    "Entrepreneurial AI/ML engineer with 3+ years architecting production-grade Generative AI and LLM systems. Specialising in agentic frameworks, RAG systems, and fine-tuning. Based in Hyderabad, India.",
  keywords: [
    "AI Engineer",
    "ML Engineer",
    "GenAI",
    "LLM",
    "RAG",
    "Agentic AI",
    "LangChain",
    "LangGraph",
    "Azure OpenAI",
    "Swapnil Bhattacharya",
  ],
  authors: [{ name: "Swapnil Bhattacharya" }],
  creator: "Swapnil Bhattacharya",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://swapnilbhattacharya.dev",
    siteName: "Swapnil Bhattacharya",
    title: "Swapnil Bhattacharya — AI/ML Engineer",
    description:
      "3+ years building production GenAI systems. Agentic AI, RAG, fine-tuning. £1M exit. MSc Outstanding.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Swapnil Bhattacharya — AI/ML Engineer",
    description:
      "3+ years building production GenAI systems. Agentic AI, RAG, fine-tuning. £1M exit. MSc Outstanding.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
    { media: "(prefers-color-scheme: light)", color: "#f7f6f2" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var d=window.matchMedia('(prefers-color-scheme: dark)').matches;if(t==='light'||(t!=='dark'&&!d)){document.documentElement.classList.add('light')}}catch(e){}})()`,
          }}
        />
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          storageKey="theme"
        >
          {children}
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

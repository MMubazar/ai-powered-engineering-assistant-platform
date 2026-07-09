import type { Metadata } from "next";
import { Inter, Sora, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-display", display: "swap", weight: ["400", "500", "600", "700", "800"] });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://devpilot.ai"),
  title: {
    default: "DevPilot AI — Your Personal AI Engineering Manager",
    template: "%s · DevPilot AI",
  },
  description:
    "Analyze code, improve architecture, generate documentation, prepare for interviews, and accelerate your engineering career with AI.",
  keywords: [
    "AI code review",
    "software architecture",
    "documentation generator",
    "resume analyzer",
    "interview simulator",
    "developer tools",
  ],
  openGraph: {
    title: "DevPilot AI — Your Personal AI Engineering Manager",
    description:
      "Analyze code, improve architecture, generate documentation, and prepare for interviews with AI.",
    type: "website",
    siteName: "DevPilot AI",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "DevPilot AI" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "DevPilot AI — Your Personal AI Engineering Manager",
    description: "Analyze code, design architecture, generate docs & ace interviews — with AI.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${sora.variable} ${mono.variable} font-sans`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import {
  Bodoni_Moda,
  Great_Vibes,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
import CustomCursor from "@/components/CustomCursor";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-editorial-serif",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-signature",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MD Wazid Ali | Full-Stack Java & React Developer (WAZID.DEV)",
    template: "%s | MD Wazid Ali",
  },
  description:
    "Editorial 3D Full-Stack Developer Portfolio of MD Wazid Ali — 2025 B.Tech CSE Graduate, AWS Certified Cloud Practitioner, Java, Spring Boot, Spring AI, React & Next.js Engineer.",
  keywords: [
    "MD Wazid Ali",
    "Wazid Ali",
    "WAZID.DEV",
    "Full-Stack Java Developer",
    "React Developer",
    "Next.js 3D Portfolio",
    "Spring Boot",
    "Spring AI",
    "AWS Certified Cloud Practitioner",
    "Bengaluru Software Engineer",
  ],
  authors: [{ name: "MD Wazid Ali", url: "https://github.com/MdWazidAli" }],
  openGraph: {
    title: "MD Wazid Ali | Full-Stack Java & React Developer",
    description:
      "Interactive 3D Editorial Portfolio featuring auto-synced GitHub/Vercel projects, Java + Spring Boot + React architecture, and AI-powered contact workflows.",
    type: "website",
    locale: "en_IN",
    siteName: "WAZID.DEV",
    images: [{ url: "/profile.png", width: 680, height: 680, alt: "MD Wazid Ali" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MD Wazid Ali | Full-Stack Java & React Developer",
    description:
      "2025 CSE Graduate | Java, Spring Boot, Spring AI, React, Next.js & AWS Cloud.",
    images: ["/profile.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${bodoniModa.variable} ${greatVibes.variable} dark`}
    >
      <body className="font-sans bg-charcoal text-cream antialiased selection:bg-cream/25">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}

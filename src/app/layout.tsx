// src/app/layout.tsx
import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/shared/components/CustomCursor";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "StackForge — Digital Products Crafted with Code",
  description:
    "An interactive developer portfolio showcasing premium digital products, clean software architecture, and case studies.",
  metadataBase: new URL("https://stackforge.dev"),
  openGraph: {
    title: "StackForge — Digital Products Crafted with Code",
    description:
      "An interactive developer portfolio showcasing premium digital products, clean software architecture, and case studies.",
    url: "https://stackforge.dev",
    siteName: "StackForge",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "StackForge — Digital Products Crafted with Code",
    description:
      "An interactive developer portfolio showcasing premium digital products, clean software architecture, and case studies.",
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
      className={`${outfit.variable} ${inter.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full bg-gray-950 text-slate-300 font-sans antialiased selection:bg-cyan-500/20 selection:text-cyan-300">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}

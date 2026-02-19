import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sentinel.ninexgo.com"),
  title: "Sentinel — AI Code Review",
  description: "AI-powered code reviews for GitHub PRs. Skill-driven analysis for your tech stack. Free tier available.",
  icons: {
    icon: "/logo.svg",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Sentinel — AI Code Review",
    description: "AI-powered code reviews that find real bugs, not noise.",
    url: "https://sentinel.ninexgo.com",
    siteName: "Sentinel",
    images: [{ url: "/logo.png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

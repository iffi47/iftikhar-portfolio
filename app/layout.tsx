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
  title: "Iftikhar Ahmad | Frontend Engineer & Vue.js Specialist",
  description:
    "Portfolio of Iftikhar Ahmad, a Frontend Engineer with 4+ years of experience building Vue.js, SaaS, InsurTech, and digital advertising products.",
  keywords: [
    "Iftikhar Ahmad",
    "Frontend Engineer",
    "Vue.js Developer",
    "Vue 3",
    "TypeScript",
    "Lahore",
    "Pakistan",
  ],
  authors: [{ name: "Iftikhar Ahmad" }],
  openGraph: {
    title: "Iftikhar Ahmad | Frontend Engineer",
    description:
      "Vue.js specialist building secure, scalable, API-driven product experiences.",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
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

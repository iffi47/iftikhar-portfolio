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
  title: "Iftikhar Ahmad | Frontend Engineer | React.js & Vue.js",
  description:
    "Portfolio of Iftikhar Ahmad, a Frontend Engineer with 4+ years of experience building scalable React.js and Vue.js applications, enterprise platforms, and responsive user interfaces.",
  keywords: [
    "Iftikhar Ahmad",
    "Frontend Engineer",
    "React.js Developer",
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
      "React.js and Vue.js engineer building secure, scalable, API-driven product experiences.",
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

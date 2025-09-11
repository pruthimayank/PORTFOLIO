import "@/styles/globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";

import type { Metadata } from "next";
export const metadata: Metadata = {
  metadataBase: new URL("https://pruthimayank.vercel.app"),
  title: "Mayank Pruthi",
  description:
    "I build ideas into products, crafting responsive and high-performance web applications. Passionate about turning concepts into fully functional solutions, with a focus on clean design, intuitive user experiences, and impactful results.",
  keywords: [
    "Mayank Pruthi", "NextJS", "ReactJS", "Full Stack Developer", "UI/UX",
    "Web Developer", "Web Design", "Frontend Developer", "Portfolio", "Web Applications",
  ],
  authors: [{ name: "Mayank Pruthi" }],
  creator: "Mayank Pruthi",
  openGraph: {
    title: "Mayank Pruthi",
    description:
      "Explore projects, experience, and insights of Mayank Pruthi, building web applications that combine clean design, user-focused experiences, and practical solutions.",
    url: "https://pruthimayank.vercel.app/",
    siteName: "Mayank Pruthi",
    type: "website",
    images: [
      {
        url: "/aboutImg/me.jpeg",
        width: 1200,
        height: 650,
        alt: "Mayank Pruthi",
      },
    ],
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/aboutImg/favicon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon.png" />
      </head>
      <body className="min-h-screen bg-black text-gray-900">
        <Navbar />
        <main className="mx-auto px-6 py-10">{children}</main>
        <Footer />
        
        <CTA />
      </body>
    </html>
  );
}
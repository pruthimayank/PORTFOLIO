import "../styles/globals.css";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CTA from "../components/CTA";

import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Mayank Pruthi",
  description: "Personal portfolio built with Next.js & Tailwind CSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-black text-gray-900">
        <Navbar />
        <main className="container mx-auto px-6 py-10">{children}</main>
        <Footer />
        
        <CTA />
      </body>
    </html>
  );
}
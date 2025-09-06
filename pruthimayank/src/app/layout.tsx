import "../styles/globals.css";

import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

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

        {/* Persistent Get in Touch Button */}
        <Link href="/connect"
          className="fixed bottom-6 right-6 bg-white text-black px-5 py-2 rounded-md shadow-lg z-50"
        >
          Get in Touch
        </Link>
      </body>
    </html>
  );
}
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

        {/* <Link href="/connect" className="fixed bottom-6 right-6 bg-white text-black px-4 py-1 rounded-lg shadow-lg z-50">
          Get in Touch
        </Link> */}
        <Link href="/connect" className="fixed bottom-6 right-6 flex flex-col items-end z-50">
          <img src="https://cdn.cosmos.so/d981893e-3c59-454d-80c2-a6f8c371d854?format=jpeg" alt="mnk" className="w-10 h-15 mb-2 rounded-md shadow-md"/>

          {/* The button itself */}
          <span className="bg-white text-black px-4 py-1 rounded-lg shadow-lg font-semibold tracking-wide hover:shadow-xl transition">
            Get in Touch
          </span>
        </Link>


      </body>
    </html>
  );
}
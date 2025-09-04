"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: "/about", label: "Profile" },       // personal branding
    { href: "/expertise", label: "Expertise" },  // emphasizes what you deliver (services)
    { href: "/projects", label: "Projects" },   // standard, more professional than "Projects" (projects)
    { href: "/thoughts", label: "Thoughts" },      // instead of "Blogs", sounds expert-level (blogs)
    { href: "/contact", label: "Connect" },     // action-oriented
  ];

  return (
    <nav className="flex justify-between items-center px-8 py-4 border-b border-gray-700 sticky top-0 z-50">

      <Link href="/" className="text-white hover:opacity-80 transition">
        PRUTHIMAYANK
      </Link>

      {/* Links */}
      <div className="flex gap-6">
        {links.map(({ href, label }) => (
          <Link key={href} href={href}
            className={`transition ${
              pathname === href
                ? "text-white font-medium"
                : "text-gray-400 hover:text-white"
            }`}
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

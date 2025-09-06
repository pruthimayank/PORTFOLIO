"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const links = [
    { href: "/profile", label: "Profile" },
    { href: "/expertise", label: "Expertise" },
    { href: "/projects", label: "Projects" },
    { href: "/thoughts", label: "Thoughts" },
    { href: "/connect", label: "Connect" },
  ];

  // Smooth height transition for mobile menu
  const [menuHeight, setMenuHeight] = useState("0px");

  useEffect(() => {
    if (menuRef.current) {
      setMenuHeight(menuOpen ? `${menuRef.current.scrollHeight}px` : "0px");
    }
  }, [menuOpen]);

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20); // trigger after scrolling 20px
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-black/50 backdrop-blur-md"
          : "bg-black"
      }`}
    >
      <div className="flex justify-between items-center px-6 md:px-8 py-6">
        {/* Logo */}
        <Link href="/" className="text-white hover:opacity-80 transition">
          PRUTHIMAYANK
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`relative text-gray-400 hover:text-white transition ${
                  pathname === href ? "text-white" : ""
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M6 18L18 6" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu with smooth transition */}
      <div
        ref={menuRef}
        style={{ maxHeight: menuHeight }}
        className="overflow-hidden transition-max-height duration-500 ease-in-out md:hidden bg-transparent backdrop-blur-md text-white rounded-b-lg"
      >
        <ul className="flex flex-col px-6 py-4 space-y-6">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`block text-lg text-gray-400 ${
                  pathname === href ? "font-semibold" : "font-normal"
                }`}
                onClick={() => setMenuOpen(false)}
              >
                → {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

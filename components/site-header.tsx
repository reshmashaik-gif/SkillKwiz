
"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const logo = (
    <div className="flex items-center gap-2 bg-white rounded-xl px-3 py-1">
      <Image
        src="/images/logo.png"
        alt="SkillKwiz Logo"
        width={60}
        height={55}
        className="w-[60px] h-[55px] object-contain"
      />

      <div className="flex flex-col leading-tight">
        <span className="text-2xl font-bold text-[#69226F]">
          SkillKwiz
        </span>
        <span className="text-xs text-black whitespace-nowrap">
          How much do you know?
        </span>
      </div>
    </div>
  );

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Services" },
    { href: "/blog", label: "Blog" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <nav className="relative flex flex-col w-full md:w-4/5 lg:w-3/5 xl:w-1/2 mx-auto bg-[#335f92] text-white rounded-b-3xl shadow-md">

        {/* Header top row */}
        <div className="flex items-center justify-between px-4 py-2">

          {/* Logo - Desktop and Mobile */}
          <Link href="/" className="flex-shrink-0">
            {logo}
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center justify-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative group py-4 px-3 text-sm lg:text-base whitespace-nowrap transition-all ${
                  pathname === link.href
                    ? "text-yellow-400 font-semibold"
                    : "text-white"
                }`}
              >
                {link.label}

                <span className="absolute left-0 bottom-2 w-full h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden flex flex-col items-center py-4 bg-[#335f92] rounded-b-3xl shadow-lg">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-3 text-lg w-full text-center ${
                  pathname === link.href
                    ? "text-yellow-400 font-semibold"
                    : "text-white"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}

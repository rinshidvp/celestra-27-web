"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/events", label: "Events" },
    { path: "/competitions", label: "Competitions" },
  ];

  const isActive = (path: string) => pathname === path;
  const light = isHome && !isScrolled && !isOpen;

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        light
          ? "bg-transparent text-cel-cream"
          : "bg-cel-off/92 text-cel-charcoal backdrop-blur-md border-b border-cel-charcoal/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-baseline gap-2">
            <span className="font-display text-2xl leading-none tracking-tight">
              CELESTRA
            </span>
            <span className="font-display text-lg text-cel-yellow">&rsquo;27</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`px-4 py-2 text-[11px] tracking-[0.28em] uppercase transition-colors ${
                  isActive(item.path)
                    ? "text-cel-yellow"
                    : light
                      ? "text-cel-cream/80 hover:text-cel-yellow"
                      : "text-cel-charcoal/70 hover:text-cel-blue"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/events" className="ml-4 cta-pill !py-2.5 !px-4">
              Register
            </Link>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-cel-off text-cel-charcoal border-t border-cel-charcoal/10">
          <div className="px-6 py-6 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`block py-3 text-sm tracking-[0.28em] uppercase ${
                  isActive(item.path) ? "text-cel-blue" : "text-cel-charcoal"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/events"
              className="mt-4 inline-flex cta-pill"
              onClick={() => setIsOpen(false)}
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;

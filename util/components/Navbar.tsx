"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import CelestraMark from "./CelestraMark";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOverSky, setIsOverSky] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
      if (!isHome) {
        setIsOverSky(false);
        return;
      }
      const heroEl = document.getElementById("hero");
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        setIsOverSky(rect.top <= 84 && rect.bottom > 84);
      } else {
        setIsOverSky(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [isHome]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/events", label: "Events" },
    { path: "/competitions", label: "Competitions" },
  ];

  const isActive = (path: string) => pathname === path;
  const onSky = isHome && isOverSky && !isOpen;
  const skyFrosted = onSky && isScrolled;
  const lightTopTransparent = isHome && !onSky && !isScrolled && !isOpen;

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        onSky
          ? skyFrosted
            ? "bg-[#043a66]/72 text-cel-cream backdrop-blur-md border-b border-cel-cream/15"
            : "bg-transparent text-cel-cream border-b border-transparent"
          : lightTopTransparent
            ? "bg-transparent text-cel-charcoal border-b border-transparent"
            : "bg-cel-off/94 text-cel-charcoal backdrop-blur-md border-b border-cel-charcoal/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <Link
            href="/"
            className="group inline-flex min-h-11 items-center gap-3 py-2"
          >
            <CelestraMark
              mode="hover"
              decorative
              className={`h-8 w-8 shrink-0 transition-colors duration-300 ${
                onSky ? "text-cel-yellow" : "text-cel-deep"
              }`}
            />
            <span className="inline-flex items-baseline gap-1.5">
              <span className="font-display text-2xl leading-none tracking-tight">
                CELESTRA
              </span>
              <span
                className={`font-display text-lg ${
                  onSky ? "text-cel-yellow" : "text-cel-deep"
                }`}
              >
                &rsquo;27
              </span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`inline-flex min-h-11 items-center px-4 py-2 text-xs font-medium tracking-[0.2em] uppercase transition-colors ${
                  isActive(item.path)
                    ? onSky
                      ? "text-cel-yellow font-semibold"
                      : "text-cel-deep font-semibold border-b-2 border-cel-deep"
                    : onSky
                      ? "text-cel-cream/90 hover:text-cel-yellow"
                      : "text-cel-charcoal/80 hover:text-cel-deep"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/events" className="ml-4 cta-pill !py-2.5 !px-5">
              Register
            </Link>
          </div>

          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className={`inline-flex min-h-11 min-w-11 items-center justify-center p-2 transition-colors ${
                onSky
                  ? "focus-visible:outline-cel-yellow"
                  : "focus-visible:outline-cel-deep"
              }`}
              aria-label="Toggle menu"
              aria-expanded={isOpen}
              aria-controls="mobile-nav-menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden bg-cel-off text-cel-charcoal border-t border-cel-charcoal/10"
        >
          <div className="px-6 py-6 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`flex min-h-11 items-center py-3 text-sm font-medium tracking-[0.2em] uppercase transition-colors ${
                  isActive(item.path)
                    ? "text-cel-deep font-semibold"
                    : "text-cel-charcoal hover:text-cel-deep"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/events"
              className="mt-4 inline-flex w-full justify-center cta-pill"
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

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export const Navbar = () => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 w-full py-2.5 px-6 md:px-16 flex justify-between md:justify-around items-center z-50 bg-cream/80 dark:bg-[#1a1918]/85 backdrop-blur-xl border-b border-dashed border-ink/15 dark:border-white/15 shadow-sm transition-colors duration-500">
        <Link
          href="/"
          className="font-serif font-bold text-xl tracking-tight relative z-50 text-ink dark:text-white"
        >
          Abhishek Verma<span className="text-accent">.</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 font-light relative z-50 text-sm">
          <Link
            href="/"
            className={`${
              pathname === "/" ? "text-accent font-normal" : "text-ink dark:text-white"
            } hover:text-accent transition-colors`}
          >
            Home
          </Link>
          <Link
            href="/#about"
            className="text-ink dark:text-white hover:text-accent transition-colors"
          >
            About
          </Link>
          <Link
            href="/#tech-stack"
            className="text-ink dark:text-white hover:text-accent transition-colors"
          >
            Tech Stack
          </Link>
          <Link
            href="/#works"
            className="text-ink dark:text-white hover:text-accent transition-colors"
          >
            Projects
          </Link>
          <Link
            href="/notes"
            className={`${
              pathname === "/notes" ? "text-accent font-normal" : "text-ink dark:text-white"
            } hover:text-accent transition-colors`}
          >
            Resources
          </Link>
          <Link
            href="/resume"
            className={`${
              pathname === "/resume" ? "text-accent font-normal" : "text-ink dark:text-white"
            } hover:text-accent transition-colors`}
          >
            Resume
          </Link>
          <div className="flex items-center gap-4 ml-2">
            <Link href="/#contact" className="btn shadow-sm">
              Contact me
            </Link>
          </div>
        </nav>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-3 relative z-50">
          <button
            className="p-2 text-ink dark:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 flex flex-col gap-1.5 items-end">
              <span
                className={`h-0.5 bg-current transition-all duration-300 ${
                  isMobileMenuOpen ? "w-6 rotate-45 translate-y-2" : "w-6"
                }`}
              ></span>
              <span
                className={`h-0.5 bg-current transition-all duration-300 ${
                  isMobileMenuOpen ? "opacity-0" : "w-4"
                }`}
              ></span>
              <span
                className={`h-0.5 bg-current transition-all duration-300 ${
                  isMobileMenuOpen ? "w-6 -rotate-45 -translate-y-2" : "w-5"
                }`}
              ></span>
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-paper flex flex-col justify-center items-center p-8 animate-in fade-in duration-200">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' opacity=\'0.12\'/%3E%3C/svg%3E")',
              opacity: 0.12,
            }}
          ></div>
          <div className="tape p-8 mb-8 transform -rotate-2 relative z-10">
            <h2 className="font-serif text-3xl font-bold">Menu</h2>
          </div>

          <nav className="flex flex-col items-center gap-6 font-hand text-4xl relative z-10">
            <Link
              onClick={() => setIsMobileMenuOpen(false)}
              href="/"
              className="text-ink hover:-translate-y-1 transition-transform rotate-1"
            >
              Home
            </Link>
            <Link
              onClick={() => setIsMobileMenuOpen(false)}
              href="/#about"
              className="text-ink hover:-translate-y-1 transition-transform -rotate-1"
            >
              About
            </Link>
            <Link
              onClick={() => setIsMobileMenuOpen(false)}
              href="/#works"
              className="text-ink hover:-translate-y-1 transition-transform rotate-1"
            >
              Projects
            </Link>
            <Link
              onClick={() => setIsMobileMenuOpen(false)}
              href="/notes"
              className="text-ink hover:-translate-y-1 transition-transform -rotate-2"
            >
              Resources
            </Link>
            <Link
              onClick={() => setIsMobileMenuOpen(false)}
              href="/resume"
              className="text-ink hover:-translate-y-1 transition-transform rotate-2"
            >
              Resume
            </Link>
          </nav>

          <div className="mt-12 relative z-10">
            <Link
              onClick={() => setIsMobileMenuOpen(false)}
              href="/#contact"
              className="btn shadow-md text-xl font-hand px-8 py-3 rotate-2"
            >
              Contact me ✨
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

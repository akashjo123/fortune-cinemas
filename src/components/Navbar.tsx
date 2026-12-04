"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandMark } from "./BrandMark";

const NAV_ITEMS = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Movies", href: "/movies" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isMoviesRoute = pathname === "/movies";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen || isMoviesRoute
          ? "bg-[#080808]/92 backdrop-blur-md border-b border-white/[0.08]"
          : "bg-gradient-to-b from-[#080808]/80 via-[#080808]/35 to-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-12">
        <BrandMark size="sm" href="/#home" />

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-10">
          {NAV_ITEMS.map((item) => {
            const isActive = item.href === "/movies" && isMoviesRoute;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative py-1 text-xs font-medium uppercase tracking-[0.22em] transition-colors duration-300 focus:outline-none focus-visible:text-[#C5A36A] ${
                  isActive
                    ? "text-[#F5F2EC]"
                    : "text-[#A19E95] hover:text-[#F5F2EC]"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-center bg-[#C5A36A] transition-transform duration-300 ease-out ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex md:hidden items-center justify-center p-2 text-[#F5F2EC] hover:text-[#C5A36A] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A36A]"
        >
          <span className="sr-only">Menu</span>
          <div className="flex w-5 flex-col gap-1.5">
            <span
              className={`h-px w-full bg-current transition-transform duration-300 ${
                menuOpen ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-full bg-current transition-transform duration-300 ${
                menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile navigation drawer */}
      <div
        id="mobile-navigation"
        className={`md:hidden overflow-hidden transition-all duration-400 ease-out ${
          menuOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile"
          className="flex flex-col gap-1 border-t border-white/[0.06] bg-[#080808]/95 px-6 py-5 sm:px-10"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.href === "/movies" && isMoviesRoute;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`py-2.5 text-xs font-medium uppercase tracking-[0.24em] transition-colors ${
                  isActive
                    ? "text-[#C5A36A]"
                    : "text-[#A19E95] hover:text-[#C5A36A]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

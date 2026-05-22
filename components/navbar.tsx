"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { title: "Home", href: "#home" },
  { title: "Location", href: "#location" },
  { title: "Reports", href: "#reports" },
  { title: "Analytics", href: "#analytics" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const isScrollingUp = currentScrollY < lastScrollY;
      const shouldShow = isScrollingUp || currentScrollY < 80;

      setVisible(shouldShow);
      setIsAtTop(currentScrollY < 20);
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transform-gpu border-b transition-all duration-500",
        visible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0",
        isAtTop
          ? "border-transparent bg-transparent py-5 sm:py-6"
          : "border-white/10 bg-[#070707]/80 py-3.5 backdrop-blur-xl"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left Side: Menu Trigger & Logo */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/10 md:hidden"
          >
            {menuOpen ? <X className="size-3.5" /> : <Menu className="size-3.5" />}
            Menu
          </button>

          {/* Logo Brand Image */}
          <Link href="#home" className="flex items-center group">
            <div className="relative h-16 w-46 transition-transform duration-300 group-hover:scale-[1.02]">
              <Image
                src="/Logo.png"
                alt="Bicharhinota Logo"
                fill
                className="object-contain object-left"
                priority
                sizes="144px"
              />
            </div>
          </Link>
        </div>

        {/* Center Links (Chevrons removed per request) */}
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="text-[14px] font-semibold text-white/80 transition duration-200 hover:text-white"
            >
              {item.title}
            </a>
          ))}
        </nav>

        {/* Right side items */}
        <div className="flex items-center gap-3.5">
          {/* Glass Insight Pill */}
          <span className="hidden rounded-full border border-white/10 bg-white/5 px-4.5 py-1.5 text-xs font-semibold text-white/95 backdrop-blur-md transition duration-200 hover:bg-white/10 cursor-pointer lg:inline-block">
            Insight
          </span>

          {/* Glass Search Circle */}
          <button
            type="button"
            aria-label="Search cases"
            className="hidden size-8.5 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/90 backdrop-blur-md transition duration-200 hover:bg-white/10 md:flex cursor-pointer"
          >
            <Search className="size-4" />
          </button>

          {/* Brand Red CTA button */}
          <Link
            href="#report"
            className="rounded-full bg-[#ff2d2d] px-5 py-2 text-xs font-bold text-white transition-all duration-300 hover:bg-[#e02424] hover:scale-105 active:scale-95 shadow-[0_4px_20px_-8px_rgba(255,45,45,0.5)] hover:shadow-[0_4px_25px_-4px_rgba(255,45,45,0.6)]"
          >
            Report a Case
          </Link>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={cn(
          "overflow-hidden border-t border-white/10 bg-[#070707]/98 transition-[max-height,opacity] duration-300 ease-in-out md:hidden",
          menuOpen ? "max-h-[280px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="space-y-1.5 px-4 py-4.5">
          {navItems.map((item) => (
            <a
              key={item.title}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
            >
              <span>{item.title}</span>
              <span className="text-white/20">→</span>
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

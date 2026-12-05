
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const links = [
    { title: "مقاصد", href: "/#destinations" },
    { title: "اقامتگاه‌ها", href: "/#Hotels" },
    { title: "تجربه‌ها", href: "/#experiences" },
    { title: "درباره ما", href: "/about" },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled || menuOpen
          ? "border-white/10 bg-gradient-to-l from-background/95 via-background/90 to-accent/15 shadow-md shadow-black/5 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6">
        {/* لوگو */}
        <Link
          href="/"
          aria-label="صفحه اصلی ویا"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center"
        >
          <Image
            src="/images/via-logo.png"
            alt="Via"
            width={150}
            height={80}
            priority
            className="h-20 w-28 object-contain sm:w-32"
          />
        </Link>

        {/* منوی دسکتاپ */}
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-slate-700 transition-colors duration-200 hover:text-teal-600"
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>

        {/* دکمه‌های سمت چپ */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-md shadow-black/5 transition-all duration-200 hover:scale-105 hover:bg-teal-50"
          >
            ورود
          </Link>

          {/* دکمه همبرگری موبایل */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="rounded-xl p-2 text-slate-800 transition hover:bg-white/60 md:hidden"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </nav>

      {/* منوی موبایل */}
      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full overflow-hidden border-b border-white/20 bg-white/95 shadow-lg backdrop-blur-xl transition-all duration-300 md:hidden ${
          menuOpen
            ? "max-h-80 opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col px-6 py-4">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-4 py-3 text-right text-sm font-medium text-slate-700 transition hover:bg-teal-50 hover:text-teal-600"
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}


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

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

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
          ? "border-[#D8BD83]/20 bg-[#263A53]/95 shadow-lg shadow-black/10 backdrop-blur-xl"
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
                className="relative text-sm font-medium text-[#F4EFE5]/90 transition-colors duration-200 hover:text-[#D8BD83]"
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
            className="rounded-full border border-[#D8BD83]/60 bg-[#D8BD83] px-5 py-2.5 text-sm font-semibold text-[#263A53] shadow-md shadow-black/10 transition-all duration-200 hover:scale-105 hover:bg-[#E5D1A5]"
          >
            ورود
          </Link>

          {/* منوی موبایل */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="rounded-xl border border-[#D8BD83]/20 p-2 text-[#F4EFE5] transition hover:bg-[#D8BD83]/15 md:hidden"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </nav>

      {/* منوی موبایل */}
      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full overflow-hidden border-b border-[#D8BD83]/20 bg-[#263A53]/[0.98] shadow-xl backdrop-blur-xl transition-all duration-300 md:hidden ${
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
                className="block rounded-xl px-4 py-3 text-right text-sm font-medium text-[#F4EFE5]/90 transition hover:bg-[#D8BD83]/10 hover:text-[#D8BD83]"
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


"use client";
import { useState } from "react";
import { Search, User, ShoppingCart, Menu, X } from "lucide-react";
import Link from "next/link";
import HeaderNav from "./header-nav";


export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/books", label: "Books" },
    { href: "/worlds", label: "Worlds" },
    { href: "/blog", label: "Blog" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="w-full border-b border-gray-200 bg-[#FFFFFF] text-[var(--text-color)] z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <div>
          <h1 className="font-serif text-3xl leading-6 tracking-wide">
            LAILA
          </h1>
          <h2 className="font-serif text-3xl tracking-wide">
            SANDLEEN
          </h2>
        </div>

        {/* Navigation */}
        <div className="hidden md:block">
          <HeaderNav />
        </div>

        {/* Right Icons + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-3">
            <Search className="h-5 w-5 cursor-pointer" />
            <User className="h-5 w-5 cursor-pointer" />
            <ShoppingCart className="h-5 w-5 cursor-pointer" />
          </div>

          <button
            className="md:hidden p-2 rounded hover:bg-gray-100"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((s) => !s)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

      </div>
      {/* Mobile menu panel */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-sm">
          <div className="mx-auto max-w-7xl px-6 py-4">
            <ul className="flex flex-col gap-4 font-serif uppercase">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block text-lg"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-center gap-4">
              <Search className="h-5 w-5 cursor-pointer" />
              <User className="h-5 w-5 cursor-pointer" />
              <ShoppingCart className="h-5 w-5 cursor-pointer" />
            </div>
          </div>
        </div>
      )}

    </header>
  );
}
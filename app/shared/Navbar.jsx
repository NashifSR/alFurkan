"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navbarItems = [
    { label: "পরিচিতি", href: "#about" },
    { label: "কার্যক্রম", href: "#programs" },
    { label: "শিক্ষকগণ", href: "#ustads" },
    { label: "মতামত", href: "#testimonials" },
    { label: "যোগাযোগ", href: "#contact" },
  ];

  const dashboardUrl = "https://learndeskams.netlify.app/login";

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
      <nav className="relative mx-auto flex h-[72px] max-w-7xl items-center justify-between rounded-2xl border border-amber-500/30 bg-emerald-950/90 px-4 shadow-xl shadow-emerald-950/20 backdrop-blur-xl sm:px-6">
        
        {/* BRAND / HOME */}
        <Link
          href="#hero"
          className="flex shrink-0 items-center gap-3 group"
          onClick={() => setIsOpen(false)}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-emerald-950 shadow-md border border-amber-200/60 transition-transform duration-200 group-hover:scale-105">
            <span className="text-xl font-extrabold">আ</span>
          </div>

          <div className="hidden sm:block">
            <p className="text-base font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-100">
              আল-ফুরকান ইসলামিয়া মাদ্রাসা
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-emerald-200/80 italic">
              “শৈশবেই ঈমান, আখলাকেই পরিচয়”
            </p>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-1 lg:flex">
          {navbarItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl px-4 py-2.5 text-sm font-medium text-emerald-100 transition-colors hover:bg-emerald-900/80 hover:text-amber-300"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* DESKTOP DASHBOARD BUTTON */}
        <Link
          href={dashboardUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full border border-amber-400/50 bg-gradient-to-r from-red-700 via-rose-700 to-red-600 px-5 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:from-red-600 hover:to-rose-600 hover:shadow-lg hover:-translate-y-0.5 lg:flex"
        >
          Dashboard
          <ArrowUpRight size={16} className="text-amber-200" />
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
          aria-expanded={isOpen}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/20 text-amber-300 transition-colors hover:bg-emerald-900 lg:hidden"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* MOBILE DROPDOWN */}
        {isOpen && (
          <div className="absolute left-0 right-0 top-[calc(100%+10px)] rounded-2xl border border-amber-500/30 bg-emerald-950/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden">
            {/* Mobile Brand Name */}
            <div className="mb-3 border-b border-emerald-800/80 pb-3 sm:hidden text-center">
              <p className="text-base font-bold text-amber-300">
                আল-ফুরকান ইসলামিয়া মাদ্রাসা
              </p>
              <p className="text-xs text-emerald-200/80 italic mt-0.5">
                “শৈশবেই ঈমান, আখলাকেই পরিচয়”
              </p>
            </div>

            <div className="flex flex-col gap-1">
              {navbarItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-emerald-100 transition-colors hover:bg-emerald-900 hover:text-amber-300"
                >
                  {item.label}
                </Link>
              ))}

              <div className="my-2 border-t border-emerald-800/80" />

              <Link
                href={dashboardUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full border border-amber-400/50 bg-gradient-to-r from-red-700 via-rose-700 to-red-600 px-4 py-3 text-sm font-bold text-white transition-colors hover:from-red-600 hover:to-rose-600"
              >
                Dashboard
                <ArrowUpRight size={16} className="text-amber-200" />
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
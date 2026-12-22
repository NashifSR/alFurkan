import React from "react";
import Link from "next/link";
import { Phone, MapPin, ArrowUpRight } from "lucide-react";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-16 overflow-hidden border-t-4 border-amber-500/40 bg-gradient-to-b from-emerald-950 via-emerald-950 to-black text-emerald-100">
      {/* Subtle Islamic geometric pattern overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-[url('/patterns/islamic-pattern.svg')] bg-repeat opacity-[0.03]"
        style={{ backgroundSize: "200px 200px" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3 md:items-start">
          {/* Brand & Tagline */}
          <div className="space-y-3 text-center md:text-left">
            <div className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-200/60 bg-gradient-to-br from-amber-400 to-amber-600 font-extrabold text-emerald-950 shadow">
                আ
              </div>
              <h2 className="bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-100 bg-clip-text text-lg font-extrabold text-transparent">
                আল-ফুরকান ইসলামিয়া মাদ্রাসা
              </h2>
            </div>
            <p className="text-sm italic text-amber-200/90">
              “শৈশবেই ঈমান, আখলাকেই পরিচয়”
            </p>
            <p className="text-xs leading-relaxed text-emerald-200/75">
              প্লে শ্রেণি হতে ৫ম শ্রেণি পর্যন্ত দ্বীনি তরবিয়ত ও আধুনিক শিক্ষার সমন্বয়ে গঠিত একটি আদর্শ শিক্ষাপ্রতিষ্ঠান।
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3 text-center">
            <h3 className="text-sm font-bold tracking-wider text-amber-300">
              দ্রুত লিংক
            </h3>
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-emerald-100/85">
              <li>
                <Link href="#about" className="transition-colors hover:text-amber-300">
                  পরিচিতি
                </Link>
              </li>
              <li>
                <Link href="#programs" className="transition-colors hover:text-amber-300">
                  কার্যক্রম
                </Link>
              </li>
              <li>
                <Link href="#ustads" className="transition-colors hover:text-amber-300">
                  শিক্ষকগণ
                </Link>
              </li>
              <li>
                <Link href="#testimonials" className="transition-colors hover:text-amber-300">
                  মতামত
                </Link>
              </li>
              <li>
                <Link href="#contact" className="transition-colors hover:text-amber-300">
                  যোগাযোগ
                </Link>
              </li>
              <li>
                <Link
                  href="https://learndeskams.netlify.app/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-amber-300 transition-colors hover:text-amber-200"
                >
                  Dashboard <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="space-y-2.5 text-center text-sm md:text-right">
            <h3 className="text-sm font-bold tracking-wider text-amber-300">
              যোগাযোগ ও ঠিকানা
            </h3>
            <div className="flex items-center justify-center gap-2 text-emerald-100/90 md:justify-end">
              <Phone className="h-4 w-4 shrink-0 text-amber-400" />
              <span>
                পরিচালক:{" "}
                <a href="tel:+8801768700709" className="hover:text-amber-300">
                  01768-700709
                </a>
                ,{" "}
                <a href="tel:+8801302937072" className="hover:text-amber-300">
                  01302-937072
                </a>
              </span>
            </div>
            <div className="flex items-center justify-center gap-2 text-emerald-200/80 md:justify-end">
              <MapPin className="h-4 w-4 shrink-0 text-amber-400" />
              <span>প্রফেসরপাড়া, লতিফপুর, মির্জাপুর, টাঙ্গাইল।</span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-emerald-800/70 pt-6 text-center text-xs text-emerald-200/70 sm:flex-row">
          <div>
            &copy; {year} আল-ফুরকান ইসলামিয়া মাদ্রাসা। সর্বস্বত্ব সংরক্ষিত।
          </div>
          <div>
            Built by{" "}
            <Link
              href="#"
              className="font-semibold text-amber-300 transition-colors hover:text-amber-200"
            >
              Ahmed Nashif
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
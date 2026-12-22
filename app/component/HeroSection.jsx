import React from "react";
import Link from "next/link";
import { Phone, MapPin, Calendar, BookOpen } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[90vh] md:min-h-screen w-full text-center gap-6 sm:gap-8 px-4 sm:px-6 md:px-12 overflow-hidden bg-gradient-to-b from-emerald-950 via-emerald-900 to-emerald-950 text-white rounded-b-3xl shadow-2xl border-b-4 border-amber-500/30">
      {/* Subtle Islamic geometric pattern overlay */}
      <div
        className="absolute inset-0 bg-[url('/patterns/islamic-pattern.svg')] bg-repeat opacity-[0.035] pointer-events-none mix-blend-overlay"
        style={{ backgroundSize: "220px 220px" }}
      />

      {/* Decorative Gold & Emerald Ambient Glows */}
      <div className="absolute top-0 left-1/2 w-[600px] h-[600px] bg-emerald-700 rounded-full opacity-20 -translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-amber-500 rounded-full opacity-[0.08] blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-emerald-600 rounded-full opacity-[0.05] blur-3xl pointer-events-none" />

      {/* Main Content Container */}
      <div className="relative z-10 flex flex-col items-center max-w-4xl mx-auto py-12 md:py-16">
        
        {/* Top Sacred Header */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-950/60 border border-amber-500/20 rounded-full text-amber-300 text-xs sm:text-sm font-medium tracking-wide mb-5 backdrop-blur-sm shadow-inner">
          ✨ বিস্মিল্লাহির রাহমানির রাহিম ✨
        </div>

        {/* Subtitle / Tagline */}
        <p className="text-amber-200 text-base sm:text-lg md:text-xl font-medium italic drop-shadow leading-relaxed mb-3">
          “শৈশবেই ঈমান, আখলাকেই পরিচয়”
        </p>

        {/* Main Institution Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-100 tracking-tight leading-tight md:leading-snug drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
          আল-ফুরকান ইসলামিয়া মাদ্রাসা
        </h1>

        {/* Key Educational Line */}
        <div className="inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-4 mt-5 px-5 py-2.5 bg-emerald-950/80 border border-amber-500/30 rounded-xl sm:rounded-full text-white text-sm sm:text-base md:text-lg font-semibold shadow-md">
          <span className="flex items-center gap-1.5 text-amber-300">
            <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" /> প্লে শ্রেণি হতে ৫ম শ্রেণি পর্যন্ত
          </span>
          <span className="hidden sm:inline text-amber-500/50">|</span>
          <span className="flex items-center gap-1.5 text-yellow-100">
            <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" /> পাঠদান শুরু জানুয়ারি থেকে
          </span>
        </div>

        {/* Description */}
        <p className="mt-6 text-emerald-100/90 max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed font-light">
          সুন্নাহ ও আধুনিক শিক্ষার সমন্বয়ে এক অনন্য দ্বীনি শিক্ষাপ্রতিষ্ঠান। 
          শিশুদের শৈশবেই খাঁটি ঈমানি চেতনা, উত্তম আখলাক ও প্রয়োজনীয় জীবনদক্ষতা 
          অর্জনে আমরা সার্বিক দিকনির্দেশনা ও যত্নশীল পাঠদান নিশ্চিত করছি।
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center items-center gap-4 mt-10 w-full">
          {/* Main Primary Call-to-Action (Crimson Red with Gold Accent) */}
          <Link
            href="tel:+8801768700709"
            className="group relative flex items-center gap-2.5 px-7 py-4 bg-gradient-to-r from-red-700 via-rose-700 to-red-600 hover:from-red-600 hover:to-rose-600 text-white text-base md:text-lg font-bold rounded-full transition-all duration-300 shadow-[0_4px_20px_rgba(185,28,28,0.4)] hover:shadow-[0_6px_24px_rgba(185,28,28,0.6)] hover:-translate-y-0.5 border border-amber-400/60"
          >
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
            </span>
            <Phone className="w-5 h-5 animate-pulse text-amber-200" />
            ভর্তি চলছে — আজই যোগাযোগ করুন
          </Link>

          {/* Secondary Details Button */}
          <Link
            href="#about"
            className="px-6 py-3.5 bg-emerald-900/60 hover:bg-emerald-800/80 text-amber-200 hover:text-white border border-amber-500/30 hover:border-amber-400 rounded-full font-semibold transition-all duration-200 text-sm sm:text-base backdrop-blur-sm"
          >
            আমাদের সম্পর্কে জানুন
          </Link>
        </div>

        {/* Contact Numbers & Location */}
        <div className="mt-10 pt-6 border-t border-emerald-800/60 w-full max-w-xl flex flex-col gap-3 text-xs sm:text-sm text-emerald-100/80">
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 font-medium">
            <span className="text-amber-300">পরিচালক:</span>
            <Link href="tel:+8801768700709" className="hover:text-amber-300 transition-colors flex items-center gap-1">
              📞 01768-700709
            </Link>
            <span className="hidden sm:inline text-emerald-800">•</span>
            <Link href="tel:+8801302937072" className="hover:text-amber-300 transition-colors flex items-center gap-1">
              📞 01302-937072
            </Link>
          </div>
          
          <div className="flex justify-center items-center gap-1.5 text-emerald-200/70">
            <MapPin className="w-3.5 h-3.5 text-amber-500" />
            <span>প্রফেসরপাড়া, লতিফপুর, মির্জাপুর, টাঙ্গাইল।</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
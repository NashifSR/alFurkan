import React from "react";
import { BookOpen, UserCheck, ShieldCheck, Star, Sparkles } from "lucide-react";

const WhyChooseUs = () => {
  const points = [
    {
      icon: <BookOpen className="w-7 h-7 text-amber-500" />,
      title: "সুষম পাঠ্যক্রম",
      description:
        "প্লে শ্রেণি হতে ৫ম শ্রেণি পর্যন্ত শিক্ষার্থীদের সামগ্রিক বিকাশের জন্য দ্বীনি শিক্ষার সাথে সাধারণ ও আধুনিক শিক্ষার সমন্বয়।",
    },
    {
      icon: <UserCheck className="w-7 h-7 text-amber-500" />,
      title: "যোগ্য ও অভিজ্ঞ শিক্ষক",
      description:
        "শিশুদের জ্ঞান, নৈতিক চরিত্র এবং আত্মবিশ্বাস লালন করার জন্য নিবেদিতপ্রাণ, স্নেহশীল ও যত্নশীল শিক্ষক মণ্ডলী।",
    },
    {
      icon: <ShieldCheck className="w-7 h-7 text-amber-500" />,
      title: "নিরাপদ ও আদর্শ পরিবেশ",
      description:
        "শিক্ষার্থীদের আনন্দের সাথে শেখার, বেড়ে ওঠার এবং সুশিক্ষায় শিক্ষিত হওয়ার জন্য একটি নিরাপদ, শান্তিপূর্ণ ও মনোরম স্থান।",
    },
    {
      icon: <Star className="w-7 h-7 text-amber-500" />,
      title: "আখলাক ও চরিত্র গঠন",
      description:
        "“শৈশবেই ঈমান, আখলাকেই পরিচয়” — পড়াশোনার পাশাপাশি আদব, শৃঙ্খলা এবং ইসলামী শিষ্টাচার অনুশীলনের উপর বিশেষ জোর।",
    },
  ];

  return (
    <section
      id="why-choose-us"
      className="relative py-20 px-4 sm:px-6 md:px-12 overflow-hidden bg-gradient-to-b from-white via-emerald-50/40 to-white"
    >
      {/* Subtle Islamic geometric pattern overlay */}
      <div
        className="absolute inset-0 bg-[url('/patterns/islamic-pattern.svg')] bg-repeat opacity-[0.02] pointer-events-none"
        style={{ backgroundSize: "200px 200px" }}
      />

      <div className="max-w-6xl mx-auto relative z-10 text-center">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto mb-14 space-y-3">
          <span className="inline-flex items-center gap-1.5 text-amber-600 text-xs sm:text-sm font-bold tracking-wider uppercase bg-amber-100 border border-amber-200 px-3.5 py-1.5 rounded-full">
            <Sparkles className="w-4 h-4" />
            আমাদের স্বাতন্ত্র্য
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-900 leading-tight">
            কেন আমাদের বেছে নেবেন
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            আল-ফুরকান ইসলামিয়া মাদ্রাসায় আমরা প্রতিটি শিক্ষার্থীর জন্য জ্ঞান, ইসলামী মূল্যবোধ এবং ব্যক্তিগত বিকাশের নিখুঁত ভারসাম্য প্রদানের চেষ্টা করি।
          </p>
        </div>

        {/* Points Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {points.map((point, index) => (
            <div
              key={index}
              className="group bg-white p-6 sm:p-7 rounded-3xl border border-emerald-100 shadow-sm hover:shadow-xl hover:border-amber-500/40 transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden"
            >
              {/* Top Gold Accent Bar */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-700 via-amber-400 to-emerald-700 opacity-70 group-hover:opacity-100 transition-opacity" />

              {/* Icon Wrapper */}
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center mb-5 group-hover:bg-emerald-900 transition-colors duration-300 shadow-inner">
                {point.icon}
              </div>

              <h3 className="text-lg font-bold text-emerald-950 mb-2.5 group-hover:text-emerald-800 transition-colors">
                {point.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
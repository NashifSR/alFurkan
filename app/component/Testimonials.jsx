import React from "react";
import { Quote, Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "শফিকুল ইসলাম",
      relation: "মুরুব্বি ও অভিভাবক",
      text: "আল-ফুরকান ইসলামিয়া মাদ্রাসা আমাদের এলাকার শিশুদের দ্বীনি ও শিক্ষাগত বিকাশে অনন্য অবদান রাখছে। শিক্ষকগণ অত্যন্ত যত্নশীল এবং আন্তরিক।",
    },
    {
      name: "মাহফুজুর রহমান",
      relation: "এলাকাবাসী ও সুধী",
      text: "মাদ্রাসার পরিবেশ অত্যন্ত শান্তিপূর্ণ এবং শিশুদের উত্তম চরিত্র গঠনের দিকে বিশেষ মনোযোগী। আমাদের এলাকার শিশুদের জন্য এটি একটি গুরুত্বপূর্ণ প্রতিষ্ঠান।",
    },
    {
      name: "সরফিকুল হক",
      relation: "অভিভাবক",
      text: "এখানে সহীহ কুরআন শিক্ষা, সাধারণ পাঠ্যক্রম ও নৈতিক শিক্ষা একসাথে শেখানো হয়। এটি শিশুদের সুন্দর ভবিষ্যতের জন্য প্রস্তুত করে তুলছে।",
    },
    {
      name: "আজিজুল হক",
      relation: "মুরুব্বি",
      text: "শিক্ষার্থীদের আত্মবিশ্বাস, আদব এবং ঈমানি চেতনা বৃদ্ধির প্রতি এই মাদ্রাসার দৃষ্টিভঙ্গি সত্যিই প্রশংসনীয়। আমাদের সন্তানদের জন্য এটি আশীর্বাদস্বরূপ।",
    },
  ];

  return (
    <section
      id="testimonials"
      className="relative py-20 px-4 sm:px-6 md:px-12 overflow-hidden bg-gradient-to-b from-white via-emerald-50/40 to-emerald-50/60"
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
            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            মতামত ও অনুভূতি
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-900 leading-tight">
            অভিভাবক ও সুধীজনের মতামত
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            আল-ফুরকান ইসলামিয়া মাদ্রাসা সম্পর্কে সম্মানিত অভিভাবক ও এলাকার মুরুব্বিদের কিছু মূল্যবান মন্তব্য।
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="group bg-white p-6 rounded-3xl border border-emerald-100 shadow-sm hover:shadow-xl hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between text-left relative overflow-hidden"
            >
              {/* Top Gold Accent Bar */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-700 via-amber-400 to-emerald-700 opacity-80 group-hover:opacity-100 transition-opacity" />

              <div>
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 flex items-center justify-center mb-4 group-hover:bg-emerald-900 transition-colors duration-300">
                  <Quote className="w-5 h-5 text-amber-500" />
                </div>
                <p className="text-gray-700 text-sm leading-relaxed italic">
                  “{t.text}”
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-emerald-50 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-800 to-emerald-950 text-amber-300 font-bold text-sm flex items-center justify-center shrink-0 border border-amber-500/30">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-emerald-950 leading-tight">
                    {t.name}
                  </h3>
                  <p className="text-xs text-amber-600 font-medium mt-0.5">
                    {t.relation}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
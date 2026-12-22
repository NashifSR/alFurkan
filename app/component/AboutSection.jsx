import React from "react";
import { BookOpen, Award, CheckCircle, Heart } from "lucide-react";

const AboutSection = () => {
  return (
    <section
      id="about"
      className="relative py-16 md:py-24 px-4 sm:px-6 md:px-12 lg:px-20 overflow-hidden bg-gradient-to-b from-emerald-50/50 via-white to-emerald-50/30"
    >
      {/* Background Decorative Elements */}
      <div
        className="absolute inset-0 bg-[url('/patterns/islamic-pattern.svg')] bg-repeat opacity-[0.02] pointer-events-none"
        style={{ backgroundSize: "200px 200px" }}
      />
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-emerald-100 rounded-full opacity-30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-amber-100 rounded-full opacity-30 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
        
        {/* Left: Decorative Arch Frame Image & Badges */}
        <div className="w-full lg:w-1/2 flex justify-center relative">
          <div className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-[4/5] sm:aspect-square md:aspect-[4/5]">
            {/* Background Decorative Gold Arch Border */}
            <div className="absolute -inset-2.5 rounded-[2.5rem] border-2 border-amber-500/20 pointer-events-none" />
            <div className="absolute -inset-1 rounded-[2.5rem] border border-amber-500/40 pointer-events-none" />
            
            {/* Image Container with Islamic Arch / Dome styling */}
            <div className="relative w-full h-full rounded-[2.2rem] overflow-hidden border-4 border-emerald-800 shadow-2xl bg-emerald-950">
              <img
                src="/madrasa.png" // referenced from public folder
                alt="আল-ফুরকান ইসলামিয়া মাদ্রাসার শিক্ষার্থীরা"
                className="object-cover w-full h-full transition-transform duration-700 hover:scale-105"
              />
              {/* Subtle dark gradient overlay at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Float Badge 1: Heritage/Identity */}
            <div className="absolute -top-3 -left-3 bg-gradient-to-r from-amber-500 to-amber-600 text-emerald-950 px-4 py-2 rounded-2xl shadow-lg border border-amber-300 font-bold text-xs sm:text-sm flex items-center gap-1.5 animate-bounce-slow">
              <Award className="w-4 h-4 text-emerald-950" />
              <span>দ্বীনি ও আধুনিক শিক্ষা</span>
            </div>

            {/* Float Badge 2: Key statement */}
            <div className="absolute -bottom-4 -right-2 sm:right-2 bg-emerald-800 text-white border border-amber-500/40 px-5 py-3 rounded-2xl shadow-xl text-xs sm:text-sm">
              <div className="font-semibold text-amber-300">প্লে শ্রেণি হতে ৫ম শ্রেণি</div>
              <div className="text-[11px] text-emerald-100">পাঠদান শুরু জানুয়ারি থেকে</div>
            </div>
          </div>
        </div>

        {/* Right: Content & Information */}
        <div className="w-full lg:w-1/2 space-y-6 text-center lg:text-left">
          <div className="space-y-2">
            <span className="text-amber-600 text-xs sm:text-sm font-bold tracking-wider uppercase bg-amber-100/70 border border-amber-200 px-3 py-1 rounded-full inline-block">
              পরিচিতি ও লক্ষ্য
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-4xl font-extrabold text-emerald-900 leading-tight">
              আমাদের মাদ্রাসা সম্পর্কে
            </h2>
            <p className="text-amber-600 font-medium italic text-sm sm:text-base">
              “শৈশবেই ঈমান, আখলাকেই পরিচয়”
            </p>
          </div>

          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed">
            <p>
              <strong className="text-emerald-800 font-bold text-lg block mb-2">
                আল-ফুরকান ইসলামিয়া মাদ্রাসা
              </strong> 
              একটি আদর্শ দ্বীনি শিক্ষাপ্রতিষ্ঠান, যেখানে শিশুদের নৈতিক চরিত্র গঠন ও সুশিক্ষায় শিক্ষিত করে গড়ে তোলা হয়। আমাদের লক্ষ্য হলো শিক্ষার্থীদের মধ্যে শৈশবেই ইসলামের মহান আদর্শ, খাঁটি ঈমান ও উন্নত আখলাকের বিকাশ ঘটানো, যাতে তারা দুনিয়া ও আখিরাতে সফল হতে পারে।
            </p>

            <p className="text-gray-600">
              আমরা এমন একটি আন্তরিক ও মনোরম পরিবেশ নিশ্চিত করি যেখানে পবিত্র কুরআনের প্রাথমিক শিক্ষা, ইসলামিয়াত ও সুন্নাহর অনুশীলনের পাশাপাশি আধুনিক পাঠ্যক্রমের (বাংলা, ইংরেজি, গণিত ও বিজ্ঞান) সমন্বয় ঘটানো হয়েছে। সঠিক তদারকি, শৃঙ্খলা ও মানবিক গুণাবলির বিকাশই আমাদের শিক্ষার প্রধান ভিত্তি।
            </p>
          </div>

          {/* Quick Highlight Points */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 text-left max-w-md mx-auto lg:mx-0">
            {[
              "সহজ ও শিশুতোষ কুরআন ও সুন্নাহ শিক্ষা",
              "প্লে হতে ৫ম শ্রেণি পর্যন্ত পূর্ণাঙ্গ পাঠ্যক্রম",
              "দক্ষ, স্নেহশীল ও অভিজ্ঞ শিক্ষক মণ্ডলী",
              "নৈতিক চরিত্র গঠন ও আদর্শ জীবনচর্চা",
            ].map((point, index) => (
              <div key={index} className="flex items-center gap-2.5 text-sm font-medium text-emerald-900">
                <CheckCircle className="w-4 h-4 text-amber-500 shrink-0" />
                <span>{point}</span>
              </div>
            ))}
          </div>

          {/* Call to Action Button */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <a
              href="#programs"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-full font-bold transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              <BookOpen className="w-4 h-4" />
              আমাদের শিক্ষাক্রম দেখুন
            </a>
            
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-transparent border border-emerald-700 hover:bg-emerald-50 text-emerald-800 rounded-full font-semibold transition-all duration-200"
            >
              <Heart className="w-4 h-4 text-amber-500" />
              যোগাযোগ ও ভর্তি তথ্য
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
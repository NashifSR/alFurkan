import React from "react";
import { BookOpen, GraduationCap, HeartHandshake, Laptop, Phone, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const OfferSection = () => {
  const offers = [
    {
      icon: <BookOpen className="w-8 h-8 text-amber-500" />,
      tag: "কুরআন ও তাজবিদ",
      title: "সহীহ কুরআন ও নূরানী শিক্ষা",
      description:
        "শিশুদের শৈশবেই বিশুদ্ধ উচ্চারণে পবিত্র কুরআন তিলাওয়াত, তাজবিদ, মাসনুন দোয়া ও ইসলামের বুনিয়াদি আকিদা-আমল শিক্ষা দেওয়া হয়।",
      benefits: ["সহীহ নূরানী কায়দা ও আমপারা", "মাসনুন দোয়া ও দৈনন্দিন সুন্নাত", "ছোট সূরা মুখস্থকরণ"],
    },
    {
      icon: <GraduationCap className="w-8 h-8 text-amber-500" />,
      tag: "প্রাথমিক স্তর",
      title: "প্লে শ্রেণি হতে ৫ম শ্রেণি পর্যন্ত পাঠদান",
      description:
        "ইসলামী মূল্যবোধের পাশাপাশি সরকারি প্রাথমিক শিক্ষা বোর্ডের সিলেবাস অনুযায়ী বাংলা, ইংরেজি, গণিত ও সমাজ-বিজ্ঞান সমন্বিত আধুনিক শিক্ষা।",
      benefits: ["প্লে থেকে ৫ম শ্রেণি পর্যন্ত", "সৃজনশীল ও সহজ পাঠদান পদ্ধতি", "বার্ষিক মূল্যায়ন ও বৃত্তি প্রস্তুতি"],
    },
    {
      icon: <HeartHandshake className="w-8 h-8 text-amber-500" />,
      tag: "আখলাক ও তরবিয়ত",
      title: "নৈতিক চরিত্র ও আদর্শ গঠন",
      description:
        "“শৈশবেই ঈমান, আখলাকেই পরিচয়” — শিশুদের মাঝে আদব, শৃঙ্খলা, গুরুজনদের শ্রদ্ধা ও ইসলামি শিষ্টাচার লালন-পালনের বিশেষ যত্ন।",
      benefits: ["ব্যবহারিক শিষ্টাচার ও আদব", "নিয়মিত নামাজ ও নৈতিক তরবিয়ত", "পরিচ্ছন্নতা ও স্বাস্থ্য সচেতনতা"],
    },
    {
      icon: <Laptop className="w-8 h-8 text-amber-500" />,
      tag: "আধুনিক শিক্ষা",
      title: "ডিজিটাল ও মাল্টিমিডিয়া ভিত্তিক ক্লাস",
      description:
        "অডিও-ভিজ্যুয়াল ও মাল্টিমিডিয়া প্রজেক্টরের মাধ্যমে শিশুদের আনন্দঘন পরিবেশে ছড়া, বর্ণমালা ও আধুনিক সাধারণ জ্ঞান শিক্ষা।",
      benefits: ["ভিজ্যুয়াল লার্নিং ও প্রজেক্টর ক্লাস", "মৌলিক কম্পিউটার পরিচিতি", "মেধা ও মানসিক বিকাশমূলক কার্যক্রম"],
    },
  ];

  return (
    <section id="programs" className="relative py-20 w-full bg-gradient-to-b from-white via-emerald-50/40 to-white overflow-hidden">
      {/* Decorative background elements */}
      <div
        className="absolute inset-0 bg-[url('/patterns/islamic-pattern.svg')] bg-repeat opacity-[0.015] pointer-events-none"
        style={{ backgroundSize: "180px 180px" }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="text-amber-600 text-xs sm:text-sm font-bold tracking-wider uppercase bg-amber-100 border border-amber-200 px-3.5 py-1.5 rounded-full inline-block">
            আমাদের বৈশিষ্ট্য ও পাঠদান
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-emerald-900 leading-tight">
            আমরা যা প্রদান করি
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            শিশুদের দুনিয়া ও আখিরাতের সাফল্যের পথ সুগম করতে আমরা দ্বীনি তরবিয়ত ও সাধারণ আধুনিক শিক্ষার এক সুষম সমন্বয় নিশ্চিত করি।
          </p>
        </div>

        {/* Offer Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-14">
          {offers.map((offer, index) => (
            <div
              key={index}
              className="group bg-white p-6 sm:p-8 rounded-2xl border border-emerald-100 shadow-sm hover:shadow-xl hover:border-amber-500/30 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="p-3 bg-emerald-50 rounded-2xl group-hover:bg-emerald-900 group-hover:text-white transition-colors duration-300">
                    {offer.icon}
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 bg-amber-50 text-amber-700 rounded-full border border-amber-200/60">
                    {offer.tag}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-emerald-950 mb-3 group-hover:text-emerald-900 transition-colors">
                  {offer.title}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-5">
                  {offer.description}
                </p>
              </div>

              {/* Bullet Points */}
              <div className="border-t border-emerald-50 pt-4 space-y-2">
                {offer.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs sm:text-sm text-emerald-900/80 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic CTA Banner */}
        <div className="bg-gradient-to-r from-emerald-950 to-emerald-900 border border-amber-500/30 text-white rounded-3xl p-6 sm:p-8 md:p-10 text-center relative overflow-hidden shadow-xl max-w-4xl mx-auto">
          <div className="absolute inset-0 bg-[url('/patterns/islamic-pattern.svg')] bg-repeat opacity-[0.03] pointer-events-none" />
          
          <div className="relative z-10 flex flex-col items-center space-y-4">
            <h4 className="text-amber-300 font-medium text-sm sm:text-base uppercase tracking-wider">
              ভর্তি সেশন — আজই যোগাযোগ করুন
            </h4>
            <p className="text-xl sm:text-2xl font-bold text-white">
              প্লে শ্রেণি হতে ৫ম শ্রেণি পর্যন্ত নতুন ভর্তি চলছে!
            </p>
            <p className="text-emerald-200/80 text-xs sm:text-sm max-w-lg">
              আপনার সন্তানকে দ্বীনি পরিবেশ ও মানসম্মত আধুনিক শিক্ষায় গড়ে তুলতে আজই যোগাযোগ করুন অথবা মাদ্রাসায় সরাসরি সাক্ষাৎ করুন।
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-4 w-full justify-center items-center">
              <Link
                href="tel:+8801768700709"
                className="flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-bold rounded-full transition-all duration-200 shadow-md hover:scale-[1.02] border border-amber-400/40 w-full sm:w-auto"
              >
                <Phone className="w-5 h-5 text-amber-200" />
                ০১৭৬৮-৭০০৭০৯
              </Link>
              <Link
                href="tel:+8801302937072"
                className="flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-800 hover:bg-emerald-700 text-amber-200 hover:text-white border border-amber-500/40 font-bold rounded-full transition-all duration-200 w-full sm:w-auto"
              >
                <Phone className="w-4 h-4" />
                ০১৩০২-৯৩৭০৭২
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default OfferSection;
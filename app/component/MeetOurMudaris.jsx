import React from "react";
import { GraduationCap } from "lucide-react";

const MeetOurMudaris = () => {
  const teachers = [
    {
      name: "মাওলানা সাইফুল্লাহ হাসান",
      role: "কুরআন ও তাজবিদ শিক্ষক",
      photo: "/teachers/saifullah.jpg",
      bio: "সহীহ কুরআন তিলাওয়াত, নূরানী কায়দা ও তাজবিদে অভিজ্ঞ। স্নেহ ও আন্তরিকতার সাথে শিশুদের দ্বীনের বুনিয়াদি শিক্ষা প্রদান করেন।",
    },
    {
      name: "মাওলানা নূরুল আলম",
      role: "ইসলামিয়াত ও আখলাক প্রশিক্ষক",
      photo: "/teachers/nurul.jpg",
      bio: "সহজ ও ব্যবহারিক উদাহরণের মাধ্যমে শিক্ষার্থীদের মাসনুন দোয়া, সুন্নাত এবং উত্তম চরিত্র গঠনে নিবেদিতপ্রাণ।",
    },
    {
      name: "ওস্তাদ কামরুল হাসান",
      role: "আরবি ভাষা ও প্রাথমিক শিক্ষা শিক্ষক",
      photo: "/teachers/kamrul.jpg",
      bio: "শিশুদের সহজ উপায়ে আরবি বর্ণমালা ও ভাষা শেখাতে এবং পড়াশোনায় আগ্রহী করে তুলতে যত্নশীল ও অভিজ্ঞ।",
    },
    {
      name: "ওস্তাদ ফরিদ উদ্দিন",
      role: "সাধারণ শিক্ষা ও ডিজিটাল প্রশিক্ষক",
      photo: "/teachers/farid.jpg",
      bio: "বাংলা, ইংরেজি ও গণিতের পাশাপাশি মাল্টিমিডিয়া ও ডিজিটাল মাধ্যমে আনন্দঘন পরিবেশে আধুনিক পাঠদান নিশ্চিত করেন।",
    },
  ];

  return (
    <section
      id="ustads"
      className="relative py-20 px-4 sm:px-6 md:px-12 overflow-hidden bg-gradient-to-b from-emerald-50/30 via-white to-emerald-50/50"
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
            <GraduationCap className="w-4 h-4" />
            দক্ষ ও অভিজ্ঞ শিক্ষক মণ্ডলী
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-900 leading-tight">
            আমাদের শিক্ষকদের সাথে পরিচিত হোন
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            আমাদের যোগ্য, স্নেহশীল ও উচ্চশিক্ষিত শিক্ষকগণ আপনার সন্তানদের জন্য দ্বীনি ও আধুনিক শিক্ষার সর্বোত্তম পরিবেশ নিশ্চিত করতে প্রতিশ্রুতিবদ্ধ।
          </p>
        </div>

        {/* Teachers Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {teachers.map((teacher, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl border border-emerald-100 shadow-sm hover:shadow-xl hover:border-amber-500/40 transition-all duration-300 overflow-hidden flex flex-col"
            >
              {/* Image Container */}
              <div className="relative h-60 w-full overflow-hidden bg-emerald-950">
                <img
                  src={teacher.photo}
                  alt={teacher.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                {/* Subtle bottom gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/70 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              </div>

              {/* Gold Accent Line */}
              <div className="h-1 w-full bg-gradient-to-r from-amber-300 via-amber-500 to-amber-300" />

              {/* Info Content */}
              <div className="p-6 flex flex-col flex-grow text-center">
                <h3 className="text-lg font-bold text-emerald-950 mb-1 group-hover:text-emerald-800 transition-colors">
                  {teacher.name}
                </h3>
                <p className="text-xs font-semibold text-amber-600 bg-amber-50 border border-amber-200/60 px-3 py-1 rounded-full inline-block mx-auto mb-3">
                  {teacher.role}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed mt-auto">
                  {teacher.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MeetOurMudaris;
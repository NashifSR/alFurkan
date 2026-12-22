import React from "react";
import { Phone, MapPin, MessageCircle, Send } from "lucide-react";

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="relative py-20 px-4 sm:px-6 md:px-12 overflow-hidden bg-gradient-to-b from-white via-emerald-50/40 to-emerald-950/5"
    >
      {/* Subtle Islamic geometric pattern overlay */}
      <div
        className="absolute inset-0 bg-[url('/patterns/islamic-pattern.svg')] bg-repeat opacity-[0.02] pointer-events-none"
        style={{ backgroundSize: "200px 200px" }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="text-amber-600 text-xs sm:text-sm font-bold tracking-wider uppercase bg-amber-100 border border-amber-200 px-3.5 py-1.5 rounded-full inline-block">
            ভর্তি ও তথ্য কেন্দ্র
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-900">
            যোগাযোগ এবং অবস্থান
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            আপনার কি কোনো প্রশ্ন আছে অথবা আপনার সন্তানকে ভর্তি করতে চান? ফোন, হোয়াটসঅ্যাপ অথবা নিচের যোগাযোগ ফর্মের মাধ্যমে আজই আমাদের সাথে যোগাযোগ করুন।
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          {/* Contact Form */}
          <form className="bg-white p-6 sm:p-8 rounded-3xl shadow-lg border border-emerald-100 space-y-5">
            <h3 className="text-xl font-bold text-emerald-950 mb-2">
              সরাসরি বার্তা পাঠান
            </h3>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                আপনার নাম
              </label>
              <input
                type="text"
                required
                placeholder="সম্পূর্ণ নাম লিখুন"
                className="w-full p-3.5 rounded-xl border border-emerald-200/80 bg-emerald-50/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                ফোন নম্বর
              </label>
              <input
                type="tel"
                required
                placeholder="যেমন: 017XX-XXXXXX"
                className="w-full p-3.5 rounded-xl border border-emerald-200/80 bg-emerald-50/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                বার্তা / প্রশ্ন
              </label>
              <textarea
                required
                placeholder="ভর্তি বা অন্য কোনো বিষয়ে আপনার প্রশ্নটি লিখুন..."
                rows={4}
                className="w-full p-3.5 rounded-xl border border-emerald-200/80 bg-emerald-50/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-red-700 via-rose-700 to-red-600 hover:from-red-600 hover:to-rose-600 text-white rounded-full font-bold transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 border border-amber-400/50 cursor-pointer"
            >
              <Send className="w-4 h-4 text-amber-200" />
              বার্তা পাঠান
            </button>
          </form>

          {/* Contact Info & Map */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-emerald-950 to-emerald-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl border border-amber-500/30 space-y-5">
              <h3 className="text-xl font-bold text-amber-300 border-b border-emerald-800 pb-3">
                পরিচালকের সাথে যোগাযোগ
              </h3>

              {/* Phone Numbers */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-emerald-800/80 rounded-2xl border border-amber-500/30 shrink-0">
                  <Phone className="w-5 h-5 text-amber-400" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-emerald-200/80 font-medium">
                    সরাসরি ফোন করুন
                  </p>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 font-bold text-lg">
                    <a
                      href="tel:+8801768700709"
                      className="hover:text-amber-300 transition-colors"
                    >
                      01768-700709
                    </a>
                    <span className="hidden sm:inline text-amber-500/50">|</span>
                    <a
                      href="tel:+8801302937072"
                      className="hover:text-amber-300 transition-colors"
                    >
                      01302-937072
                    </a>
                  </div>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-emerald-800/80 rounded-2xl border border-amber-500/30 shrink-0">
                  <MessageCircle className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <p className="text-xs text-emerald-200/80 font-medium">
                    হোয়াটসঅ্যাপে বার্তা দিন
                  </p>
                  <a
                    href="https://wa.me/8801768700709"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-white hover:text-amber-300 transition-colors"
                  >
                    WhatsApp Chat (01768-700709)
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-emerald-800/80 rounded-2xl border border-amber-500/30 shrink-0">
                  <MapPin className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <p className="text-xs text-emerald-200/80 font-medium">
                    মাদ্রাসার ঠিকানা
                  </p>
                  <p className="text-sm sm:text-base text-emerald-50 leading-relaxed font-medium">
                    আল-ফুরকান ইসলামিয়া মাদ্রাসা
                    <br />
                    প্রফেসরপাড়া, লতিফপুর, মির্জাপুর, টাঙ্গাইল।
                  </p>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="rounded-3xl overflow-hidden shadow-lg border-2 border-emerald-800/20 bg-white p-1.5">
              <iframe
                title="আল-ফুরকান ইসলামিয়া মাদ্রাসার অবস্থান"
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d183.73559979267574!2d90.14666616657153!3d24.118333099937786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sbd!4v1762233134392!5m2!1sen!2sbd"
                width="100%"
                height="240"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="border-0 rounded-2xl"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
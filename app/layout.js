// app/layout.js
import "./globals.css";
import Footer from "./shared/Footer";
import Navbar from "./shared/Navbar";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata = {
  title: "আল-ফুরকান ইসলামিয়া মাদ্রাসা | শৈশবেই ঈমান, আখলাকেই পরিচয়",
  description:
    "প্লে শ্রেণি হতে ৫ম শ্রেণি পর্যন্ত দ্বীনি তরবিয়ত ও আধুনিক শিক্ষার সমন্বয়ে গঠিত আদর্শ শিক্ষাপ্রতিষ্ঠান। প্রফেসরপাড়া, লতিফপুর, মির্জাপুর, টাঙ্গাইল।",
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn" className="scroll-smooth">
      <body className="flex min-h-screen flex-col bg-gradient-to-b from-emerald-50/50 via-white to-emerald-50/40 font-sans text-gray-900 antialiased">
        <Navbar />

        <main className="flex-grow">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
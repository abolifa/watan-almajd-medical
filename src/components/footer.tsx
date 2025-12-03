import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative w-full bg-[#0d0d10] text-white py-24 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-linear-to-b from-[#16161a] via-[#121215] to-[#0d0d10] opacity-95" />

      {/* Rose glow accents */}
      <div className="absolute top-[35%] right-[-15%] w-[420px] h-[420px] bg-rose-500/20 blur-[180px] rounded-full"></div>
      <div className="absolute bottom-[10%] left-[-15%] w-[460px] h-[460px] bg-[#ff7a9e]/15 blur-[180px] rounded-full"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-14">
        {/* 1 — Brand */}
        <div className="space-y-6">
          <img
            src="/meta/logo.png"
            width={200}
            height={200}
            alt="Watan AlMajd"
            className="opacity-95"
          />
        </div>

        {/* 2 — Quick Links (RTL) */}
        <div className="space-y-6 text-right">
          <h4 className="text-xl font-bold text-white">روابط سريعة</h4>
          <ul className="space-y-3 text-neutral-300 text-sm">
            <li>
              <a
                href="#hero"
                className="hover:text-rose-400 transition hover:underline"
              >
                الرئيسية
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="hover:text-rose-400 transition hover:underline"
              >
                من نحن
              </a>
            </li>
            <li>
              <a
                href="#services"
                className="hover:text-rose-400 transition hover:underline"
              >
                خدماتنا
              </a>
            </li>
            <li>
              <a
                href="#why-us"
                className="hover:text-rose-400 transition hover:underline"
              >
                لماذا نحن؟
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="hover:text-rose-400 transition hover:underline"
              >
                تواصل معنا
              </a>
            </li>
          </ul>
        </div>

        {/* 3 — Contact Info */}
        <div className="space-y-6 text-right">
          <h4 className="text-xl font-bold text-white">معلومات التواصل</h4>

          <div className="space-y-5 text-lg text-neutral-300">
            <div className="flex items-center justify-start gap-3">
              <Phone className="w-5 h-5 text-rose-400" />
              <a
                dir="ltr"
                href="tel:+218912186060"
                className="hover:text-rose-400 transition"
              >
                +218 91 218 6060
              </a>
            </div>

            <div className="flex items-center justify-start gap-3">
              <Mail className="w-5 h-5 text-rose-400" />
              <a
                href="mailto:info@watanalmajdmed.com.ly"
                className="hover:text-rose-400 transition"
              >
                info@watanalmajdmed.com.ly
              </a>
            </div>

            <div className="flex items-center justify-start gap-3">
              <MapPin className="w-5 h-5 text-rose-400" />
              <p>كرزاز – مصراته | ليبيا</p>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="relative z-10 mt-20 mb-6 w-full h-px bg-white/10"></div>

      {/* Bottom Row */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-center text-neutral-400 text-sm">
        <p>© {new Date().getFullYear()} وطن المجد — جميع الحقوق محفوظة.</p>
      </div>
    </footer>
  );
}

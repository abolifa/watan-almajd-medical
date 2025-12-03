"use client";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import { useState } from "react";

export default function ContactWatanAlMajd() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setSent(false);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    formData.append("to", "info@watanalmajdmed.com.ly");

    try {
      const response = await fetch("https://relay.eratech.com.ly/send", {
        method: "POST",
        body: formData,
      });

      const text = await response.text();

      if (text.includes("OK")) {
        setSent(true);
        form.reset();
      } else {
        setError("⚠ حدث خطأ أثناء الإرسال");
      }
    } catch {
      setError("⚠ فشل الاتصال بالخادم");
    }

    setLoading(false);
  };

  return (
    <section
      id="contact"
      className="relative w-full py-32 bg-[#fff6f8] text-neutral-900 overflow-hidden"
    >
      {/* Soft mother-baby glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(255,200,210,0.35),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(255,180,200,0.25),transparent_80%)]" />

      {/* Sun ray stripes */}
      <div
        className="absolute inset-0 opacity-[0.18] pointer-events-none"
        style={{
          background: `
            repeating-linear-gradient(
              75deg,
              rgba(255,255,255,0.5) 0px,
              rgba(255,255,255,0.05) 140px,
              transparent 220px
            )
          `,
          transform: "skewY(-4deg)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-8">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl leading-relaxed font-extrabold bg-linear-to-b from-rose-500 to-rose-300 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(255,150,170,0.25)]">
            تواصل معنا
          </h2>
          <p className="text-neutral-700 text-xl mt-6 max-w-2xl mx-auto leading-[1.9]">
            في <span className="font-bold text-rose-600">وطن المجد</span> نرحّب
            بتواصلكم معنا — للاستفسارات، التعاون، أو طلبات التوريد. نسعد بخدمتكم
            دائمًا.
          </p>
        </motion.div>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          {/* CONTACT DETAILS */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="bg-white/60 border border-white/80 rounded-3xl backdrop-blur-xl p-10 space-y-10 shadow-[0_0_45px_rgba(255,200,220,0.35)]"
          >
            <div className="flex gap-5 items-start">
              <Phone className="w-7 h-7 text-rose-500 shrink-0" />
              <div>
                <h4 className="text-xl font-bold mb-2 text-neutral-900">
                  الهاتف
                </h4>
                <a
                  href="tel:+218912186060"
                  dir="ltr"
                  className="text-neutral-700 hover:text-rose-500 transition underline"
                >
                  +218 91 218 6060
                </a>
              </div>
            </div>

            <div className="flex gap-5 items-start">
              <Mail className="w-7 h-7 text-rose-500 shrink-0" />
              <div>
                <h4 className="text-xl font-bold mb-2 text-neutral-900">
                  البريد الإلكتروني
                </h4>
                <a
                  href="mailto:info@watanalmajdmed.com.ly"
                  className="text-neutral-700 hover:text-rose-500 transition underline"
                >
                  info@watanalmajdmed.com.ly
                </a>
              </div>
            </div>

            <div className="flex gap-5 items-start">
              <MapPin className="w-7 h-7 text-rose-500 shrink-0" />
              <div>
                <h4 className="text-xl font-bold mb-2 text-neutral-900">
                  العنوان
                </h4>
                <p className="text-neutral-700">كرزاز - مصراته | ليبيا</p>
              </div>
            </div>

            {/* MAP */}
            <div className="rounded-2xl overflow-hidden h-[300px] border border-white shadow-inner">
              <iframe
                src="https://maps.google.com/maps?q=32.34065861238693,15.094341084654713&z=15&output=embed"
                className="w-full h-full"
                loading="lazy"
              ></iframe>
            </div>
          </motion.div>

          {/* FORM */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="bg-white/60 border border-white/80 rounded-3xl backdrop-blur-xl p-10 flex flex-col gap-6 shadow-[0_0_50px_rgba(255,180,200,0.45)]"
          >
            <input
              name="name"
              placeholder="الاسم بالكامل"
              required
              className="p-4 rounded-xl bg-white/50 border border-rose-200 focus:ring-2 focus:ring-rose-400 outline-none"
            />

            <input
              name="email"
              type="email"
              placeholder="البريد الإلكتروني"
              required
              className="p-4 rounded-xl bg-white/50 border border-rose-200 focus:ring-2 focus:ring-rose-400 outline-none"
            />

            <input
              name="phone"
              placeholder="رقم الهاتف"
              className="p-4 rounded-xl bg-white/50 border border-rose-200 focus:ring-2 focus:ring-rose-400 outline-none"
            />

            <input
              name="subject"
              placeholder="الموضوع"
              className="p-4 rounded-xl bg-white/50 border border-rose-200 focus:ring-2 focus:ring-rose-400 outline-none"
            />

            <textarea
              name="message"
              rows={6}
              placeholder="اكتب رسالتك..."
              required
              className="p-4 rounded-xl bg-white/50 border border-rose-200 focus:ring-2 focus:ring-rose-400 outline-none"
            />

            {sent && (
              <p className="text-green-600 text-sm text-center">
                ✓ تم إرسال الرسالة بنجاح
              </p>
            )}
            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="py-4 rounded-xl bg-rose-500 hover:bg-rose-600 transition text-white font-bold text-lg disabled:opacity-50"
            >
              {loading ? "جارٍ الإرسال..." : "إرسال الرسالة"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

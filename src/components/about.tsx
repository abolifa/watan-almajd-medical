import { motion } from "framer-motion";

const AboutUs = () => {
  return (
    <section
      id="about"
      className="relative w-full min-h-dvh overflow-hidden flex items-center bg-[#fff9f8]"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 1.05, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.3 }}
          className="relative flex justify-center"
        >
          <img
            src="/elements/baby-full.png"
            className="w-[80%] md:w-full max-w-[460px] object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.15)]"
            alt="Baby walking"
          />

          <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[380px] h-[380px] bg-rose-200/30 blur-[140px]"></div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-right max-w-xl"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-neutral-900 mb-6 leading-tight drop-shadow-[0_3px_8px_rgba(255,180,120,0.55)]">
            رحلة عناية تبدأ من القلب
          </h2>
          <p className="mt-6 text-lg md:text-xl text-neutral-700 leading-relaxed text-justify">
            بدأت قصة <span className="font-bold text-rose-600">وطن المجد</span>{" "}
            عام <span className="font-semibold">2015</span> كرؤية لتوفير حلول
            صحية موثوقة للأم والطفل في ليبيا. انطلقت الشركة بفريق صغير مؤمن
            بأهمية الجودة والالتزام، وتطورت تدريجيًا لتصبح شريكًا يعتمد عليه في
            استيراد المستلزمات والمكملات التي تمنح العائلات راحة بال وثقة في كل
            مرحلة من مراحل النمو.
          </p>

          <div className="mt-5 flex items-center gap-5">
            <a href="#services" className="w-full p-2 rounded-full bg-rose-600">
              <p className="text-white font-semibold text-center">خدماتنا</p>
            </a>
            <a
              href="#contact"
              className="w-full p-2 rounded-full border-2 border-rose-600"
            >
              <p className="text-rose-600 font-semibold text-center">
                اتصل بنا
              </p>
            </a>
          </div>
        </motion.div>
      </div>

      {/* 🔥 STRONG VISIBLE SUN RAYS */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.40]"
        style={{
          background: `
            repeating-linear-gradient(
              70deg,
              rgba(255,255,255,0.65) 0px,
              rgba(255,255,255,0.15) 80px,
              transparent 160px
            )
          `,
          transform: "skewY(-3deg)",
          mixBlendMode: "screen",
        }}
      ></div>

      {/* GLOBAL SUN BLOOM */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.55]"
        style={{
          background: `
            radial-gradient(circle at 90% 5%, rgba(255,210,160,0.65), transparent 70%),
            radial-gradient(circle at 75% 0%, rgba(255,240,220,0.5), transparent 80%)
          `,
          mixBlendMode: "soft-light",
        }}
      ></div>
      <div className="absolute top-[20%] left-[-15%] w-[500px] h-[500px] bg-rose-200/30 blur-[150px] rounded-full"></div>
      <div className="absolute bottom-[20%] right-[-15%] w-[550px] h-[550px] bg-blue-200/25 blur-[165px] rounded-full"></div>
    </section>
  );
};

export default AboutUs;

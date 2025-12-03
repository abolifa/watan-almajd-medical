import { motion } from "framer-motion";
import { Baby, ShieldCheck, HeartPulse, PackageOpen } from "lucide-react";

const Services = () => {
  return (
    <section
      id="services"
      className="relative w-full py-28 px-6 md:px-16 bg-linear-to-b from-[#f2f7ff] via-[#eef5ff] to-[#f8fbff] overflow-hidden"
    >
      {/* BACKGROUND GLOWS */}
      <div className="absolute top-[-10%] right-[-10%] w-[450px] h-[450px] bg-blue-200/30 blur-[160px] rounded-full"></div>
      <div className="absolute bottom-[-15%] left-[-10%] w-[500px] h-[500px] bg-rose-200/25 blur-[170px] rounded-full"></div>

      {/* SECTION TITLE */}
      <div className="relative z-10 text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold text-neutral-900 mb-4">
          خدماتــــنا
        </h2>
        <p className="text-lg md:text-xl text-neutral-600 max-w-2xl mx-auto">
          في وطن المجد نوفّر حلولاً شاملة للأم والطفل، تجمع بين الجودة، الأمان،
          والراحة من لحظة الولادة وحتى مراحل النمو المختلفة.
        </p>
      </div>

      {/* SERVICES GRID */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {/* SERVICE CARD */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-white/70 backdrop-blur-xl p-8 rounded-3xl shadow-[0_10px_35px_-10px_rgba(0,0,0,0.1)] text-center border border-white"
        >
          <Baby className="w-14 h-14 mx-auto text-rose-500 mb-4" />
          <h3 className="text-2xl font-bold text-neutral-800 mb-2">
            منتجات الأم والطفل
          </h3>
          <p className="text-neutral-600 text-sm leading-relaxed">
            مجموعة شاملة من مستلزمات الرعاية، التغذية، والنظافة بموثوقية عالية.
          </p>
        </motion.div>

        {/* SERVICE CARD */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white/70 backdrop-blur-xl p-8 rounded-3xl shadow-[0_10px_35px_-10px_rgba(0,0,0,0.1)] text-center border border-white"
        >
          <ShieldCheck className="w-14 h-14 mx-auto text-blue-600 mb-4" />
          <h3 className="text-2xl font-bold text-neutral-800 mb-2">
            منتجات طبية آمنة
          </h3>
          <p className="text-neutral-600 text-sm leading-relaxed">
            توريد أدوات طبية، صحة منزلية، وحلول آمنة تلبي معايير الجودة
            العالمية.
          </p>
        </motion.div>

        {/* SERVICE CARD */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="bg-white/70 backdrop-blur-xl p-8 rounded-3xl shadow-[0_10px_35px_-10px_rgba(0,0,0,0.1)] text-center border border-white"
        >
          <HeartPulse className="w-14 h-14 mx-auto text-rose-400 mb-4" />
          <h3 className="text-2xl font-bold text-neutral-800 mb-2">
            رعاية الأم بعد الولادة
          </h3>
          <p className="text-neutral-600 text-sm leading-relaxed">
            أدوات ومنتجات تدعم الأم في مرحلة التعافي وتسهّل تجربة الأمومة.
          </p>
        </motion.div>

        {/* SERVICE CARD */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="bg-white/70 backdrop-blur-xl p-8 rounded-3xl shadow-[0_10px_35px_-10px_rgba(0,0,0,0.1)] text-center border border-white"
        >
          <PackageOpen className="w-14 h-14 mx-auto text-blue-500 mb-4" />
          <h3 className="text-2xl font-bold text-neutral-800 mb-2">
            حلول توريد موثوقة
          </h3>
          <p className="text-neutral-600 text-sm leading-relaxed">
            شبكة استيراد قوية تضمن وصول المنتجات بسرعة وجودة عالية إلى العملاء.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;

import { motion } from "framer-motion";
import { ShieldCheck, Award, HeartHandshake, Boxes, Timer } from "lucide-react";

const WhyUs = () => {
  const timeline = [
    {
      year: "2015",
      title: "البداية والثقة الأولى",
      icon: <Award className="w-10 h-10 text-yellow-500" />,
      text: "انطلقت وطن المجد برؤية واضحة لتقديم منتجات صحية وآمنة للأم والطفل، مع التزام ثابت بالجودة.",
    },
    {
      year: "2017",
      title: "تعزيز الجودة والموثوقية",
      icon: <ShieldCheck className="w-10 h-10 text-rose-500" />,
      text: "بدأنا بتوسيع شبكة الموردين العالميين واعتماد معايير صارمة لسلامة المنتجات.",
    },
    {
      year: "2020",
      title: "شراكات محلية ودولية",
      icon: <HeartHandshake className="w-10 h-10 text-blue-500" />,
      text: "عقدنا شراكات مع علامات تجارية معروفة لضمان وصول منتجات موثوقة للعائلات.",
    },
    {
      year: "2024",
      title: "تنوّع المنتجات وتطوير الخدمات",
      icon: <Boxes className="w-10 h-10 text-rose-400" />,
      text: "توسّعت مجموعتنا لتشمل منتجات تغطي كل احتياجات الأم والطفل، مع تحسين تجربة التوزيع والخدمات.",
    },
    {
      year: "المستقبل",
      title: "رؤية مستدامة للنمو والابتكار",
      icon: <Timer className="w-10 h-10 text-green-500" />,
      text: "نلتزم بالاستمرار في الابتكار وتقديم أفضل الحلول الصحية للأمهات والأطفال، مع التركيز على الاستدامة والمسؤولية الاجتماعية.",
    },
  ];

  return (
    <section
      id="why-us"
      className="relative w-full py-32 px-6 md:px-16 bg-[#fffdfb] overflow-hidden"
    >
      {/* Soft gold glow */}
      <div className="absolute top-[10%] right-[-15%] w-[350px] h-[350px] bg-[#f8d9b8]/25 blur-[150px] rounded-full" />
      <div className="absolute bottom-[10%] left-[-15%] w-[400px] h-[400px] bg-[#ffe8d7]/20 blur-[150px] rounded-full" />

      {/* Title */}
      <div className="relative z-10 text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-extrabold text-neutral-900 mb-4">
          لماذا نحن؟
        </h2>
        <p className="text-lg md:text-xl text-neutral-600 max-w-2xl mx-auto">
          رحلة من الثقة، الجودة، والتطوير المستمر لخدمة كل أسرة بأفضل ما لدينا.
        </p>
      </div>

      {/* TIMELINE */}
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Vertical line */}
        <div className="absolute right-1/2 translate-x-1/2 w-1 h-full bg-linear-to-b from-rose-300/60 via-yellow-300/50 to-rose-300/40 rounded-full" />

        <div className="flex flex-col gap-20">
          {timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className={`relative flex flex-col items-center text-center`}
            >
              {/* Icon bubble */}
              <div className="bg-white p-4 rounded-full shadow-[0_10px_30px_-10px_rgba(0,0,0,0.15)] border border-neutral-100">
                {item.icon}
              </div>

              {/* Card */}
              <div className="mt-6 bg-white/70 backdrop-blur-xl p-8 rounded-3xl shadow-[0_15px_45px_-15px_rgba(0,0,0,0.1)] max-w-xl">
                <h3 className="text-3xl font-bold text-neutral-800 mb-2">
                  {item.year}
                </h3>
                <h4 className="text-xl font-semibold text-neutral-900 mb-3">
                  {item.title}
                </h4>
                <p className="text-neutral-700 leading-relaxed">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;

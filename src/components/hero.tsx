import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative w-full min-h-dvh overflow-hidden flex items-center justify-center"
    >
      {/* STRONGER, MORE CINEMATIC SKY */}
      <motion.div
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2 }}
        className="absolute inset-0"
        style={{
          background: `
            /* Deep morning blue top */
            linear-gradient(to bottom, #a4cfff 0%, #c9e0ff 25%, #fddde6 55%, #fff5f8 100%),

            /* Stronger sunrise bloom */
            radial-gradient(circle at 50% 78%, rgba(255,165,150,0.55), transparent 65%),

            /* Warm peach horizon */
            radial-gradient(circle at 50% 88%, rgba(255,155,175,0.45), transparent 70%),

            /* Light diffusion */
            radial-gradient(circle at 40% 12%, rgba(255,255,255,0.7), transparent 60%)
          `,
          backgroundBlendMode: "screen, soft-light, lighten, normal",
        }}
      />

      {/* VOLUMETRIC LIGHT BEHIND THE LOGO */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.32 }}
        transition={{ duration: 2.2 }}
        className="absolute w-[900px] h-[900px] rounded-full blur-[180px]"
        style={{
          top: "40%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          background:
            "radial-gradient(circle, rgba(255,200,210,0.55), rgba(255,180,180,0.38), transparent 70%)",
        }}
      />

      {/* CLOUD HAZE (STRONGER NOW) */}
      <div
        className="absolute inset-0 opacity-30 blur-[65px] pointer-events-none"
        style={{
          background: `
            radial-gradient(circle at 15% 35%, white 0%, transparent 55%),
            radial-gradient(circle at 85% 45%, white 0%, transparent 60%),
            radial-gradient(circle at 50% 70%, rgba(255,255,255,0.85) 0%, transparent 60%)
          `,
        }}
      />

      {/* LEFT CLOUD */}
      <motion.img
        src="/elements/cloud-3.webp"
        initial={{ x: -350, opacity: 0 }}
        animate={{ x: 0, opacity: 0.75 }}
        transition={{ duration: 4, ease: "easeOut" }}
        className="absolute top-[10%] left-[-15%] w-[1150px] pointer-events-none select-none opacity-75"
      />

      {/* RIGHT CLOUD */}
      <motion.img
        src="/elements/cloud-2.png"
        initial={{ x: 350, opacity: 0 }}
        animate={{ x: 0, opacity: 0.7 }}
        transition={{ duration: 5, ease: "easeOut" }}
        className="absolute top-[35%] right-[-15%] w-[1100px] pointer-events-none select-none opacity-70"
      />

      {/* BOTTOM THICK FOG */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.35 }}
        transition={{ duration: 3 }}
        className="absolute bottom-0 left-0 w-full h-[350px] bg-linear-to-t from-white via-white/75 to-transparent blur-[55px]"
      />

      {/* CONTENT CENTERED */}
      <div className="relative z-10 w-full flex flex-col items-center text-center px-10">
        {/* LOGO */}
        <motion.img
          src="/meta/logo-dark.png"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.5 }}
          className="w-60 md:w-[300px] h-auto drop-shadow-[0_25px_45px_rgba(0,0,0,0.28)] mb-8"
        />

        {/* SLOGAN */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="text-xl md:text-2xl text-neutral-600 leading-relaxed max-w-2xl drop-shadow-[0_2px_3px_rgba(255,255,255,0.4)]"
        >
          لاستيراد مستلزمات الأم والطفل — جودة وراحة وأمان للعائلة.
        </motion.p>

        {/* CTA */}
        <motion.a
          href="#products"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="mt-10 px-14 py-4 bg-[#f92d4a] text-white text-xl rounded-full hover:bg-[#d8213a] transition drop-shadow-[0_10px_25px_rgba(249,45,74,0.35)]"
        >
          استكشِف المزيد
        </motion.a>
      </div>
    </section>
  );
};

export default Hero;

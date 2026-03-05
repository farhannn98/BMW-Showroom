import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import bmwImage from "../assets/images/bmw1.jpg";

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax subtle agar gambar tetap HD (tidak pecah)
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.12]); // Scale kecil agar tetap tajam
  const opacityImg = useTransform(scrollYProgress, [0, 0.7], [1, 0.3]);

  return (
    <section
      id="home"
      ref={ref}
      className="h-[100vh] md:h-[110vh] w-full flex flex-col items-center justify-center relative bg-[#050505] overflow-hidden"
    >
      {/* 1. BACKGROUND IMAGE */}
      <motion.div
        style={{ y, opacity: opacityImg, scale }}
        className="absolute inset-0 z-0 h-full w-full"
      >
        <img
          src={bmwImage}
          alt="BMW Heritage"
          className="w-full h-full object-cover bg-black"
        />
        {/* Layer Gelap Premium */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,black_90%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-[#050505]" />
      </motion.div>

      {/* 2. TEXT CONTENT (Optimasi Mobile) */}
      <div className="z-20 text-center select-none px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="relative inline-block"
        >
          {/* Teks Utama: 
              - text-[18vw]: Sangat besar di mobile agar gagah.
              - md:text-[11vw]: Kembali normal di desktop.
          */}
          <h1 className="text-[17vw] md:text-[11vw] font-black leading-tight flex flex-col items-center">
            {/* Teks CRAFTING: Diperlebar dan diperbesar di mobile */}
            <motion.span
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-[3.5vw] md:text-[1.5vw] font-light tracking-[1.2em] md:tracking-[1.8em] mb-[-1vw] md:mb-2 text-blue-400/60 mr-[-1.2em] md:mr-[-1.8em]"
            >
              CRAFTING
            </motion.span>

            <span className="relative inline-block pb-4">
              <span className="bg-gradient-to-b from-white via-zinc-200 to-blue-500 bg-clip-text text-transparent italic tracking-tighter drop-shadow-2xl pr-2 md:pr-5">
                THE GLOW
              </span>
              {/* Blue Glow Effect */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-blue-900/15 blur-[60px] md:blur-[120px] -z-10 rounded-full" />
            </span>
          </h1>
        </motion.div>

        {/* Tagline: Disesuaikan agar tidak terlalu lebar di mobile */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 0.5, y: 0 }}
          transition={{ delay: 1.5, duration: 1.5 }}
          className="mt-4 md:mt-10 text-zinc-400 font-extralight tracking-[0.6em] md:tracking-[1.2em] text-[7px] md:text-[10px] uppercase ml-[0.6em] md:ml-[1.2em] max-w-[250px] md:max-w-none mx-auto leading-relaxed"
        >
          Leading the path of pure electric
        </motion.p>
      </div>

      {/* 3. SCROLL INDICATOR */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-10 flex flex-col items-center gap-3 z-30"
      >
        <span className="text-[7px] tracking-[0.4em] text-zinc-600 uppercase">
          Explore
        </span>
        <div className="w-[1px] h-10 md:h-14 bg-gradient-to-b from-blue-500 to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import bmwImage from "../assets/images/bmw1.jpg";

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2]);
  const opacityImg = useTransform(scrollYProgress, [0, 0.7], [1, 0.2]);

  return (
    <section
      id="home"
      ref={ref}
      className="h-[110vh] w-full flex flex-col items-center justify-center relative bg-[#050505] overflow-hidden"
    >
      {/* 1. BACKGROUND (Struktur Asli Anda) */}
      <motion.div
        style={{ y, opacity: opacityImg, scale }}
        className="absolute inset-0 z-0 h-full w-full"
      >
        <img
          src={bmwImage}
          alt="BMW Heritage"
          className="w-full h-full object-cover md:object-cover max-sm:object-contain bg-black scale-110"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,black_90%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#050505]" />
      </motion.div>

      {/* 2. TEXT CONTENT */}
      <div className="z-20 text-center select-none px-4">
        <motion.div
          initial={{ opacity: 0, letterSpacing: "-0.05em" }}
          animate={{ opacity: 1, letterSpacing: "-0.02em" }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          className="relative inline-block"
        >
          <h1 className="text-[16vw] md:text-[11vw] font-black leading-tight flex flex-col items-center py-5 md:py-10">
            <motion.span
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-[3.5vw] md:text-[1.5vw] font-light tracking-[1.4em] md:tracking-[1.8em] mb-1 md:mb-2 text-blue-400/60 mr-[-1.4em] md:mr-[-1.8em]"
            >
              CRAFTING
            </motion.span>

            <span className="relative inline-block pb-4">
              <span className="bg-gradient-to-b from-white via-zinc-200 to-blue-500 bg-clip-text text-transparent italic tracking-tighter drop-shadow-2xl pr-3 md:pr-5">
                THE GLOW
              </span>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-900/10 blur-[80px] md:blur-[120px] -z-10 rounded-full" />
            </span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 0.5, y: 0 }}
          transition={{ delay: 1.5, duration: 1.5 }}
          className="mt-8 md:mt-12 text-zinc-400 font-extralight tracking-[0.8em] md:tracking-[1.2em] text-[8px] md:text-[10px] uppercase ml-[0.8em] md:ml-[1.2em]"
        >
          Leading the path of pure electric
        </motion.p>
      </div>

      {/* 3. SCROLL INDICATOR */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-12 flex flex-col items-center gap-4 z-30"
      >
        <span className="text-[8px] tracking-[0.5em] text-zinc-600 uppercase">
          Explore
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-blue-500 to-transparent" />
      </motion.div>

      {/* 4. ANIMASI LED */}
      <div className="absolute bottom-32 flex gap-16 md:gap-32 z-20 overflow-visible">
        {[0, 1].map((i) => (
          <motion.div
            key={i}
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "8rem", opacity: [0, 0.8, 0.3] }}
            className="h-[1px] md:w-48 bg-gradient-to-r from-transparent via-blue-400 to-transparent shadow-[0_0_30px_rgba(96,165,250,0.6)]"
            transition={{
              duration: 4,
              delay: 2 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import img4 from "../assets/images/bmw4.jpeg";
import img5 from "../assets/images/bmw5.jpeg";
import img6 from "../assets/images/bmw6.jpg";
import img7 from "../assets/images/bmw7.jpg";
import img8 from "../assets/images/bmw8.jpg";
import img9 from "../assets/images/bmw9.jpg";

const Innovation = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });

  // Animasi Parallax
  const imgY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const textXLeft = useTransform(scrollYProgress, [0, 1], ["-20%", "0%"]);
  const textXRight = useTransform(scrollYProgress, [0, 1], ["20%", "0%"]);

  return (
    <section
      ref={targetRef}
      id="discover"
      className="bg-[#050505] pt-20 pb-20 overflow-hidden relative"
    >
      {/* --- LAYER DEKORATIF LATAR BELAKANG --- */}

      {/* 1. Grid Lines (Garis-garis halus) */}
      {/* <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          size: "50px 50px",
          backgroundSize: "60px 60px",
        }}
      ></div> */}

      {/* 2. Scrolling Background Text (Row 1) */}
      <motion.div
        style={{ x: textXLeft }}
        className="absolute top-[15%] left-0 text-[12vw] font-black text-white/[0.02] whitespace-nowrap italic select-none"
      >
        SHEER DRIVING PLEASURE • BMW DESIGN •
      </motion.div>

      {/* 3. Scrolling Background Text (Row 2) */}
      <motion.div
        style={{ x: textXRight }}
        className="absolute bottom-[15%] right-0 text-[12vw] font-black text-white/[0.02] whitespace-nowrap italic select-none"
      >
        • INNOVATION • PERFORMANCE • BORN ELECTRIC
      </motion.div>

      {/* --- KONTEN UTAMA --- */}
      <div className="max-w-7xl mx-auto px-10 relative z-10">
        {/* ROW 1: THE DESIGN */}
        <div className="flex flex-col lg:flex-row items-center gap-24 mb-40">
          <div className="w-full lg:w-[55%] relative">
            <div className="absolute -inset-4 border border-white/5 rounded-sm -z-10" />
            <div className="overflow-hidden bg-[#050505] rounded-sm shadow-2xl group border border-white/5 relative">
              <motion.div
                style={{ y: imgY }}
                className="relative aspect-[16/10] lg:aspect-[4/5] overflow-hidden"
              >
                <img
                  src={img8}
                  alt="BMW Design"
                  className="absolute inset-0 w-full h-[120%] object-cover object-center transition-all duration-[1.5s] ease-out brightness-75 group-hover:brightness-100 scale-115 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="absolute -bottom-8 -right-8 bg-black/60 backdrop-blur-xl border border-white/10 p-6 hidden lg:block z-20"
            >
              <p className="text-blue-500 text-[8px] tracking-[0.5em] uppercase font-bold">
                Concept 01
              </p>
              <p className="text-white text-[10px] mt-1 font-light italic">
                The Silhouette of Power
              </p>
            </motion.div>
          </div>

          <div className="w-full lg:w-[45%]">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.5 }}
              className="text-blue-500 text-[9px] tracking-[0.8em] uppercase block mb-8"
            >
              Aesthetic Intelligence
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-white text-5xl lg:text-7xl font-extralight mb-10 leading-[1.1] tracking-tighter"
            >
              The Art of <br />
              <span className="font-black italic bg-gradient-to-r from-white via-white to-zinc-600 bg-clip-text text-transparent">
                Precision.
              </span>
            </motion.h2>
            <p className="text-zinc-400 font-light leading-relaxed mb-12 text-sm lg:text-base max-w-md">
              Setiap garis dirancang dengan satu tujuan: harmoni antara performa
              dan keanggunan. Identitas visual yang tak lekang oleh waktu.
            </p>
            <motion.button
              whileHover={{ x: 10 }}
              className="flex items-center gap-6 group text-white text-[10px] tracking-[0.5em] uppercase"
            >
              <span>Explore Design</span>
              <div className="w-12 h-[1px] bg-blue-500 group-hover:w-20 transition-all duration-500" />
            </motion.button>
          </div>
        </div>

        {/* ROW 2: THE TECHNOLOGY */}
        <div className="flex flex-col lg:flex-row-reverse items-center gap-24 ">
          <div className="w-full lg:w-[55%] relative">
            <div className="absolute -inset-4 border border-white/5 rounded-sm -z-10" />
            <div className="overflow-hidden bg-[#050505] rounded-sm shadow-2xl group border border-white/5 relative">
              <motion.div
                style={{ y: imgY }}
                className="relative aspect-[3/4] sm:aspect-[16/10] lg:aspect-[4/5] overflow-hidden"
              >
                <img
                  src={img9}
                  alt="BMW Technology"
                  className="absolute inset-0 w-full h-[120%] object-cover object-center transition-all duration-[1.5s] ease-out brightness-90 group-hover:brightness-100 scale-110 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="absolute -bottom-8 -left-8 bg-black/60 backdrop-blur-xl border border-white/10 p-6 hidden lg:block z-20"
            >
              <p className="text-blue-500 text-[8px] tracking-[0.5em] uppercase font-bold">
                Concept 02
              </p>
              <p className="text-white text-[10px] mt-1 font-light italic">
                The Pulse of Innovation
              </p>
            </motion.div>
          </div>

          <div className="w-full lg:w-[45%] lg:pr-12">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.5 }}
              className="text-blue-500 text-[9px] tracking-[0.8em] uppercase block mb-8"
            >
              Engineering Excellence
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-white text-5xl lg:text-7xl font-extralight mb-10 leading-[1.1] tracking-tighter"
            >
              Engineered <br />
              <span className="font-black italic bg-gradient-to-r from-white via-white to-zinc-600 bg-clip-text text-transparent">
                To Thrill.
              </span>
            </motion.h2>
            <p className="text-zinc-400 font-light leading-relaxed mb-12 text-sm lg:text-base max-w-md">
              Dari mesin pembakaran internal yang legendaris hingga tenaga
              listrik murni. Sensasi berkendara tanpa kompromi.
            </p>
            <motion.button
              whileHover={{ x: -10 }}
              className="flex items-center gap-6 group text-white text-[10px] tracking-[0.5em] uppercase"
            >
              <div className="w-12 h-[1px] bg-blue-500 group-hover:w-20 transition-all duration-500" />
              <span>Our Technology</span>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Innovation;

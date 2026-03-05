import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

// Komponen Kecil untuk Angka yang Berhitung
const Counter = ({ value, duration = 2 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(value);
      const totalMiliseconds = duration * 1000;
      const incrementTime = totalMiliseconds / end;

      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) clearInterval(timer);
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}</span>;
};

const ElectricStats = () => {
  return (
    <section
      id="electric"
      className="relative bg-[#050505] py-24 overflow-hidden"
    >
      {/* Teks Latar Belakang Parallax (Watermark) */}
      <motion.div
        initial={{ x: -100, opacity: 0.02 }}
        whileInView={{ x: 100, opacity: 0.05 }}
        transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
        className="absolute top-1/2 left-0 -translate-y-1/2 text-[20vw] font-black text-white whitespace-nowrap pointer-events-none select-none"
      >
        PURE ELECTRIC
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Sisi Kiri: Judul & Deskripsi */}
          <div>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-blue-500 text-[10px] tracking-[0.6em] uppercase mb-6"
            >
              The New Era
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-white text-5xl md:text-7xl font-extralight leading-tight mb-8"
            >
              Sustainability meets <br />
              <span className="font-bold italic">High-Performance.</span>
            </motion.h2>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-md font-light">
              Masa depan mobilitas telah tiba. Dengan teknologi BMW eDrive
              terbaru, kami menghadirkan tenaga instan tanpa emisi, dibungkus
              dalam kemewahan yang tak tertandingi.
            </p>
          </div>

          {/* Sisi Kanan: Angka-Angka Statistik */}
          <div className="grid grid-cols-2 gap-10">
            {[
              { label: "Range Up To", value: "625", unit: "KM", suffix: "" },
              { label: "Acceleration", value: "4", unit: "SEC", suffix: ".7" },
              { label: "Top Speed", value: "250", unit: "KM", suffix: "" },
              { label: "Charging", value: "30", unit: "MIN", suffix: "" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="p-8 border border-white/5 bg-white/[0.02] backdrop-blur-sm group hover:border-blue-500/30 transition-colors duration-700"
              >
                <p className="text-zinc-600 text-[8px] tracking-[0.4em] uppercase mb-4">
                  {stat.label}
                </p>
                <div className="text-white text-4xl md:text-5xl font-black italic flex items-baseline gap-1">
                  <Counter value={stat.value} />
                  {stat.suffix && (
                    <span className="text-2xl">{stat.suffix}</span>
                  )}
                  <span className="text-blue-500 text-xs font-light not-italic tracking-widest ml-2">
                    {stat.unit}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Aksen Cahaya Biru di Pojok */}
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-blue-600/10 blur-[150px] rounded-full" />
    </section>
  );
};

export default ElectricStats;

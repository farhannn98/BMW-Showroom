// src/components/CarCard.jsx
import { motion } from "framer-motion";

const CarCard = ({ car, index }) => {
  // JIKA DATA CAR TIDAK ADA, JANGAN RENDER APAPUN (AGAR TIDAK ERROR)
  if (!car) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className="group relative h-[500px] overflow-hidden bg-zinc-900 shadow-2xl"
    >
      {/* Gambar */}
      <motion.img
        src={car.image || ""} // Tambahkan "" sebagai fallback
        alt={car.name || "BMW"}
        whileHover={{ scale: 1.1 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-700"
      />

      {/* Stats Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col justify-end p-10">
        <div className="flex gap-8 mb-6">
          <div className="flex flex-col">
            <span className="text-zinc-500 text-[8px] tracking-widest uppercase mb-1">
              Top Speed
            </span>
            <span className="text-white text-sm font-bold tracking-tighter">
              {car.stats?.top || "N/A"}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-zinc-500 text-[8px] tracking-widest uppercase mb-1">
              0-100 KM/H
            </span>
            <span className="text-white text-sm font-bold tracking-tighter">
              {car.stats?.accel || "N/A"}
            </span>
          </div>
        </div>
        <button className="w-full py-4 relative overflow-hidden bg-gradient-to-b from-white/5 to-transparent border border-white/10 text-[9px] tracking-[0.4em] text-white uppercase transition-all duration-500 hover:border-blue-500/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] group/btn">
          View Detail
        </button>
      </div>

      <div className="absolute top-10 left-10 z-10">
        <p className="text-blue-500 text-[8px] tracking-[0.4em] uppercase mb-1">
          {car.series}
        </p>
        <h3 className="text-white text-2xl font-black italic tracking-tighter">
          {car.name}
        </h3>
      </div>
    </motion.div>
  );
};

export default CarCard;

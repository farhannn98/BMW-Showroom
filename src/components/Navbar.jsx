import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { useState, useEffect } from "react";
import logoBMW from "../assets/images/logobmw.png";

const Navbar = () => {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // State untuk menu mobile

  // Mengubah transparansi background saat scroll
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(0, 0, 0, 0)", "rgba(0, 0, 0, 0.95)"],
  );

  useEffect(() => {
    return scrollY.onChange((latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  // Menu Items
  const navItems = ["Models", "Electric", "Discover", "Contact"];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        style={{ backgroundColor }}
        className={`fixed top-0 w-full z-[60] flex justify-between items-center px-8 md:px-20 py-5 transition-all duration-500 ${
          isScrolled || isOpen
            ? "backdrop-blur-xl border-b border-white/10 py-4"
            : "border-b border-transparent"
        }`}
      >
        {/* 1. LOGO */}
        <a href="#home">
          <div className="flex items-center gap-4 group cursor-pointer relative z-[70]">
            <div className="relative w-10 h-10 md:w-12 md:h-12 flex items-center justify-center">
              <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/20 blur-xl rounded-full transition-all duration-700" />
              <img
                src={logoBMW}
                alt="BMW Logo"
                className="w-full h-full object-contain relative z-10 drop-shadow-md group-hover:scale-110 transition-transform duration-700 ease-[0.16, 1, 0.3, 1]"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl italic md:text-xl  tracking-tighter font-black text-white drop-shadow-2xl">
                BMW
                {/* text-white text-2xl font-black italic tracking-tighter mb-6 */}
              </span>
              <span className="hidden md:block text-[6px] tracking-[0.4em] text-zinc-500 mt-1 uppercase">
                Sheer Driving Pleasure
              </span>
            </div>
          </div>
        </a>

        {/* 2. DESKTOP MENU (Tengah - Hidden on Mobile) */}
        <div className="hidden lg:flex gap-14 items-center absolute left-1/2 -translate-x-1/2">
          {navItems.map((item, index) => (
            <a
              key={index}
              href={`#${item.toLowerCase()}`}
              className="relative text-[9px] uppercase tracking-[0.4em] text-zinc-300 hover:text-white transition-colors duration-500 group"
            >
              {item}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-blue-500 transition-all duration-700 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* 3. BURGER MENU (Visible only on Mobile/Tablet) */}
        <div className="flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden flex flex-col gap-1.5 items-end group relative z-[70] p-2"
          >
            <motion.div
              animate={
                isOpen
                  ? { rotate: 45, y: 7.5, width: "32px" }
                  : { rotate: 0, y: 0, width: "32px" }
              }
              className="h-[1px] bg-white transition-all duration-500"
            />
            <motion.div
              animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
              className="w-5 h-[1px] bg-white transition-all duration-500"
            />
            <motion.div
              animate={
                isOpen
                  ? { rotate: -45, y: -7.5, width: "32px" }
                  : { rotate: 0, y: 0, width: "32px" }
              }
              className="h-[1px] bg-white transition-all duration-500"
            />
          </button>

          {/* Tombol Desktop CTA (Hidden on Mobile) */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="hidden lg:flex items-center justify-center relative group overflow-hidden border border-white/20 px-8 h-[42px] bg-transparent transition-all duration-700 pt-[8px]"
          >
            {/* Layer Gradient yang muncul saat Hover/Click */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/40 via-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 group-active:bg-blue-600/40 transition-opacity duration-700" />

            <span className="pb-2 relative z-10 text-[9px] tracking-[0.3em] text-white font-light group-hover:text-blue-100 transition-colors duration-500">
              FIND A DEALER
            </span>

            {/* Efek Garis Kilauan (Shimmer) */}
            <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent group-hover:animate-shimmer" />
          </motion.button>
        </div>
      </motion.nav>

      {/* 4. MOBILE OVERLAY MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[55] bg-black flex flex-col items-center justify-center lg:hidden"
          >
            <div className="flex flex-col items-center gap-10">
              {navItems.map((item, index) => (
                <motion.a
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  key={index}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-extralight tracking-[0.6em] text-white hover:text-blue-500 transition-colors duration-300 uppercase"
                >
                  {item}
                </motion.a>
              ))}
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-10 text-[10px] tracking-[0.4em] text-blue-500 border border-blue-500/30 px-10 py-4"
              >
                FIND A DEALER
              </motion.button>
            </div>

            {/* Background Decor di Mobile Menu */}
            <div className="absolute bottom-20 opacity-10 text-[15vw] font-black tracking-tighter select-none -z-10">
              BMW GLOW
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;

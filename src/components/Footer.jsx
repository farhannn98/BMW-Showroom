import { motion } from "framer-motion";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="bg-[#050505] pt-10 pb-10 px-10 border-t border-white/5 relative overflow-hidden"
    >
      {/* Eleman Dekoratif Ringan - Watermark Tahun */}
      <div className="absolute -bottom-10 -left-10 text-[20vw] font-black text-white/[0.01] pointer-events-none">
        {currentYear}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          {/* Brand Section */}
          <div className="col-span-1 lg:col-span-1">
            <h2 className="text-white text-2xl font-black italic tracking-tighter mb-6">
              BMW
            </h2>
            <p className="text-zinc-500 text-[10px] leading-loose tracking-widest uppercase font-light">
              The ultimate driving machine. <br />
              Precision engineering for <br />
              the next generation.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-[10px] tracking-[0.4em] uppercase mb-8 font-bold">
              Menu
            </h4>
            <ul className="flex flex-col gap-4">
              {["Models", "Electric", "Discover", "Owners"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-zinc-500 hover:text-blue-500 text-[10px] tracking-widest uppercase transition-colors duration-500"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact / Social */}
          <div>
            <h4 className="text-white text-[10px] tracking-[0.4em] uppercase mb-8 font-bold">
              Social
            </h4>
            <ul className="flex flex-col gap-4">
              {["Instagram", "YouTube", "Twitter", "LinkedIn"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-zinc-500 hover:text-white text-[10px] tracking-widest uppercase transition-colors duration-500"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div>
            <h4 className="text-white text-[10px] tracking-[0.4em] uppercase mb-8 font-bold">
              Newsletter
            </h4>
            <div className="relative">
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                className="w-full bg-transparent border-b border-white/10 py-2 text-[10px] text-white focus:outline-none focus:border-blue-500 transition-colors placeholder:text-zinc-700 tracking-widest"
              />
              <button className="absolute right-0 bottom-2 text-blue-500 text-[10px] font-bold tracking-widest hover:text-white transition-colors">
                JOIN
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-6">
          <p className="text-zinc-600 text-[8px] tracking-[0.3em] uppercase">
            © {currentYear} BMW INDONESIA. @FARHAN ARIYADI.
          </p>
          <div className="flex gap-8">
            <a
              href="#"
              className="text-zinc-600 hover:text-white text-[8px] tracking-[0.3em] uppercase transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-zinc-600 hover:text-white text-[8px] tracking-[0.3em] uppercase transition-colors"
            >
              Legal Notice
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

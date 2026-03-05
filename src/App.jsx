import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Showcase from "./components/Showcase";
import ElectricStats from "./components/ElectricStats";
import Innovation from "./components/Innovation";
import CarCard from "./components/CarCard";
import Footer from "./components/Footer";

function App() {
  return (
    /* Menggunakan selection:bg-blue-600 agar saat teks di-highlight warnanya senada dengan BMW */
    <div className="min-h-screen bg-black selection:bg-blue-600 selection:text-white">
      <Navbar />

      {/* Menggunakan tag <main> lebih baik untuk SEO & aksesibilitas (standard Sistem Informasi) */}
      <main>
        <Hero />
        <Showcase />
        <CarCard />
        <ElectricStats />
        <Innovation />
      </main>

      <Footer />
    </div>
  );
}

export default App;

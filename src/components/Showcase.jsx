import CarCard from "./CarCard";
import { CAR_MODELS } from "../constants/cars";

const Showcase = () => {
  return (
    <section id="models" className="bg-black py-32 px-10 md:px-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {CAR_MODELS.map((car, index) => (
          <CarCard key={car.id} car={car} index={index} />
        ))}
      </div>
    </section>
  );
};

// TAMBAHKAN BARIS INI DI PALING BAWAH:
export default Showcase;

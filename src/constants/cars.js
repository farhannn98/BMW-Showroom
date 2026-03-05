import img1 from "../assets/images/bmw2.jpeg";
import img2 from "../assets/images/bmw3.jpeg";

export const CAR_MODELS = [
  {
    id: 1,
    name: "BMW M4",
    series: "THE i7",
    image:
      "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?q=80&w=2000",
    stats: {
      top: "250 km/h",
      accel: "4.7s",
    },
  },
  {
    id: 2,
    name: "BMW i7",
    series: "THE M4",
    image: img1,
    stats: {
      top: "290 km/h",
      accel: "3.9s",
    },
  },
  {
    id: 3,
    name: "BMW F30",
    series: "THE XM",
    image: img2,
    stats: {
      top: "270 km/h",
      accel: "4.3s",
    },
  },
];

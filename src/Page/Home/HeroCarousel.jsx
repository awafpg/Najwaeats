import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const images = [
  "https://plus.unsplash.com/premium_photo-1725469970279-dec43c20ee61?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1633321702518-7feccafb94d5?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1623910270365-9b45727235c4?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dhttps://images.unsplash.com/photo-1599055712783-0f505afa412a?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000); // 5 detik

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Images */}
      <div className="absolute inset-0">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="Hero"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out
              ${index === current ? "opacity-100" : "opacity-0"}
            `}
          />
        ))}
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full text-center">
        <div className="px-6 max-w-2xl text-white">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
            Najwa<span className="text-yellow-400">eats</span>
          </h1>

          <p className="mt-4 text-sm md:text-base text-gray-200 leading-relaxed">
            Menyediakan roti segar dan frozen food berkualitas tinggi, praktis,
            lezat, dan siap menemani setiap momen keluarga Anda.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <a
              href="#produk"
              className="px-6 py-3 bg-white text-black rounded-xl font-semibold hover:bg-gray-200 transition inline-block"
            >
              Lihat Produk
            </a>

            <Link to="/about" className="hover:text-yellow-400 transition">
              <button className="px-6 py-3 border border-white rounded-xl hover:bg-white/10 transition">
                Tentang Kami
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {images.map((_, index) => (
          <div
            key={index}
            className={`w-3 h-3 rounded-full transition
              ${index === current ? "bg-white" : "bg-white/40"}
            `}
          />
        ))}
      </div>
    </section>
  );
}

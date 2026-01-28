import ProductCard from "../../Components/ProductCard";

export default function Products() {
  return (
    <section
      id="produk"
      className="w-full min-h-screen bg-gray-50 py-16 px-6 md:px-16"
    >
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            Produk <span className="text-yellow-500">Najwaeats</span>
          </h1>
          <p className="mt-3 text-gray-600 text-sm md:text-base">
            Roti segar & frozen food berkualitas untuk kebutuhan harian Anda
          </p>
        </div>

        {/* Roti */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            🍞 Produk Roti
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <ProductCard
              name="Roti Tawar"
              desc="Roti lembut dan segar, cocok untuk sarapan maupun bekal."
              price="Rp 5.000"
              qty="Isi 10 lembar"
              image="https://images.unsplash.com/photo-1598373182133-52452f7691ef?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            />
            <ProductCard
              name="Kulit Kebab"
              desc="Kulit kebab lentur dan tidak mudah sobek, siap pakai."
              price="Rp 5.000"
              qty="Isi 10 lembar"
              image="https://img-global.cpcdn.com/recipes/2bc57ff6492b32ae/1200x630cq70/photo.jpg"
            />
            <ProductCard
              name="Kebab Mini"
              desc="Kebab mini praktis dengan isian lezat."
              price="Rp 25.000"
              qty="Isi 10 lembar"
              image="https://plus.unsplash.com/premium_photo-1664478294917-c11274b9ce79?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            />
          </div>
        </div>

        {/* Frozen Food */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            ❄️ Frozen Food
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <ProductCard
              name="Dimsum"
              desc="Dimsum frozen gurih, mudah disajikan kapan saja."
              price="Rp 30.000"
              qty="Isi 10 lembar"
              image="https://plus.unsplash.com/premium_photo-1674601033631-79eeffaac6f9?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            />
            <ProductCard
              name="Cumi Asin"
              desc="Cumi asin pilihan, cocok untuk berbagai masakan."
              price="Rp 35.000"
              qty="250 gram"
              image="https://images.unsplash.com/photo-1623910270365-9b45727235c4?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ name, desc, price, qty, image }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition overflow-hidden">
      {/* Image */}
      <div className="h-44 w-full overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover hover:scale-105 transition duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-800">{name}</h3>

        {/* Qty / Weight */}
        <span className="inline-block mt-2 px-3 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full">
          {qty}
        </span>

        <p className="mt-3 text-sm text-gray-600 leading-relaxed">{desc}</p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg font-bold text-yellow-500">{price}</span>
          <a
            href="https://wa.me/6289518001680?text=Halo%20Najwaeats,%20saya%20ingin%20memesan%20produk."
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 text-sm bg-yellow-400 text-black rounded-lg hover:bg-yellow-500 transition inline-block"
          >
            Pesan
          </a>
        </div>
      </div>
    </div>
  );
}
export default ProductCard;

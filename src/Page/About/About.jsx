import Footer from "../../Components/Footer";
import Navbar from "../../Components/Navbar";

export default function About() {
  return (
    <section className="w-full min-h-screen bg-white">
      {/* Hero */}
      <div className="relative bg-gray-900 text-white py-20 px-6 md:px-16">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold">
            Tentang <span className="text-yellow-400">Najwaeats</span>
          </h1>
          <p className="mt-4 text-gray-300 text-sm md:text-base max-w-2xl mx-auto">
            Menyediakan kebutuhan sembako, frozen food, dan ikan asin
            berkualitas untuk keluarga Indonesia.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-800">
              Siapa Kami?
            </h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Najwaeats adalah usaha lokal yang berfokus pada penyediaan
              kebutuhan pangan sehari-hari seperti roti, frozen food, sembako,
              dan ikan asin dengan kualitas terbaik.
            </p>
            <p className="mt-3 text-gray-600 leading-relaxed">
              Kami berkomitmen untuk menghadirkan produk yang segar, higienis,
              dan terjangkau untuk mendukung kebutuhan keluarga Indonesia,
              khususnya di wilayah Indramayu dan sekitarnya.
            </p>

            <div className="mt-6 p-5 bg-gray-50 rounded-xl">
              <p className="text-md text-gray-700">
                📍 <strong>Alamat:</strong>
                <br />
                Jln Siliwangi, Desa Sliyeg,
                <br />
                Kec. Sliyeg, Kab. Indramayu
              </p>
              <span className="inline-block mt-3 px-4 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
                🚚 Siap mengantar se-kecamatan Sliyeg
              </span>
            </div>
          </div>

          {/* Map */}
          <div className="w-full h-[350px] rounded-2xl overflow-hidden shadow">
            <iframe
              title="Lokasi Najwaeats"
              src="https://www.google.com/maps?q=-6.45477,108.35523&z=15&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="bg-gray-50 py-16 px-6 md:px-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <ValueCard
            title="Kualitas"
            desc="Produk pilihan dengan kualitas terbaik dan terpercaya."
          />
          <ValueCard
            title="Pelayanan"
            desc="Respon cepat dan pelayanan ramah untuk pelanggan."
          />
          <ValueCard
            title="Kepercayaan"
            desc="Menjadi mitra belanja yang aman dan nyaman."
          />
        </div>
      </div>
    </section>
  );
}

function ValueCard({ title, desc }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition">
      <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      <p className="mt-2 text-sm text-gray-600">{desc}</p>
    </div>
  );
}

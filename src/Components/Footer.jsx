import Icon from "./Icon";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-white">
              Najwa<span className="text-yellow-400">eats</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed">
              Menyediakan kebutuhan sembako, frozen food, dan ikan asin
              berkualitas untuk keluarga Indonesia.
            </p>
          </div>

          {/* Address */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">
              Hubungi Kami
            </h3>
            <p className="text-sm leading-relaxed">
              Jln Siliwangi, Desa Sliyeg,
              <br />
              Kec. Sliyeg, Kab. Indramayu
            </p>
            <p className="mt-3 text-sm">📞 0895 1800 1680</p>
          </div>

          {/* Layanan */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Layanan</h3>

            <div className="flex flex-col gap-3">
              {/* WhatsApp */}
              <a
                href="https://wa.me/6289518001680"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-green-500 text-white rounded-xl font-medium hover:bg-green-600 transition"
              >
                {/* WhatsApp Icon */}
                <Icon
                  src="https://logos-world.net/wp-content/uploads/2020/05/WhatsApp-Logo.png"
                  alt="WhatsApp"
                />
                Chat via WhatsApp
              </a>

              {/* Shopee */}
              <a
                href="https://shopee.co.id"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-orange-500 text-white rounded-xl font-medium hover:bg-orange-600 transition"
              >
                {/* Shopee Icon */}
                <Icon
                  src="https://www.pngmart.com/files/12/Shopee-Logo-Transparent-Background.png"
                  alt="Shopee"
                />
                Beli di Shopee
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-12 pt-6 text-center text-sm text-gray-400">
          © 2026 Najwaeats. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

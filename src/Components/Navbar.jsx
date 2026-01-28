import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="absolute top-0 left-0 w-full px-6 md:px-16 py-4 flex justify-between items-center bg-transparent z-50">
      <Link to="/">
        <h1 className="text-xl font-bold text-white">
          Najwa<span className="text-yellow-400">eats</span>
        </h1>
      </Link>

      <div className="flex gap-6 text-sm font-medium text-white">
        <Link to="/" className="hover:text-yellow-400 transition">
          Home
        </Link>
        <Link to="/about" className="hover:text-yellow-400 transition">
          Tentang Kami
        </Link>
      </div>
    </nav>
  );
}

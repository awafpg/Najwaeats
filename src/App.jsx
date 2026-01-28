import { Routes, Route } from "react-router-dom";
import About from "./Page/About/About";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Homepage from "./Page/Home/Homepage";
import FloatingWhatsApp from "./Components/FloatingWhatsapp";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

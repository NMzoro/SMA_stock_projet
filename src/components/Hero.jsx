import { ArrowRight } from "lucide-react";
import heroVideo from "/video/trading.mp4";
import { Link } from "react-router-dom";
import MultiAgent from "./MultiAgent";
import MoroccanStocksSlider from "./MoroccanStocksSlider";
import About from "./About";
import { motion } from "framer-motion";

function Hero() {
  return (
    <>
      <section
        id="accueil"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto" 
          className="absolute inset-0 w-full h-full object-cover min-h-screen"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

        <motion.div
          className="relative z-10 text-center px-6 max-w-4xl"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-white font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight mb-6">
            Analysez vos PDF financiers <br />
            <span className="bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent">avec intelligence</span>
          </h1>

          <p className="text-gray-300 text-base sm:text-lg mb-10 max-w-2xl mx-auto">
            Stock Advisor transforme vos rapports financiers en recommandations
            précises et visuelles pour prendre de meilleures décisions.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/pdf-uploader"
            className="flex items-center gap-2 relative border border-white bg-white text-black font-medium py-4 px-8 rounded-xl hover:bg-transparent hover:text-white transition-all duration-300"
          >
            Obtenir du financement
            <ArrowRight size={18} />
          </Link>


            <button   onClick={() => {
    const section = document.getElementById("about-section");
    section?.scrollIntoView({ behavior: "smooth" });
  }} className="border border-white/20 text-white px-8 py-3 rounded-xl hover:bg-white/10 transition">
              En savoir plus
            </button>
          </div>
        </motion.div>
      </section>

      <MoroccanStocksSlider id="about-section" />
      <About />
      <MultiAgent />
    </>
  );
}

export default Hero;

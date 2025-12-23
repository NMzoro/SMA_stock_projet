import React from "react";
import tradingImage from "/logos/demo.jpg";
import { motion } from "framer-motion";
import { 
  Sparkles, 
  BarChart3, 
  Target,
  ArrowRight,
  Shield,
  TrendingUp,
  CheckCircle,
  Clock,
  Users,
  Cpu,
  Brain,
  LineChart,
  Zap
} from "lucide-react";

const About = () => {
  const features = [
    {
      icon: <Brain className="w-6 h-6" />,
      title: "Intelligence Artificielle",
      description: "Algorithmes prédictifs avancés"
    },
    {
      icon: <Cpu className="w-6 h-6" />,
      title: "Traitement en temps réel",
      description: "Analyses instantanées des données"
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Recommandations précises",
      description: "Suggestions optimisées par l'IA"
    },
  ];

  return (
    <section className="relative bg-black py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M 100 0 L 0 0 0 100" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Animated Lines */}
      <div className="absolute inset-0">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -100 }}
            animate={{ 
              opacity: [0.05, 0.15, 0.05],
              x: ["-100%", "200%"]
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              delay: i * 2,
              ease: "linear"
            }}
            className="absolute h-px bg-gradient-to-r from-transparent via-white to-transparent"
            style={{ top: `${30 + i * 20}%`, width: "100%" }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Colonne gauche - Contenu */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 border border-gray-800 bg-black text-white px-5 py-2.5 rounded-full text-sm font-medium mb-8"
            >
              <Cpu className="w-4 h-4" />
              <span>INTELLIGENCE ARTIFICIELLE</span>
              <LineChart className="w-4 h-4" />
            </motion.div>

            {/* Titre */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 tracking-tight">
              <span className="block opacity-90">ANALYSE</span>
              <span className="block">
                <span className="bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent">
                  FINANCIÈRE
                </span>
              </span>
              <span className="block opacity-90 text-xl md:text-2xl mt-6 font-normal tracking-wider">
                REDÉFINIE PAR L'IA
              </span>
            </h1>

            {/* Description */}
            <div className="space-y-6 mb-12">
              <p className="text-lg text-gray-300 leading-relaxed font-light tracking-wide">
                <span className="font-normal text-white">STOCK ADVISOR</span> transforme l'analyse financière grâce à des systèmes d'intelligence artificielle avancés. 
                Nos algorithmes traitent vos rapports financiers et convertissent des données complexes en 
                <span className="font-normal text-white"> insights actionnables</span>.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed font-light tracking-wide">
                Pour investisseurs, analystes et dirigeants d'entreprise, notre plateforme fournit les outils nécessaires 
                pour prendre des décisions éclairées et anticiper les tendances du marché.
              </p>
            </div>



            {/* Features */}
            <div className="mb-12">
              <h3 className="text-xl font-semibold text-white mb-6 tracking-wider">CARACTÉRISTIQUES CLÉS</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 5 }}
                    className="flex items-start gap-4 p-4 border border-gray-800 bg-black rounded-xl hover:border-gray-600 transition-colors"
                  >
                    <div className="flex-shrink-0 w-12 h-12 border border-gray-700 bg-black rounded-lg flex items-center justify-center">
                      <div className="text-white">{feature.icon}</div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">{feature.title}</h4>
                      <p className="text-sm text-gray-400">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </motion.div>

          {/* Colonne droite - Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative">
              {/* Carte haute */}
              <motion.div
                className="absolute -top-6 -right-6 border border-gray-800 bg-black p-6 rounded-xl max-w-xs z-20"
                initial={{ opacity: 0, scale: 0.8, y: -20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 border border-gray-700 bg-black rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white mb-1">+23.5%</div>
                    <div className="text-sm text-gray-400">Performance moyenne</div>
                  </div>
                </div>
                <p className="text-xs text-gray-500">Basé sur l'analyse de 500+ portefeuilles</p>
              </motion.div>

              {/* Image principale */}
              <div className="relative border border-gray-800 rounded-2xl overflow-hidden">
                <div className="absolute inset-0 border border-gray-700 rounded-2xl pointer-events-none"></div>
                <img
                  src={tradingImage}
                  alt="Interface de Stock Advisor"
                  className="w-full h-auto object-cover transform hover:scale-[1.01] transition-transform duration-700 filter grayscale"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              </div>

              {/* Carte basse */}
              <motion.div
                className="absolute -bottom-6 -left-6 border border-gray-800 bg-black p-6 rounded-xl max-w-xs z-20"
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 border border-gray-700 bg-black rounded-lg flex items-center justify-center">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-white mb-1">SÉCURITÉ CERTIFIÉE</div>
                    <div className="text-sm text-gray-400">Données cryptées SSL 256-bit</div>
                  </div>
                </div>
              </motion.div>
            </div>

          </motion.div>
        </div>

        {/* Separator */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          className="mt-24 pt-16 border-t border-gray-800"
        >
          <div className="text-center">
            <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
              Notre technologie d'IA analyse les tendances du marché en temps réel, fournissant des insights 
              qui permettent des décisions d'investissement plus intelligentes et plus rapides.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
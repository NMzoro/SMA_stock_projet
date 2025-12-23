import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FileText, 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  Shield, 
  Brain,
  ArrowRight,
  Cpu,
  CheckCircle,
  Clock,
  ChevronRight,
  Zap,
  Code,
  Network,
  Layers,
  Target,
  LineChart
} from "lucide-react";

const agents = [
  { 
    id: 1,
    name: "Agent Analyse", 
    task: "Lecture du document financier",
    description: "Extrait et structure les données des rapports financiers avec des modèles NLP avancés pour une analyse précise.",
    icon: <FileText className="w-8 h-8" />,
    time: "2-5 secondes",
    accuracy: "99.8%",
    features: ["OCR Avancé", "NLP Contextuel", "Structuration Automatique"],
    complexity: "Élevée"
  },
  { 
    id: 2,
    name: "Agent Extraction", 
    task: "Extraction des indicateurs clés",
    description: "Identifie automatiquement les KPIs financiers critiques et les métriques essentielles pour l'analyse décisionnelle.",
    icon: <BarChart3 className="w-8 h-8" />,
    time: "3 secondes",
    accuracy: "98.5%",
    features: ["KPIs Automatiques", "Benchmarking", "Alertes Anomalies"],
    complexity: "Moyenne"
  },
  { 
    id: 3,
    name: "Agent Croissance", 
    task: "Analyse de la croissance",
    description: "Évalue les tendances de croissance, projections futures et modèles prédictifs basés sur l'historique des données.",
    icon: <TrendingUp className="w-8 h-8" />,
    time: "4 secondes",
    accuracy: "97.2%",
    features: ["Prédictions", "Analyse Tendances", "Projections"],
    complexity: "Élevée"
  },
  { 
    id: 4,
    name: "Agent Rentabilité", 
    task: "Analyse de la rentabilité",
    description: "Calcule les marges, ROIC, EBITDA et autres métriques de profitabilité avec modélisation financière avancée.",
    icon: <DollarSign className="w-8 h-8" />,
    time: "5 secondes",
    accuracy: "99.1%",
    features: ["ROIC Calcul", "Marge Analyse", "Cash Flow"],
    complexity: "Moyenne"
  },
  { 
    id: 5,
    name: "Agent Risque", 
    task: "Évaluation du risque",
    description: "Analyse les risques financiers, propose des mesures d'atténuation et évalue la stabilité financière globale.",
    icon: <Shield className="w-8 h-8" />,
    time: "6 secondes",
    accuracy: "96.8%",
    features: ["Risk Scoring", "Alertes Précoces", "Scénarios"],
    complexity: "Élevée"
  },
  { 
    id: 6,
    name: "Agent Synthèse", 
    task: "Synthèse et décision",
    description: "Combine toutes les analyses pour générer des recommandations actionnables avec justification détaillée et plan d'action.",
    icon: <Brain className="w-8 h-8" />,
    time: "7 secondes",
    accuracy: "99.5%",
    features: ["Recommandations", "Justifications", "Plan d'Action"],
    complexity: "Très Élevée"
  },
];

const MultiAgent = () => {
  const [selectedAgent, setSelectedAgent] = useState(agents[0]);
  const [hoveredAgent, setHoveredAgent] = useState(null);

  const getGradientClass = (accuracy) => {
    const percent = parseFloat(accuracy);
    if (percent >= 99) return "from-white to-gray-300";
    if (percent >= 98) return "from-gray-300 to-gray-400";
    if (percent >= 97) return "from-gray-400 to-gray-500";
    return "from-gray-500 to-gray-600";
  };

  const getComplexityColor = (complexity) => {
    switch(complexity) {
      case "Très Élevée": return "text-white";
      case "Élevée": return "text-gray-300";
      case "Moyenne": return "text-gray-400";
      default: return "text-gray-500";
    }
  };

  return (
    <section className="relative bg-black py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Animated Lines */}
      <div className="absolute inset-0">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -100 }}
            animate={{ 
              opacity: [0.1, 0.3, 0.1],
              x: ["-100%", "200%"]
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "linear"
            }}
            className="absolute h-px bg-gradient-to-r from-transparent via-white to-transparent"
            style={{ top: `${20 + i * 15}%`, width: "100%" }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 border border-gray-800 bg-black text-white px-6 py-3 rounded-full text-sm font-medium mb-8"
          >
            <Network className="w-4 h-4" />
            <span>Architecture Multi-Agents IA</span>
            <Layers className="w-4 h-4" />
          </motion.div>
          
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            <span className="block opacity-95">SYSTÈME</span>
            <span className="block">
              <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                MULTI-AGENTS
              </span>
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light">
            Six agents spécialisés travaillent en synergie pour analyser vos documents financiers
            avec une précision extrême en <span className="font-normal text-white">moins de 30 secondes</span>.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {/* Agents Grid */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {agents.map((agent, index) => (
                <motion.button
                  key={agent.id}
                  onClick={() => setSelectedAgent(agent)}
                  onMouseEnter={() => setHoveredAgent(agent.id)}
                  onMouseLeave={() => setHoveredAgent(null)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  whileTap={{ scale: 0.98 }}
                  className={`relative group p-5 rounded-xl transition-all duration-300 border ${
                    selectedAgent.id === agent.id
                      ? 'border-white bg-gray-900'
                      : 'border-gray-800 bg-black hover:border-gray-600'
                  }`}
                >
                  {/* Agent Content */}
                  <div className="relative">
                    <div className="flex items-start gap-4 mb-4">
                      {/* Icon Container */}
                      <div className={`
                        relative p-3 rounded-lg border 
                        ${selectedAgent.id === agent.id ? 'border-white bg-black' : 'border-gray-700 bg-gray-900'}
                        group-hover:border-white transition-colors
                      `}>
                        <div className={selectedAgent.id === agent.id ? 'text-white' : 'text-gray-400 group-hover:text-white'}>
                          {agent.icon}
                        </div>
                      </div>
                      
                      {/* Agent Info */}
                      <div className="text-left flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-bold text-white text-lg">
                            {agent.name}
                          </h3>
                          <span className={`text-xs px-2 py-1 rounded ${getComplexityColor(agent.complexity)} bg-gray-900`}>
                            {agent.complexity}
                          </span>
                        </div>
                        <p className="text-gray-400 text-sm leading-tight">
                          {agent.task}
                        </p>
                      </div>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="mt-6">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs text-gray-500">Précision</span>
                        <span className="text-xs font-bold text-white">{agent.accuracy}</span>
                      </div>
                      <div className="relative h-1 bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: agent.accuracy }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.2 + 0.5, duration: 1, ease: "easeOut" }}
                          className={`absolute top-0 left-0 h-full bg-gradient-to-r ${getGradientClass(agent.accuracy)} rounded-full`}
                        />
                      </div>
                    </div>

                    {/* Features Tags */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {agent.features.map((feature, idx) => (
                        <span 
                          key={idx} 
                          className="px-2 py-1 bg-gray-900 text-gray-400 text-xs rounded border border-gray-800 hover:border-gray-600 hover:text-gray-300 transition-colors"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Selection Indicator */}
                  {selectedAgent.id === agent.id && (
                    <motion.div
                      layoutId="selectedIndicator"
                      className="absolute top-3 right-3 w-2 h-2 bg-white rounded-full"
                    />
                  )}

                  {/* Hover Arrow */}
                  <div className={`absolute top-4 right-4 transition-opacity duration-300 ${
                    hoveredAgent === agent.id ? 'opacity-100' : 'opacity-0'
                  }`}>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Connection Flow - Desktop Only */}
            <div className="hidden lg:block relative h-20 mt-12">
              <div className="absolute inset-0 flex items-center">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="relative flex-1">
                    <div className="h-px bg-gradient-to-r from-gray-800 via-gray-600 to-gray-800 w-full"></div>
                    {i < 5 && (
                      <motion.div
                        animate={{ 
                          x: ["0%", "100%", "0%"],
                          opacity: [0, 1, 0]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.3,
                          ease: "linear"
                        }}
                        className="absolute top-1/2 w-2 h-2 bg-white rounded-full -translate-y-1/2"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Agent Details Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedAgent.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="lg:col-span-1"
            >
              <div className="bg-black border border-gray-800 rounded-2xl p-8 h-full relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute -top-32 -right-32 w-64 h-64 bg-white rounded-full blur-3xl"></div>
                </div>

                <div className="relative">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-8">
                    <div className="p-4 rounded-xl border border-gray-700 bg-black">
                      <div className="text-white">
                        {selectedAgent.icon}
                      </div>
                    </div>
                    <div className="inline-flex items-center gap-2 border border-gray-700 bg-black text-gray-300 px-3 py-1.5 rounded-lg text-sm font-medium">
                      <Zap className="w-3 h-3" />
                      ACTIF
                    </div>
                  </div>

                  {/* Title */}
                  <div className="mb-8">
                    <div className="flex items-center gap-3 mb-4">
                      <h3 className="text-2xl font-bold text-white">
                        {selectedAgent.name}
                      </h3>
                      <div className="px-3 py-1 bg-gray-900 border border-gray-800 rounded-full text-xs font-medium text-gray-400">
                        AGENT #{selectedAgent.id}
                      </div>
                    </div>
                    
                    <p className="text-gray-300 mb-4 text-lg font-normal tracking-wide">
                      {selectedAgent.task}
                    </p>
                    
                    <p className="text-gray-400 leading-relaxed mb-8 text-sm">
                      {selectedAgent.description}
                    </p>
                  </div>

                  {/* Stats Cards */}
                  <div className="space-y-4 mb-8">
                    <motion.div 
                      whileHover={{ y: -2 }}
                      className="flex items-center justify-between p-4 bg-gray-900 border border-gray-800 rounded-xl"
                    >
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-black border border-gray-800 rounded-lg">
                          <Clock className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Temps d'analyse</p>
                          <p className="text-lg font-bold text-white">{selectedAgent.time}</p>
                        </div>
                      </div>
                    </motion.div>
                    
                    <motion.div 
                      whileHover={{ y: -2 }}
                      className="flex items-center justify-between p-4 bg-gray-900 border border-gray-800 rounded-xl"
                    >
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-black border border-gray-800 rounded-lg">
                          <Target className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Précision</p>
                          <p className="text-lg font-bold text-white">{selectedAgent.accuracy}</p>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Features List */}
                  <div className="mb-8">
                    <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                      <Code className="w-4 h-4" />
                      Capacités
                    </h4>
                    <div className="space-y-2">
                      {selectedAgent.features.map((feature, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="flex items-center gap-3 p-3 bg-gray-900/50 border border-gray-800 rounded-lg hover:bg-gray-900 transition-colors"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-white" />
                          <span className="text-gray-300 text-sm">{feature}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Next Agent Button */}
                  {selectedAgent.id < 6 && (
                    <motion.button
                      onClick={() => setSelectedAgent(agents[selectedAgent.id])}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full flex items-center justify-center gap-3 border border-white bg-black text-white font-medium py-3.5 px-6 rounded-xl hover:bg-white hover:text-black transition-all duration-300 group"
                    >
                      <span>Agent suivant</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>


      </div>
    </section>
  );
};

export default MultiAgent;
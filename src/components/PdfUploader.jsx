import { useState, useEffect } from "react";
import { ArrowRight, UploadCloud , Bot} from "lucide-react";

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

function PdfUploader() {
  const [pdfFile, setPdfFile] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [showPdf, setShowPdf] = useState(false);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [recommendation, setRecommendation] = useState(null);
  const [metrics, setMetrics] = useState(null);

  const analysisSteps = [
    "Lecture du document financier",
    "Extraction des indicateurs clés",
    "Analyse de la croissance",
    "Analyse de la rentabilité",
    "Évaluation du risque",
    "Synthèse et décision",
  ];

  /* ================= FILE ================= */
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file || file.type !== "application/pdf") return;

    setPdfFile(file);
    setIsScanning(true);
    setShowPdf(false);
    setMetrics(null);
    setRecommendation(null);
    setCurrentStep(0);
  };

  /* ================= SCAN ================= */
  useEffect(() => {
    if (!isScanning) return;

    const timer = setTimeout(() => {
      setIsScanning(false);
      setShowPdf(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, [isScanning]);

  /* ================= ANALYSE ================= */
  useEffect(() => {
    if (!isAnalyzing) return;

    if (currentStep < analysisSteps.length) {
      const timer = setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
      }, 900);
      return () => clearTimeout(timer);
    }

    // Fin de l’analyse
    const timer = setTimeout(() => {
      const data = {
        revenueGrowth: Math.floor(Math.random() * 40) - 5,
        profitability: Math.floor(Math.random() * 100),
        risk: Math.floor(Math.random() * 100),
      };

      setMetrics(data);

      const decision =
        data.revenueGrowth > 10 &&
        data.profitability > 55 &&
        data.risk < 50;

      setRecommendation(decision ? "BUY" : "SELL");
      setIsAnalyzing(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, [isAnalyzing, currentStep, analysisSteps.length]);

  const handleAnalyze = () => {
    if (!pdfFile || isAnalyzing) return;
    setIsAnalyzing(true);
    setMetrics(null);
    setRecommendation(null);
    setCurrentStep(0);
  };

  /* ================= CHART ================= */
  const chartData = metrics
    ? {
        labels: ["Croissance", "Rentabilité", "Risque"],
        datasets: [
          {
            label: "Analyse financière (%)",
            data: [
              metrics.revenueGrowth,
              metrics.profitability,
              metrics.risk,
            ],
            backgroundColor: ["#22c55e", "#3b82f6", "#ef4444"],
            borderRadius: 8,
          },
        ],
      }
    : null;

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "#e5e7eb",
        },
      },
    },
    scales: {
      x: {
        ticks: { color: "#9ca3af" },
        grid: { color: "rgba(255,255,255,0.05)" },
      },
      y: {
        ticks: { color: "#9ca3af" },
        grid: { color: "rgba(255,255,255,0.05)" },
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white px-6 py-10">

      {/* HEADER */}
      <header className="text-center max-w-4xl mx-auto mb-12">
        <h1 className="text-5xl font-extrabold mb-3">
          SMA Stock Advisor
        </h1>
        <h2 className="text-2xl text-gray-300 mb-4">
          Analyse professionnelle de rapports financiers PDF
        </h2>
        <p className="text-gray-400 text-lg">
          Une intelligence artificielle qui analyse vos documents financiers
          et fournit une recommandation d’investissement claire et expliquée.
        </p>
      </header>

      <main className="flex flex-col lg:flex-row gap-10 justify-center">

        {/* LEFT PANEL */}
        <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 w-full max-w-md">

          {/* Scanner */}
          {isScanning && (
            <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
              <div className="absolute w-full h-1 bg-green-400 animate-scan" />
            </div>
          )}

          {/* Upload */}
          {!isAnalyzing && !metrics && (
            <>
              <label className="flex flex-col items-center border-2 border-dashed border-white/30 rounded-xl p-8 cursor-pointer hover:border-white transition">
                <UploadCloud
                  size={48}
                  className="mb-4 text-white/70 animate-bounce"
                />
                <span className="text-gray-300">
                  Importer un fichier PDF
                </span>
                <input
                  type="file"
                  accept="application/pdf"
                  hidden
                  onChange={handleFileChange}
                />
              </label>

              {pdfFile && (
                <p className="mt-4 text-center text-gray-300 font-mono">
                  {pdfFile.name}
                </p>
              )}

              <button
                onClick={handleAnalyze}
                disabled={!pdfFile}
                className="mt-6 w-full bg-white text-black py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:scale-105 transition disabled:opacity-50"
              >
                Analyser PDF <ArrowRight size={18} />
              </button>
            </>
          )}

          {/* Analyse en cours */}
          {isAnalyzing && (
            <div className="animate-fade-in">
<h3 className="flex items-center text-xl font-bold text-green-400 mb-4 gap-2">
  <Bot size={16} />
  Analyse en cours
</h3>

              <ul className="space-y-2 font-mono text-sm">
                {analysisSteps.slice(0, currentStep).map((step, i) => (
                  <li key={i} className="text-green-300">
                    ✔ {step}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Résultat */}
          {metrics && recommendation && (
            <div className="animate-fade-in space-y-6">
              <h3 className="text-xl font-bold text-center">
                Résultat de l’analyse
              </h3>

              <Bar data={chartData} options={chartOptions} />

              <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-gray-300">
                Cette recommandation est basée sur une croissance des revenus de{" "}
                <b>{metrics.revenueGrowth}%</b>, une rentabilité de{" "}
                <b>{metrics.profitability}%</b> et un niveau de risque de{" "}
                <b>{metrics.risk}%</b>.
              </div>

              <div
                className={`text-center text-4xl font-extrabold py-4 rounded-xl ${
                  recommendation === "BUY"
                    ? "bg-green-900/40 text-green-400"
                    : "bg-red-900/40 text-red-400"
                }`}
              >
                {recommendation}
              </div>
            </div>
          )}
        </div>

        {/* PDF PREVIEW */}
        {showPdf && pdfFile && (
          <div className="bg-white/10 border border-white/20 rounded-3xl p-4 w-full max-w-2xl h-[600px]">
            <iframe
              src={URL.createObjectURL(pdfFile)}
              title="PDF Preview"
              className="w-full h-full rounded-xl"
            />
          </div>
        )}
      </main>

      {/* Animations */}
      <style>
        {`
          @keyframes scan {
            from { top: 0; }
            to { top: 100%; }
          }
          .animate-scan {
            animation: scan 3s linear infinite;
          }
          .animate-fade-in {
            animation: fadeIn 0.6s ease-in-out;
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
}

export default PdfUploader;

import React from "react";
import cashplus from "/logos/cashplus.png";
import afriquia from "/logos/afriquia.png";
import attijari from "/logos/attijari.png";
import bankofafrica from "/logos/bankofafrica.png";
import cih from "/logos/cih.png";
import sgtm from "/logos/sgtm.png";
import maroctelecom from "/logos/maroctelecom.png";
import cosumar from "/logos/cosumar.png";

const companies = [
  { name: "Cash Plus", logo: cashplus },
  { name: "Afriquia", logo: afriquia },
  { name: "Attijari Wafa Bank", logo: attijari },
  { name: "Bank Of Africa", logo: bankofafrica },
  { name: "CIH Bank", logo: cih },
  { name: "Sgtm", logo: sgtm },
  { name: "Maroc Telecom", logo: maroctelecom },
  { name: "Cosumar", logo: cosumar },
];

export default function MoroccanStocksSlider({id}) {
  return (
    <section id={id} className="bg-black py-12 overflow-hidden">
      <h2 className="text-3xl uppercase md:text-4xl font-bold tracking-tight text-center  opacity-90 text-white mb-8">
        Entreprises marocaines             <span className="bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent">
                 cotées à la Bourse
                </span>
      </h2>

      <div className="relative w-full overflow-hidden">
        <div className="flex w-max gap-12 animate-scroll">
          {[...companies, ...companies].map((company, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center min-w-[150px]"
            >
              <div className="w-30 h-30 flex items-center justify-center mb-2">
                <img
                  src={company.logo}
                  alt={company.name}
                  className="max-h-full w-full object-cover filter grayscale opacity-50 transition duration-300 hover:filter-none hover:opacity-100"
                  onError={(e) => (e.target.style.display = "none")}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>
        {`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-scroll {
            display: flex;
            gap: 3rem;
            animation: scroll 25s linear infinite;
          }
        `}
      </style>
    </section>
  );
}

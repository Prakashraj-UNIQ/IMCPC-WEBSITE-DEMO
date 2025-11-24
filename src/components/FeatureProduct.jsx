import React from "react";
import { ArrowRight } from "lucide-react"; 
import cardamomPremium from "../assets/cardamom_premium.jpg"; 
import cardamomDeluxe from "../assets/caradom_deluxe.jpg";
import cardamomOrganic from "../assets/caradom_organic.png";

export default function FeatureProduct() {
  const products = [
    {
      id: "cardamom-1",
      name: "Royal Premium",
      tagline: "The Aromatic Classic",
      summary: "Sourced from the high-ranges of Idukki, offering a balanced aroma perfect for culinary mastery.",
      grades: ["Grade A", "Grade B"],
      image: cardamomPremium,
      price: "$$$",
    },
    {
      id: "cardamom-2",
      name: "Idukki Deluxe",
      tagline: "Export Quality",
      summary: "Hand-picked, bold green pods with an intense fragrance. The choice for luxury confectionery.",
      grades: ["Grade A+", "Bold"],
      image: cardamomDeluxe,
      price: "$$$$",
    },
    {
      id: "cardamom-3",
      name: "Pure Organic",
      tagline: "Earth Friendly",
      summary: "Cultivated in chemical-free soil. Preserves the raw, untouched essence of nature.",
      grades: ["Organic", "Certified"],
      image: cardamomOrganic,
      price: "$$$",
    },
  ];

  return (
    <section id="products" className="relative py-24 px-4 sm:px-6 lg:px-12 bg-emerald-900 overflow-hidden"> 
      
      {/* BACKGROUND ELEMENT (Kept for the Glassmorphism aesthetic) */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute right-0 top-0 p-12 transform translate-x-1/3 -translate-y-1/3 bg-emerald-700 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
        <div className="absolute left-0 bottom-0 p-12 transform -translate-x-1/3 translate-y-1/3 bg-emerald-500 w-80 h-80 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
      </div>

      <div className="relative max-w-7xl mx-auto z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-20">
          <span className="text-emerald-300 font-bold tracking-widest text-sm uppercase">
             Exclusive Collection
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-extrabold text-white"> 
            The Cardamom Selection
          </h1>
          <p className="text-stone-400 max-w-3xl mx-auto text-base md:text-lg leading-relaxed">
            Discover varieties sourced directly from the lush hills of Idukki. Graded for size, color, 
            and the distinct aroma that defines luxury. Each pod tells a story of the high-range climate.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14 px-4 sm:px-0 mx-10">
          {products.map((p) => (
            <div
              key={p.id}
              // CARD CONTAINER: Relative parent, fixed height, overflow hidden is crucial.
              className="group relative h-[350px] rounded-2xl overflow-hidden shadow-xl 
                         transition-all duration-500 ease-in-out transform hover:-translate-y-2
                         hover:shadow-[0_0_30px_rgba(52,211,163,0.8)]" 
            >
              {/* 1. IMAGE CONTAINER (Full size of the card, Z-index 10) */}
              <div className="absolute inset-0 z-10">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
              </div>

              {/* Floating Grade Tags - Keep these solid for readability */}
              <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-2">
                {p.grades.map((grade, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider bg-white text-emerald-800 rounded-full shadow-md" 
                  >
                    {grade}
                  </span>
                ))}
              </div>

              {/* 2. CONTENT OVERLAY (Z-index 20, positioned at the bottom) */}
              <div 
                className={`
                  absolute inset-x-0 bottom-0 z-20 h-4/5
                  flex flex-col justify-end
                  p-6 sm:p-7 pt-12
                  bg-gradient-to-t from-emerald-900/90 to-emerald-900/10 
                  
                  // SLIDE ANIMATION: Initial state is covering, hover slides it down 
                  transform transition-transform duration-700 ease-in-out
                  group-hover:translate-y-full 
                `}
              >
                 <div className="absolute inset-0 bg-white/5 backdrop-blur-sm z-0"></div> {/* Glass layer */}
                 <div className="relative z-10 text-white"> {/* Content layer */}
                    <div className="mb-4">
                      <p className="text-sm text-emerald-400 font-semibold mb-1">
                        {p.tagline}
                      </p>
                      <h3 className="text-2xl font-serif font-extrabold transition-colors">
                        {p.name}
                      </h3>
                    </div>

                    <p className="text-emerald-100/70 text-sm leading-relaxed mb-6 line-clamp-3">
                      {p.summary}
                    </p>

                    {/* Footer Actions */}
                    <div className="flex items-center justify-between pt-4 border-t border-white/20">
                      <span className="text-xl font-bold text-emerald-400 font-serif">
                        {p.price}
                      </span>
                      
                      <button className="group/btn flex items-center gap-2 text-base font-semibold text-emerald-400 transition-all hover:gap-3">
                        View Details
                        <span className="bg-emerald-700/50 p-2 rounded-full transition-all duration-300 group-hover/btn:bg-emerald-400 group-hover/btn:text-emerald-900 group-hover/btn:shadow-[0_0_10px_rgba(52,211,163,0.8)]">
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </button>
                    </div>
                  </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
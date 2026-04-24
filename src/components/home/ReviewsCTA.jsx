import { Link } from "react-router-dom";
import { Star, Beaker, Dna, ArrowRight } from "lucide-react";

export default function ReviewsCTA() {
  const reviews = [
    {
      name: "Dr. Alex W.",
      role: "Clinical Researcher",
      text: "The consistency batch-to-batch is unmatched. The results have been incredibly reliable for our ongoing protocols.",
    },
    {
      name: "Jordan M.",
      role: "Laboratory Director",
      text: "Outstanding presentation without compromising on the strict purity levels required. Highly professional supplier.",
    },
    {
      name: "Taylor L.",
      role: "Independent Researcher",
      text: "Finally a supplier that understands high-end research needs with a premium, reliable interface and documentation.",
    },
  ];

  return (
    <section className="bg-white py-32 px-6 relative overflow-hidden border-t border-soft-pink">
      <div className="container mx-auto relative z-10 mb-32">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-doll-text">
            Customer Experiences
          </h2>
          <div className="flex justify-center gap-2 mt-4">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="text-hot-pink fill-hot-pink animate-pulse"
                style={{ animationDelay: `${i * 0.2}s` }}
                size={24}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {reviews.map((review, idx) => (
            <div
              key={idx}
              className="bg-cute-bg p-10 rounded-[2.5rem] border border-soft-pink shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 relative overflow-hidden"
            >
              <div className="flex items-center gap-5 mb-8 relative z-10">
                <div className="w-16 h-16 bg-hot-pink text-doll-text rounded-2xl flex items-center justify-center font-bold text-2xl shadow-inner">
                  {review.name[4] || review.name[0]}
                </div>
                <div>
                  <h4 className="text-doll-text font-heading font-bold text-xl">
                    {review.name}
                  </h4>
                  <span className="text-[10px] text-doll-text uppercase font-bold tracking-widest bg-white border border-soft-pink px-2 py-1 rounded-md inline-block mt-1">
                    {review.role}
                  </span>
                </div>
              </div>
              <p className="text-doll-text/80 leading-relaxed font-medium text-lg relative z-10">
                "{review.text}"
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="container mx-auto max-w-6xl bg-hot-pink rounded-[3rem] p-12 md:p-20 text-center text-doll-text relative overflow-hidden shadow-2xl shadow-hot-pink/30 border border-soft-pink">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
          <Beaker
            className="absolute top-10 left-10 animate-drift-1 text-doll-text"
            size={120}
            strokeWidth={1}
          />
          <Dna
            className="absolute bottom-10 right-10 animate-drift-2 text-doll-text"
            size={150}
            strokeWidth={1}
          />
        </div>

        <div className="relative z-10">
          <span className="inline-block bg-white text-doll-text px-6 py-2 rounded-full font-bold uppercase tracking-widest text-sm mb-8 shadow-sm">
            Our Philosophy
          </span>

          {/* Headline updated and sized down slightly to fit the longer sentence perfectly */}
          <h2 className="text-doll-text font-heading text-4xl md:text-5xl lg:text-6xl mb-8 font-extrabold drop-shadow-sm max-w-4xl mx-auto leading-tight">
            GLOWPEPS was created to simplify peptide optimization for women.
          </h2>

          {/* Subtext updated */}
          <p className="text-xl md:text-2xl text-doll-text/90 mb-12 max-w-3xl mx-auto font-medium leading-relaxed">
            We believe transformation should be intentional, strategic, and
            aligned with the life you’re building.
          </p>

          <Link
            to="/shop"
            className="group/btn relative inline-flex items-center justify-center bg-doll-text text-hot-pink px-14 py-6 rounded-full text-xl font-bold hover:bg-white hover:text-doll-text transition-all duration-300 shadow-xl overflow-hidden"
          >
            <span className="relative flex items-center gap-3">
              Explore The Catalogue{" "}
              <ArrowRight className="group-hover/btn:translate-x-2 transition-transform" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

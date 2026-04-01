import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import ProductCard from "../components/ProductCard";
import SEO from "../components/SEO";
import {
  Truck,
  Shield,
  Star,
  Sparkles,
  Zap,
  ShoppingBag,
  Beaker,
  Dna,
  Microscope,
  TestTube2,
  FlaskConical,
  Award,
  ArrowRight,
} from "lucide-react";

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    async function fetchFeatured() {
      const { data, error } = await supabase
        .from("products")
        .select("*, variants(*)") // Fetch variants so we can show prices!
        .eq("in_stock", true) // Changed from is_active to in_stock
        .limit(4);

      if (error) {
        console.error("Error fetching featured:", error);
      } else if (data) {
        setFeaturedProducts(data);
      }
    }
    fetchFeatured();
  }, []);

  return (
    <div className="bg-cute-bg overflow-hidden">
      <SEO title="Pink Labs | Premium Research Peptides" />

      {/* --- TRUST BADGES SECTION --- */}
      <section className="bg-white py-12 border-b border-soft-pink relative z-20 shadow-md">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center justify-center gap-5 group cursor-default">
              <div className="bg-gradient-to-br from-soft-pink to-white p-4 rounded-2xl text-hot-pink group-hover:-translate-y-2 group-hover:shadow-lg transition-all duration-300 border border-soft-pink">
                <Truck size={36} className="group-hover:animate-bounce" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-hot-pink text-xl mb-1">
                  Fast Delivery
                </h3>
                <p className="text-sm text-doll-text/70 uppercase tracking-widest font-medium">
                  Secure & discreet
                </p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center gap-5 group cursor-default">
              <div className="bg-gradient-to-br from-soft-pink to-white p-4 rounded-2xl text-hot-pink group-hover:-translate-y-2 group-hover:shadow-lg transition-all duration-300 border border-soft-pink">
                <Award size={36} className="group-hover:animate-pulse" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-hot-pink text-xl mb-1">
                  Lab Certified
                </h3>
                <p className="text-sm text-doll-text/70 uppercase tracking-widest font-medium">
                  99%+ Purity
                </p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center gap-5 group cursor-default">
              <div className="bg-gradient-to-br from-soft-pink to-white p-4 rounded-2xl text-hot-pink group-hover:-translate-y-2 group-hover:shadow-lg transition-all duration-300 border border-soft-pink">
                <Microscope
                  size={36}
                  className="group-hover:animate-spin-slow"
                />
              </div>
              <div>
                <h3 className="font-heading font-bold text-hot-pink text-xl mb-1">
                  Premium Quality
                </h3>
                <p className="text-sm text-doll-text/70 uppercase tracking-widest font-medium">
                  Gold standard
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURED COLLECTION SECTION --- */}
      <section className="py-32 px-6 relative">
        {/* Massive Background Elements */}
        <FlaskConical
          size={250}
          strokeWidth={0.5}
          className="absolute top-10 left-[-5%] text-hot-pink/10 animate-drift-2"
        />
        <Dna
          size={300}
          strokeWidth={0.5}
          className="absolute bottom-10 right-[-10%] text-bubblegum/10 animate-drift-1"
        />

        <div className="container mx-auto relative z-10">
          <div className="text-center mb-20">
            <span className="inline-block bg-soft-pink text-hot-pink px-4 py-1 rounded-full font-bold uppercase tracking-[0.2em] text-sm mb-4 border border-hot-pink/20">
              Top Rated
            </span>
            <h2 className="text-5xl md:text-6xl mb-6 text-doll-text">
              Featured Compounds
            </h2>
            <div className="h-1.5 w-32 bg-gradient-to-r from-hot-pink to-bubblegum mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
            {featuredProducts.length > 0
              ? featuredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="transform hover:-translate-y-4 transition-transform duration-500"
                  >
                    <ProductCard product={product} />
                  </div>
                ))
              : [1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="bg-white/60 h-96 rounded-[2rem] animate-pulse border-2 border-soft-pink shadow-lg"
                  ></div>
                ))}
          </div>

          <div className="mt-24 text-center">
            <Link
              to="/shop"
              className="group inline-flex items-center gap-4 bg-white text-hot-pink border-2 border-soft-pink px-10 py-5 rounded-2xl font-bold text-xl hover:border-hot-pink hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              View Full Catalog{" "}
              <ShoppingBag
                size={24}
                className="group-hover:scale-125 transition-transform"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* --- PROFESSIONAL REVIEWS SECTION --- */}
      <section className="bg-white py-32 px-6 relative overflow-hidden border-y border-soft-pink">
        {/* Highly Pronounced Background Animations */}
        <div className="absolute inset-0 bg-gradient-to-r from-soft-pink/20 to-transparent pointer-events-none"></div>
        <TestTube2
          size={180}
          strokeWidth={0.5}
          className="absolute top-20 left-[10%] text-hot-pink/10 animate-float-extreme"
          style={{ animationDelay: "0s" }}
        />
        <Beaker
          size={220}
          strokeWidth={0.5}
          className="absolute bottom-20 right-[5%] text-bubblegum/10 animate-float-extreme"
          style={{ animationDelay: "2s" }}
        />
        <Sparkles
          size={120}
          strokeWidth={0.5}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-hot-pink/5 animate-spin-slow"
        />

        <div className="container mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl mb-6 text-doll-text">
              Customer Experiences
            </h2>
            <div className="flex justify-center gap-2 mt-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="text-hot-pink fill-hot-pink animate-pulse"
                  style={{ animationDelay: `${i * 0.2}s` }}
                  size={28}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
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
            ].map((review, idx) => (
              <div
                key={idx}
                className="bg-cute-bg p-10 rounded-[2.5rem] border-2 border-soft-pink shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-bl-full opacity-50 -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-700"></div>
                <div className="flex items-center gap-5 mb-8 relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-hot-pink to-bubblegum text-white rounded-2xl flex items-center justify-center font-bold text-2xl shadow-inner group-hover:rotate-12 transition-transform duration-300">
                    {review.name[4] || review.name[0]}
                  </div>
                  <div>
                    <h4 className="text-doll-text font-bold text-xl">
                      {review.name}
                    </h4>
                    <span className="text-xs text-hot-pink uppercase font-bold tracking-widest bg-soft-pink px-2 py-1 rounded-md inline-block mt-1">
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
      </section>

      {/* --- MASSIVE CALL TO ACTION --- */}
      <section className="py-32 px-6 relative">
        <div className="container mx-auto max-w-6xl bg-gradient-to-br from-hot-pink to-[#d63d6b] rounded-[3rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl shadow-hot-pink/30 group">
          {/* Internal CTA Animations */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
            <Beaker
              className="absolute top-10 left-10 animate-drift-1"
              size={120}
              strokeWidth={1}
            />
            <Dna
              className="absolute bottom-10 right-10 animate-drift-2"
              size={150}
              strokeWidth={1}
            />
            <Zap
              className="absolute top-1/2 right-[20%] animate-pulse-glow"
              size={80}
              strokeWidth={1}
            />
          </div>

          <div className="relative z-10">
            <span className="inline-block bg-white/20 backdrop-blur-md text-white px-6 py-2 rounded-full font-bold uppercase tracking-widest text-sm mb-8 border border-white/30 shadow-lg">
              Begin Your Protocol
            </span>
            <h2 className="text-white text-5xl md:text-7xl mb-8 font-extrabold drop-shadow-lg">
              Elevate Your Research
            </h2>
            <p className="text-xl md:text-2xl text-white/95 mb-12 max-w-3xl mx-auto font-medium leading-relaxed drop-shadow-md">
              Join the community of researchers choosing top-tier purity,
              precision, and excellence. Do not compromise on your data.
            </p>
            <Link
              to="/shop"
              className="group/btn relative inline-flex items-center justify-center bg-white text-hot-pink px-14 py-6 rounded-2xl text-2xl font-bold hover:bg-soft-pink transition-all duration-300 shadow-xl overflow-hidden"
            >
              <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-10 bg-gradient-to-b from-transparent via-transparent to-black"></span>
              <span className="relative flex items-center gap-3">
                Explore The Lab{" "}
                <ArrowRight className="group-hover/btn:translate-x-2 transition-transform" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

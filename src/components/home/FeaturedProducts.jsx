import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import ProductCard from "../ProductCard";
import { ShoppingBag } from "lucide-react";

export default function FeaturedProducts() {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    async function fetchFeatured() {
      const { data } = await supabase
        .from("products")
        .select("*, variants(*)")
        .eq("in_stock", true)
        .limit(20);

      if (data) {
        const shuffled = data.sort(() => 0.5 - Math.random());
        setFeaturedProducts(shuffled.slice(0, 3));
      }
    }
    fetchFeatured();
  }, []);

  // 12 columns x 3 rows = 36 items to fill the new, ultra-tight grid
  const backgroundPattern = Array.from({ length: 36 });

  return (
    <section className="py-32 px-6 bg-white border-y border-soft-pink relative overflow-hidden">
      {/* --- ULTRA-TIGHT SYRINGE BACKGROUND --- */}
      {/* 12 columns forces them into extremely narrow slots, packing them horizontally */}
      <div className="absolute inset-[-10%] z-0 opacity-30 pointer-events-none grid grid-cols-6 lg:grid-cols-12 gap-0 items-center justify-items-center">
        {backgroundPattern.map((_, i) => (
          <img
            key={i}
            src="/syringe.png"
            alt="background pattern"
            // scale-[2.5] (250%) magnifies them so heavily that they overlap their transparent
            // borders and sit practically millimeter-to-millimeter against each other!
            className="w-full h-[35vh] lg:h-[40vh] object-contain scale-[2.5]"
          />
        ))}
      </div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-20 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-64 bg-white blur-[80px] z-[-1]"></div>

          <span className="inline-block bg-soft-pink text-doll-text px-4 py-1 rounded-full font-bold uppercase tracking-[0.2em] text-xs mb-4 border border-hot-pink/30 relative z-10">
            Highest Demand
          </span>
          <h2 className="text-4xl md:text-6xl font-heading font-bold mb-6 text-doll-text relative z-10">
            Featured Compounds
          </h2>
          <div className="h-1.5 w-24 bg-hot-pink mx-auto rounded-full relative z-10"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 max-w-6xl mx-auto">
          {featuredProducts.length > 0
            ? featuredProducts.map((product) => (
                <div
                  key={product.id}
                  className="transform hover:-translate-y-4 transition-transform duration-500 bg-white/90 backdrop-blur-md rounded-[2rem] p-3 shadow-2xl shadow-soft-pink/50"
                >
                  <ProductCard product={product} />
                </div>
              ))
            : [1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-cute-bg h-96 rounded-[2rem] animate-pulse border border-soft-pink shadow-sm"
                ></div>
              ))}
        </div>

        <div className="mt-20 text-center relative z-10">
          <Link
            to="/shop"
            className="group inline-flex items-center gap-4 bg-hot-pink text-doll-text border-2 border-hot-pink px-10 py-5 rounded-full font-bold text-lg hover:bg-white hover:text-doll-text transition-all duration-300 shadow-xl shadow-hot-pink/30"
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
  );
}

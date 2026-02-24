import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import ProductCard from "../components/ProductCard";
import SEO from "../components/SEO";
import {
  Truck,
  Shield,
  Star,
  Heart,
  Sparkles,
  Zap,
  ShoppingBag,
} from "lucide-react";

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    async function fetchFeatured() {
      const { data } = await supabase
        .from("products")
        .select("*")
        .eq("is_active", true)
        .limit(4);
      if (data) setFeaturedProducts(data);
    }
    fetchFeatured();
  }, []);

  return (
    <div className="bg-cute-bg">
      <SEO title="Pink Labs | Boutique Research Peptides" />

      {/* --- CUTE TRUST BADGES --- */}
      <section className="bg-white py-6 border-b border-soft-pink">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center justify-center gap-4 group">
              <div className="bg-soft-pink p-3 rounded-full text-hot-pink group-hover:scale-110 transition-transform">
                <Truck size={28} />
              </div>
              <div>
                <h3 className="font-heading font-bold text-hot-pink">
                  Fast & Discreet
                </h3>
                <p className="text-xs text-doll-text/70 uppercase tracking-tighter">
                  Arrives in pretty packaging
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4 group">
              <div className="bg-soft-pink p-3 rounded-full text-hot-pink group-hover:scale-110 transition-transform">
                <Shield size={28} />
              </div>
              <div>
                <h3 className="font-heading font-bold text-hot-pink">
                  Lab Certified
                </h3>
                <p className="text-xs text-doll-text/70 uppercase tracking-tighter">
                  99%+ Purity Guaranteed
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4 group">
              <div className="bg-soft-pink p-3 rounded-full text-hot-pink group-hover:scale-110 transition-transform">
                <Sparkles size={28} />
              </div>
              <div>
                <h3 className="font-heading font-bold text-hot-pink">
                  Premium Quality
                </h3>
                <p className="text-xs text-doll-text/70 uppercase tracking-tighter">
                  The gold standard for dolls
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURED COLLECTION --- */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <span className="text-hot-pink font-bold uppercase tracking-[0.3em] text-sm">
              Our Favorites
            </span>
            <h2 className="text-4xl md:text-5xl mt-2 mb-4">
              The Glow Collection
            </h2>
            <div className="h-1 w-24 bg-hot-pink mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-white text-hot-pink border-2 border-hot-pink px-8 py-3 rounded-full font-bold hover:bg-hot-pink hover:text-white transition-all shadow-lg"
            >
              View Full Collection <ShoppingBag size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* --- PRETTY REVIEWS --- */}
      <section className="bg-white py-20 px-6 relative overflow-hidden">
        {/* Decorative hearts for the background */}
        <Heart
          className="absolute top-10 left-10 text-soft-pink opacity-20 rotate-12"
          size={120}
        />
        <Heart
          className="absolute bottom-10 right-10 text-soft-pink opacity-20 -rotate-12"
          size={120}
        />

        <div className="container mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl">What The Girls Are Saying</h2>
            <div className="flex justify-center gap-1 mt-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="text-[#FFD700] fill-[#FFD700]"
                  size={20}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sasha W.",
                text: "The quality is unmatched and the results have been incredible for my research projects!",
              },
              {
                name: "Chloe M.",
                text: "Obsessed with the branding and the purity levels. Fast shipping too! ✨",
              },
              {
                name: "Jade L.",
                text: "Finally a company that understands high-end research needs with a premium feel.",
              },
            ].map((review, idx) => (
              <div
                key={idx}
                className="bg-cute-bg p-8 rounded-[2rem] border border-soft-pink shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-hot-pink text-white rounded-full flex items-center justify-center font-bold text-xl group-hover:rotate-6 transition-transform">
                    {review.name[0]}
                  </div>
                  <div>
                    <h4 className="text-doll-text font-bold">{review.name}</h4>
                    <span className="text-xs text-hot-pink uppercase font-bold tracking-widest">
                      Verified Doll
                    </span>
                  </div>
                </div>
                <p className="italic text-doll-text/80 leading-relaxed">
                  "{review.text}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CUTE CALL TO ACTION --- */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-5xl bg-hot-pink rounded-[3rem] p-12 text-center text-white relative overflow-hidden shadow-2xl shadow-hot-pink/20">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            {/* Sparkle background pattern */}
            <Sparkles className="absolute top-5 left-5" size={40} />
            <Zap className="absolute bottom-5 right-5" size={40} />
          </div>

          <h2 className="text-white text-4xl md:text-5xl mb-6">
            Ready to Level Up?
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-xl mx-auto">
            Join the community of research-focused dolls today. Excellence is a
            standard, not an option.
          </p>
          <Link
            to="/shop"
            className="bg-white text-hot-pink px-12 py-4 rounded-full text-xl font-bold hover:bg-soft-pink transition-all inline-block"
          >
            Shop Now & Sparkle ✨
          </Link>
        </div>
      </section>
    </div>
  );
}

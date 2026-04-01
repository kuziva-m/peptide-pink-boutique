import { useEffect, useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { supabase } from "../lib/supabase";
import ProductCard from "../components/ProductCard";
import SEO from "../components/SEO";
import {
  LayoutGrid,
  FlaskConical,
  Layers,
  BriefcaseMedical,
  Search,
  Sparkles,
  Dna,
  Beaker,
} from "lucide-react";

// --- POPULARITY RANKING (Most to Least) ---
const POPULARITY_RANKING = [
  "bpc-157",
  "semaglutide",
  "tirzepatide",
  "retatrutide",
  "tb-500",
  "cjc-1295",
  "melanotan",
  "pt-141",
  "aod-9604",
  "tesofensine",
  "ghk-cu",
  "5-amino-1",
  "mots-c",
  "ss-31",
  "glutathione",
  "dsip",
  "epitalon",
  "kisspeptin",
  "oxytocin",
  "slu-pp-322",
  "pinealon",
  "bacteriostatic water",
  "syringe",
  "alcohol prep",
];

const getProductRank = (productName) => {
  const lowerName = productName.toLowerCase();
  if (lowerName.includes("hgh 100iu") || lowerName.includes("hgh")) return -1;
  const index = POPULARITY_RANKING.findIndex((rankedName) =>
    lowerName.includes(rankedName),
  );
  return index !== -1 ? index : 999;
};

export default function Shop() {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [localSearch, setLocalSearch] = useState("");

  const [activeCategory, setActiveCategory] = useState(
    searchParams.get("category") || "All",
  );

  const categories = [
    { name: "All", icon: <LayoutGrid size={18} /> },
    { name: "Peptides", icon: <FlaskConical size={18} /> },
    { name: "Peptide Blends", icon: <Layers size={18} /> },
    { name: "Accessories", icon: <BriefcaseMedical size={18} /> },
  ];

  useEffect(() => {
    const catFromUrl = searchParams.get("category");
    if (catFromUrl) setActiveCategory(catFromUrl);
  }, [searchParams]);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      const { data, error } = await supabase
        .from("products")
        .select(`*, variants (*)`)
        .order("name");

      if (error) throw error;

      if (data) {
        const visibleProducts = data
          .map((product) => ({
            ...product,
            variants: (product.variants || []).filter(
              (v) => v.is_hidden !== true,
            ),
          }))
          .filter((product) => product.variants.length > 0);

        setProducts(visibleProducts);
      }
    } catch (err) {
      console.error("Error fetching shop products:", err);
    } finally {
      setLoading(false);
    }
  }

  const filteredGroupedProducts = useMemo(() => {
    let result = products;

    if (localSearch?.trim()) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(localSearch.toLowerCase()),
      );
    }

    if (activeCategory !== "All") {
      result = result.filter((p) => p.category === activeCategory);
    }

    const grouped = result.reduce((acc, p) => {
      const cat = p.category || "Other";
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(p);
      return acc;
    }, {});

    // --- APPLY POPULARITY & HGH SORTING ---
    Object.keys(grouped).forEach((cat) => {
      grouped[cat].sort((a, b) => {
        const rankA = getProductRank(a.name);
        const rankB = getProductRank(b.name);
        if (rankA !== rankB) return rankA - rankB;
        return a.name.localeCompare(b.name);
      });
    });

    const sortOrder = ["Peptides", "Peptide Blends", "Accessories"];
    return Object.entries(grouped).sort(([catA], [catB]) => {
      const idxA = sortOrder.indexOf(catA);
      const idxB = sortOrder.indexOf(catB);
      return (idxA !== -1 ? idxA : 99) - (idxB !== -1 ? idxB : 99);
    });
  }, [products, localSearch, activeCategory]);

  return (
    <div className="bg-cute-bg min-h-screen pb-32 overflow-hidden relative">
      <SEO
        title="Pink Labs | The Collection"
        description="Browse our premium catalog of verified research compounds."
      />

      {/* --- MASSIVE BACKGROUND ANIMATIONS --- */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <FlaskConical
          size={250}
          strokeWidth={0.5}
          className="absolute top-[10%] left-[-5%] text-hot-pink/10 animate-drift-1"
        />
        <Dna
          size={300}
          strokeWidth={0.5}
          className="absolute top-[40%] right-[-10%] text-bubblegum/10 animate-drift-2"
        />
        <Beaker
          size={200}
          strokeWidth={0.5}
          className="absolute bottom-[10%] left-[5%] text-hot-pink/5 animate-float-extreme"
        />
        <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-white/40 rounded-full blur-[100px] animate-pulse-glow" />
      </div>

      {/* --- SHOP HEADER --- */}
      <section className="pt-24 pb-12 px-6 relative z-10">
        <div className="container mx-auto text-center max-w-4xl">
          <h1 className="text-5xl md:text-7xl mb-6 text-doll-text font-bold drop-shadow-sm flex items-center justify-center gap-4">
            <Sparkles className="text-hot-pink animate-pulse" size={40} />
            The Collection
            <Sparkles className="text-hot-pink animate-pulse" size={40} />
          </h1>
          <p className="text-lg md:text-xl text-doll-text/80 mx-auto font-medium leading-relaxed">
            Every vial is rigorously tested to ensure absolute perfection. Find
            exactly what your protocol requires.
          </p>
        </div>
      </section>

      {/* --- SEARCH & CATEGORY CONTROLS --- */}
      <section className="px-6 mb-16 relative z-10">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6 bg-white/80 backdrop-blur-md p-4 md:p-6 rounded-[2rem] border border-soft-pink shadow-lg">
            {/* Search Bar */}
            <div className="relative w-full lg:w-96 group">
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                <Search
                  size={20}
                  className="text-hot-pink/50 group-focus-within:text-hot-pink transition-colors"
                />
              </div>
              <input
                type="text"
                placeholder="Search compounds..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                className="w-full pl-14 pr-6 py-4 rounded-2xl border-2 border-soft-pink bg-white/50 focus:bg-white focus:border-hot-pink focus:outline-none focus:ring-4 focus:ring-hot-pink/10 transition-all font-bold text-doll-text placeholder:text-doll-text/40"
              />
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-3 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => setActiveCategory(cat.name)}
                  className={`whitespace-nowrap flex items-center gap-2 px-6 py-4 rounded-2xl font-bold text-sm transition-all duration-300 ${
                    activeCategory === cat.name
                      ? "bg-hot-pink text-white shadow-xl shadow-hot-pink/30 scale-105"
                      : "bg-white border border-soft-pink text-doll-text/70 hover:border-hot-pink hover:text-hot-pink hover:scale-105 hover:shadow-md"
                  }`}
                >
                  {cat.icon} {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- PRODUCTS DISPLAY --- */}
      <section className="px-6 relative z-10">
        <div className="container mx-auto max-w-7xl">
          {loading ? (
            /* Loading Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map((n) => (
                <ProductCard key={n} loading={true} />
              ))}
            </div>
          ) : filteredGroupedProducts.length === 0 ? (
            /* Empty State */
            <div className="text-center py-32 bg-white/50 backdrop-blur-sm rounded-[3rem] border-2 border-dashed border-soft-pink max-w-3xl mx-auto shadow-sm">
              <FlaskConical
                size={80}
                className="mx-auto text-hot-pink/30 mb-6 animate-float-extreme"
              />
              <h3 className="text-3xl font-heading text-doll-text mb-4">
                Nothing Found
              </h3>
              <p className="text-doll-text/70 text-lg font-medium">
                We couldn't find any compounds matching your criteria.
              </p>
              <button
                onClick={() => {
                  setLocalSearch("");
                  setActiveCategory("All");
                }}
                className="mt-8 bg-hot-pink text-white px-10 py-4 rounded-2xl font-bold hover:bg-bubblegum transition-all shadow-lg active:scale-95"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            /* Grouped Products Output */
            <div className="space-y-24">
              {filteredGroupedProducts.map(([category, items]) => (
                <div key={category}>
                  <div className="flex items-center gap-6 mb-10">
                    <h2 className="text-4xl text-doll-text font-bold m-0">
                      {category}
                    </h2>
                    <div className="h-1 flex-grow bg-gradient-to-r from-soft-pink to-transparent rounded-full"></div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {items.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

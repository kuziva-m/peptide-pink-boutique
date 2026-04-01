import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../lib/CartContext";
import { ShoppingBag } from "lucide-react";

export default function ProductCard({ product, loading }) {
  const { addToCart } = useCart();

  // Safely copy and memoize the array
  const sortedVariants = useMemo(() => {
    return [...(product?.variants || [])].sort((a, b) => {
      if (a.is_default && !b.is_default) return -1;
      if (!a.is_default && b.is_default) return 1;
      return (a.price || 0) - (b.price || 0);
    });
  }, [product?.variants]);

  const [selectedVariant, setSelectedVariant] = useState(null);

  // Initialize selected variant
  useEffect(() => {
    if (sortedVariants.length > 0) {
      const defaultVariant = sortedVariants.find((v) => v.is_default === true);
      const firstInStock = sortedVariants.find((v) => v.in_stock !== false);
      setSelectedVariant(defaultVariant || firstInStock || sortedVariants[0]);
    }
  }, [sortedVariants]);

  // SKELETON LOADING STATE (Pure Tailwind)
  if (loading || !product) {
    return (
      <div className="bg-white p-6 rounded-[2.5rem] border border-soft-pink shadow-sm h-full flex flex-col relative overflow-hidden animate-pulse">
        <div className="w-full h-56 bg-soft-pink/30 rounded-3xl mb-6"></div>
        <div className="w-3/4 h-6 bg-soft-pink/40 rounded-full mb-4"></div>
        <div className="w-1/2 h-4 bg-soft-pink/20 rounded-full mb-auto"></div>
        <div className="w-full h-12 bg-soft-pink/30 rounded-xl mt-6"></div>
      </div>
    );
  }

  // --- Stock, Preorder, and Availability Logic ---
  const isProductActive = product.in_stock !== false;
  const isVariantInStock = selectedVariant?.in_stock !== false;
  const isPreorder = selectedVariant?.is_preorder === true;

  const canBuy = isProductActive && (isVariantInStock || isPreorder);

  // Status Badge Logic (Tailwind Colors)
  let badgeClasses = "bg-white/95 text-hot-pink border-soft-pink";
  let dotColor = "bg-hot-pink";
  let badgeText = "In Stock";
  let btnText = "Add to Cart";

  if (isPreorder) {
    badgeClasses = "bg-orange-50 text-orange-600 border-orange-200";
    dotColor = "bg-orange-500";
    badgeText = "Pre-Order";
    btnText = "Pre-Order";
  } else if (!isProductActive) {
    badgeClasses = "bg-slate-50 text-slate-500 border-slate-200";
    dotColor = "bg-slate-400";
    badgeText = "Unavailable";
  } else if (!isVariantInStock) {
    badgeClasses = "bg-red-50 text-red-500 border-red-200";
    dotColor = "bg-red-500";
    badgeText = "Sold Out";
  }

  const displayImage =
    selectedVariant?.image_url ||
    product.image_url ||
    "https://placehold.co/400x400/ffdae9/f24c82?text=Pink+Labs";

  const formatPrice = (amount) => {
    return new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
    }).format(amount);
  };

  const isAccessory =
    product.category === "Accessories" ||
    product.category === "Syringes" ||
    product.category === "Prep Pads";
  const detailHref = `/product/${product.slug}`;

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (canBuy && selectedVariant) {
      addToCart(
        {
          ...product,
          price: selectedVariant.price,
          image: selectedVariant.image_url || product.image_url,
          variantId: selectedVariant.id,
        },
        1,
        selectedVariant.size_label,
      );
    }
  };

  return (
    <div className="bg-white rounded-[2.5rem] border border-soft-pink shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full group">
      {/* IMAGE & BADGE */}
      <Link
        to={detailHref}
        className="relative bg-gradient-to-b from-white to-cute-bg h-64 p-8 flex items-center justify-center rounded-t-[2.5rem] border-b border-soft-pink overflow-hidden"
      >
        {/* Status Badge */}
        <div
          className={`absolute top-4 left-4 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 shadow-sm border ${badgeClasses} z-10 uppercase tracking-wider`}
        >
          <span className={`w-2 h-2 rounded-full ${dotColor}`}></span>
          {badgeText}
        </div>

        <img
          src={displayImage}
          alt={`${product.name} research peptide`}
          loading="lazy"
          className={`max-h-full object-contain transition-all duration-500 group-hover:scale-110 drop-shadow-md ${canBuy ? "opacity-100" : "opacity-60"}`}
        />
      </Link>

      {/* CONTENT */}
      <div className="p-6 flex flex-col flex-grow bg-white rounded-b-[2.5rem]">
        <Link to={detailHref} className="hover:text-hot-pink transition-colors">
          <h3 className="font-heading text-xl text-doll-text font-bold mb-2 leading-tight min-h-[3rem]">
            {product.name}
          </h3>
        </Link>

        {!isAccessory && (
          <div className="flex flex-wrap gap-2 mb-4 font-medium text-[10px] tracking-widest uppercase text-doll-text/60">
            <span className="bg-cute-bg px-2 py-1 rounded-md border border-soft-pink">
              Purity: {product.purity || ">99%"}
            </span>
            <span className="bg-cute-bg px-2 py-1 rounded-md border border-soft-pink">
              CAS: {product.cas_number || "Verified"}
            </span>
          </div>
        )}

        {/* SELECTORS & PRICE */}
        <div className="mt-auto pt-4 border-t border-soft-pink/50">
          <div className="text-2xl font-bold text-hot-pink tracking-tight mb-4">
            {selectedVariant
              ? formatPrice(selectedVariant.price)
              : "Unavailable"}
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {sortedVariants.map((v) => {
              const isSelected = selectedVariant?.id === v.id;
              const isDisabled = v.in_stock === false && !v.is_preorder;

              return (
                <button
                  key={v.id}
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedVariant(v);
                  }}
                  className={`flex-1 py-2 px-3 rounded-xl text-sm font-bold border transition-all ${
                    isSelected
                      ? "bg-hot-pink border-hot-pink text-white shadow-md shadow-hot-pink/20"
                      : isDisabled
                        ? "bg-slate-50 border-slate-200 text-slate-400 line-through opacity-60"
                        : "bg-white border-soft-pink text-doll-text/70 hover:border-hot-pink hover:text-hot-pink hover:bg-cute-bg"
                  } ${isSelected && isDisabled ? "!line-through !bg-red-50 !border-red-200 !text-red-500 !shadow-none" : ""}`}
                >
                  {v.size_label}
                </button>
              );
            })}
          </div>

          <button
            disabled={!canBuy}
            onClick={handleAddToCart}
            className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all ${
              canBuy
                ? "bg-hot-pink text-white hover:bg-bubblegum shadow-lg shadow-hot-pink/30 active:scale-95"
                : "bg-slate-200 text-slate-500 cursor-not-allowed"
            }`}
          >
            {canBuy ? (
              <>
                <ShoppingBag size={20} /> {btnText}
              </>
            ) : (
              "Out of Stock"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { useCart } from "../lib/CartContext";
import SEO from "../components/SEO";
import {
  ChevronLeft,
  ShieldCheck,
  Truck,
  AlertTriangle,
  ChevronDown,
  FileText,
  ExternalLink,
  Plus,
  Minus,
  Info,
  Sparkles,
  Beaker,
  ShoppingBag,
} from "lucide-react";

export default function Product() {
  const { slug } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [errorMsg, setErrorMsg] = useState("");
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loadingRelated, setLoadingRelated] = useState(false);

  useEffect(() => {
    async function fetchProduct() {
      setLoading(true);
      if (!slug || slug === "undefined") {
        setErrorMsg("Invalid Product URL");
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("products")
        .select(`*, variants (*)`)
        .eq("slug", slug)
        .single();

      if (error) {
        setErrorMsg(error.message);
      } else if (data) {
        const visibleVariants = (data.variants || []).filter(
          (v) => v.is_hidden !== true,
        );

        if (visibleVariants.length === 0) {
          setErrorMsg("This compound is currently unavailable.");
          setProduct(null);
        } else {
          setProduct({ ...data, variants: visibleVariants });

          const sorted = [...visibleVariants].sort((a, b) => {
            if (a.is_default && !b.is_default) return -1;
            if (!a.is_default && b.is_default) return 1;
            return (a.price || 0) - (b.price || 0);
          });
          setSelectedVariant(
            sorted.find((v) => v.is_default === true) || sorted[0],
          );
        }
      }
      setLoading(false);
    }
    fetchProduct();
  }, [slug]);

  // Fetch related products dynamically based on category
  useEffect(() => {
    async function fetchRelatedProducts() {
      if (!product?.category) return;
      setLoadingRelated(true);

      const { data, error } = await supabase
        .from("products")
        .select("*, variants (*)")
        .eq("category", product.category)
        .neq("id", product.id)
        .eq("in_stock", true)
        .limit(4);

      if (!error && data) {
        const validRelated = data
          .map((item) => {
            const visibleVariants = (item.variants || []).filter(
              (v) => v.is_hidden !== true,
            );
            const sortedVariants = [...visibleVariants].sort(
              (a, b) => (a.price || 0) - (b.price || 0),
            );
            return { ...item, defaultVariant: sortedVariants[0] };
          })
          .filter((item) => item.defaultVariant);

        setRelatedProducts(validRelated);
      }
      setLoadingRelated(false);
    }
    fetchRelatedProducts();
  }, [product]);

  const handleAddToCart = () => {
    if (!product || !selectedVariant) return;
    addToCart(
      {
        ...product,
        id: product.id,
        price: selectedVariant.price,
        image: selectedVariant.image_url || product.image_url,
        variantId: selectedVariant.id,
      },
      quantity,
      selectedVariant.size_label,
    );
  };

  const formatPrice = (amount) => {
    return new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-cute-bg flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-hot-pink animate-pulse">
          <Beaker size={48} className="animate-float-extreme" />
          <h2 className="font-heading text-2xl">Retrieving Protocol...</h2>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-[70vh] bg-cute-bg flex flex-col items-center justify-center px-6 text-center">
        <AlertTriangle size={64} className="text-hot-pink/50 mb-6" />
        <h2 className="font-heading text-4xl text-doll-text mb-4">
          Compound Not Found
        </h2>
        <p className="text-doll-text/70 mb-8 max-w-md">{errorMsg}</p>
        <Link
          to="/shop"
          className="bg-hot-pink text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-hot-pink/30 hover:bg-bubblegum transition-colors"
        >
          Return to Catalog
        </Link>
      </div>
    );
  }

  const displayImage =
    selectedVariant?.image_url ||
    product.image_url ||
    "https://placehold.co/600x600/ffdae9/f24c82?text=Pink+Labs";
  const isMainProductInStock = product.in_stock !== false;
  const isSelectedVariantInStock = selectedVariant?.in_stock !== false;
  const isPreorder = selectedVariant?.is_preorder === true;
  const isCurrentlyPurchasable =
    isMainProductInStock && (isSelectedVariantInStock || isPreorder);
  const activeLabUrl =
    selectedVariant?.lab_result_url || product.lab_result_url;
  const isAccessory = ["Accessories", "Syringes", "Prep Pads"].includes(
    product.category,
  );

  // Fulfillment notice logic
  const sizeNumber = parseInt(
    (selectedVariant?.size_label || "").match(/\d+/)?.[0] || 0,
    10,
  );
  const showFulfillmentNotice = sizeNumber > 10;

  return (
    <div className="bg-cute-bg min-h-screen pb-32 pt-8 relative overflow-hidden">
      <SEO
        title={`Buy ${product.name} Australia | Pink Labs`}
        description={product.description?.substring(0, 150)}
        image={displayImage}
      />

      {/* Background Ambience */}
      <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-white/60 rounded-full blur-[100px] pointer-events-none" />
      <Beaker
        size={300}
        strokeWidth={0.5}
        className="absolute bottom-[10%] left-[-5%] text-hot-pink/5 animate-drift-1 pointer-events-none"
      />

      <div className="container mx-auto px-6 relative z-10">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-hot-pink font-bold hover:text-bubblegum hover:-translate-x-1 transition-all mb-8 uppercase tracking-widest text-sm"
        >
          <ChevronLeft size={18} /> Back to Catalog
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* --- LEFT: IMAGE GALLERY --- */}
          <div className="relative">
            <div className="sticky top-32 bg-white rounded-[3rem] border border-soft-pink shadow-xl p-12 flex items-center justify-center min-h-[500px] overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-tr from-soft-pink/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <img
                src={displayImage}
                alt={product.name}
                className="w-full max-w-md object-contain relative z-10 transition-transform duration-500 group-hover:scale-110 drop-shadow-2xl"
              />

              {/* Product Badges Over Image */}
              <div className="absolute top-6 left-6 flex flex-col gap-2 z-20">
                {isPreorder && (
                  <span className="bg-orange-100 text-orange-600 px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider border border-orange-200 shadow-sm shadow-orange-500/10">
                    Pre-Order
                  </span>
                )}
                {!isMainProductInStock && (
                  <span className="bg-red-100 text-red-600 px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider border border-red-200 shadow-sm shadow-red-500/10">
                    Sold Out
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* --- RIGHT: PRODUCT INFO --- */}
          <div className="flex flex-col pt-4">
            {/* Header Area */}
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="bg-hot-pink text-white px-4 py-1.5 rounded-xl font-bold text-xs uppercase tracking-widest shadow-sm">
                {product.category}
              </span>
              {!isAccessory && (
                <>
                  <span className="bg-white border border-soft-pink text-doll-text px-4 py-1.5 rounded-xl font-bold text-xs uppercase tracking-widest shadow-sm">
                    CAS: {product.cas_number || "Verified"}
                  </span>
                  <span className="bg-white border border-soft-pink text-doll-text px-4 py-1.5 rounded-xl font-bold text-xs uppercase tracking-widest shadow-sm flex items-center gap-1">
                    <ShieldCheck size={14} className="text-hot-pink" /> &gt;99%
                    Purity
                  </span>
                </>
              )}
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading text-doll-text font-bold leading-tight mb-4 drop-shadow-sm">
              {product.name}
            </h1>

            <p className="text-lg text-doll-text/80 leading-relaxed font-medium mb-8">
              {product.description}
            </p>

            {/* Price Display */}
            <div className="mb-8">
              <span className="block text-sm font-bold uppercase tracking-widest text-doll-text/50 mb-1">
                Total Price
              </span>
              <div className="text-4xl md:text-5xl font-bold text-hot-pink drop-shadow-sm">
                {selectedVariant
                  ? formatPrice(selectedVariant.price)
                  : "Unavailable"}
              </div>
            </div>

            {/* Variant Selection */}
            <div className="mb-10">
              <div className="flex justify-between items-end mb-4">
                <label className="text-sm font-bold uppercase tracking-widest text-doll-text/50">
                  Select Protocol Size
                </label>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.variants.map((v) => {
                  const isSelected = selectedVariant?.id === v.id;
                  const isAvail = v.in_stock !== false || v.is_preorder;

                  return (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVariant(v)}
                      className={`relative px-6 py-4 rounded-2xl font-bold text-sm transition-all duration-300 overflow-hidden ${
                        isSelected
                          ? "bg-hot-pink text-white border-2 border-hot-pink shadow-lg shadow-hot-pink/30 scale-105"
                          : "bg-white text-doll-text border-2 border-soft-pink hover:border-hot-pink hover:text-hot-pink"
                      } ${!isAvail && !isSelected ? "opacity-50" : ""}`}
                    >
                      {isSelected && (
                        <span className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-50" />
                      )}
                      <span className="relative z-10">{v.size_label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex items-center justify-between bg-white border-2 border-soft-pink rounded-2xl p-2 w-full sm:w-40 shadow-sm">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 text-hot-pink hover:bg-soft-pink rounded-xl transition-colors"
                >
                  <Minus size={18} />
                </button>
                <span className="font-bold text-xl text-doll-text w-8 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 text-hot-pink hover:bg-soft-pink rounded-xl transition-colors"
                >
                  <Plus size={18} />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={!isCurrentlyPurchasable}
                className={`flex-1 flex items-center justify-center gap-3 py-5 rounded-2xl font-bold text-xl transition-all duration-300 ${
                  isCurrentlyPurchasable
                    ? "bg-hot-pink text-white shadow-xl shadow-hot-pink/30 hover:bg-bubblegum hover:-translate-y-1 active:scale-95"
                    : "bg-slate-200 text-slate-500 cursor-not-allowed"
                }`}
              >
                {isCurrentlyPurchasable ? (
                  <>
                    <ShoppingBag size={24} />{" "}
                    {isPreorder ? "Pre-Order Now" : "Add to Protocol"}
                  </>
                ) : (
                  "Currently Unavailable"
                )}
              </button>
            </div>

            {/* Fulfillment Notice */}
            {!isAccessory && showFulfillmentNotice && (
              <div className="bg-soft-pink/50 border border-soft-pink rounded-2xl p-5 flex gap-4 items-start mb-8 text-doll-text">
                <Info className="text-hot-pink shrink-0 mt-0.5" size={20} />
                <p className="text-sm font-medium leading-relaxed">
                  <strong className="block text-hot-pink mb-1">
                    Fulfillment Notice:
                  </strong>
                  To ensure the fastest dispatch, your {sizeLabel} order may be
                  fulfilled using a combination of smaller vials (e.g. 2x 20mg)
                  equating to the exact total requested.
                </p>
              </div>
            )}

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              <div className="flex items-center gap-4 bg-white border border-soft-pink p-4 rounded-2xl shadow-sm">
                <div className="bg-soft-pink p-2 rounded-xl text-hot-pink">
                  <ShieldCheck size={20} />
                </div>
                <span className="font-bold text-doll-text text-sm">
                  Verified HPLC Quality
                </span>
              </div>
              <div className="flex items-center gap-4 bg-white border border-soft-pink p-4 rounded-2xl shadow-sm">
                <div className="bg-soft-pink p-2 rounded-xl text-hot-pink">
                  <Truck size={20} />
                </div>
                <span className="font-bold text-doll-text text-sm">
                  Discreet Shipping
                </span>
              </div>
            </div>

            {/* Lab Results Accordion */}
            {activeLabUrl && !isAccessory && (
              <details className="group bg-white border-2 border-soft-pink rounded-2xl overflow-hidden shadow-sm [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex items-center justify-between p-6 cursor-pointer font-heading font-bold text-xl text-doll-text hover:bg-cute-bg transition-colors">
                  <div className="flex items-center gap-3">
                    <FileText className="text-hot-pink" size={24} />
                    Clinical Lab Results
                  </div>
                  <ChevronDown
                    className="text-hot-pink transition-transform duration-300 group-open:rotate-180"
                    size={24}
                  />
                </summary>
                <div className="p-6 pt-0 border-t border-soft-pink mt-2">
                  {activeLabUrl.toLowerCase().endsWith(".pdf") ? (
                    <a
                      href={activeLabUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 bg-hot-pink text-white p-4 rounded-xl font-bold hover:bg-bubblegum transition-colors"
                    >
                      <ExternalLink size={20} /> View Official PDF Report
                    </a>
                  ) : (
                    <div
                      className="relative rounded-xl overflow-hidden border border-soft-pink cursor-pointer group/img"
                      onClick={() => window.open(activeLabUrl, "_blank")}
                    >
                      <img
                        src={activeLabUrl}
                        alt="Lab Result"
                        className="w-full h-auto"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center text-white font-bold gap-2">
                        <ExternalLink size={24} /> Expand Certificate
                      </div>
                    </div>
                  )}
                </div>
              </details>
            )}
          </div>
        </div>

        {/* --- RELATED PRODUCTS --- */}
        {relatedProducts.length > 0 && (
          <div className="mt-32">
            <div className="flex items-center justify-between border-b-2 border-soft-pink pb-4 mb-10">
              <h2 className="text-3xl font-heading font-bold text-doll-text flex items-center gap-3">
                <Sparkles className="text-hot-pink" size={32} /> Synergistic
                Compounds
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((related) => (
                <Link
                  key={related.id}
                  to={`/product/${related.slug}`}
                  className="bg-white border border-soft-pink rounded-[2rem] p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group flex flex-col h-full"
                >
                  <div className="bg-gradient-to-b from-white to-cute-bg rounded-2xl h-48 flex items-center justify-center p-6 mb-6">
                    <img
                      src={
                        related.defaultVariant?.image_url ||
                        related.image_url ||
                        "https://placehold.co/400x400/ffdae9/f24c82?text=Pink+Labs"
                      }
                      alt={related.name}
                      className="max-h-full object-contain group-hover:scale-110 transition-transform duration-500 drop-shadow-md"
                    />
                  </div>
                  <h3 className="font-heading font-bold text-xl text-doll-text mb-2 line-clamp-2">
                    {related.name}
                  </h3>
                  <div className="mt-auto pt-4 flex items-center justify-between">
                    <span className="text-sm font-bold text-doll-text/50 uppercase tracking-wider">
                      {related.defaultVariant?.size_label}
                    </span>
                    <span className="font-bold text-lg text-hot-pink">
                      {formatPrice(related.defaultVariant?.price || 0)}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

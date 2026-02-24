import { X, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../lib/CartContext";
import { Link } from "react-router-dom";

export default function CartDrawer() {
  const { cart, removeFromCart, cartTotal, isCartOpen, setIsCartOpen } =
    useCart();

  return (
    <>
      {/* Dark Overlay for the background */}
      <div
        className={`fixed inset-0 bg-doll-text/20 backdrop-blur-sm z-50 transition-opacity duration-300 ${isCartOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={() => setIsCartOpen(false)}
      />

      {/* The Pink Glass Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white/90 backdrop-blur-md border-l-2 border-soft-pink shadow-2xl z-50 transform transition-transform duration-500 flex flex-col ${isCartOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-soft-pink bg-cute-bg">
          <h2 className="font-heading text-2xl text-hot-pink flex items-center gap-2">
            <ShoppingBag /> Your Haul
          </h2>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 bg-soft-pink text-hot-pink rounded-full hover:bg-hot-pink hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-grow overflow-y-auto p-6 flex flex-col gap-4">
          {cart.length === 0 ? (
            <div className="text-center text-doll-text/50 mt-10 flex flex-col items-center gap-4">
              <ShoppingBag size={48} className="text-soft-pink" />
              <p>Your bag is looking a little empty, doll! ✨</p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="text-hot-pink font-bold underline"
              >
                Keep Shopping
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 bg-cute-bg p-4 rounded-3xl border border-soft-pink"
              >
                <img
                  src={item.image_url}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-2xl"
                />
                <div className="flex-grow flex flex-col justify-center">
                  <h4 className="font-bold text-doll-text text-sm">
                    {item.name}
                  </h4>
                  <p className="text-hot-pink font-bold">${item.price}</p>
                  <p className="text-xs text-doll-text/60">
                    Qty: {item.quantity}
                  </p>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-doll-text/40 hover:text-hot-pink transition-colors"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer / Checkout */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-soft-pink bg-white">
            <div className="flex justify-between items-center mb-6 font-heading text-xl text-doll-text">
              <span>Subtotal:</span>
              <span className="text-hot-pink font-bold">
                ${cartTotal.toFixed(2)}
              </span>
            </div>
            <Link
              to="/checkout"
              onClick={() => setIsCartOpen(false)}
              className="w-full bg-hot-pink text-white py-4 rounded-full font-bold text-lg flex justify-center hover:bg-bubblegum transition-colors shadow-lg shadow-hot-pink/30"
            >
              Checkout Now
            </Link>
          </div>
        )}
      </div>
    </>
  );
}

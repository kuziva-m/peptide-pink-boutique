import { Link } from "react-router-dom";
import { ShoppingBag, Heart, Menu } from "lucide-react";
import { useCart } from "../lib/CartContext"; // <-- 1. Import the cart context

export default function Navbar() {
  const { cartCount, setIsCartOpen } = useCart(); // <-- 2. Bring in the cart actions

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-soft-pink py-4 px-6">
      <div className="container mx-auto flex justify-between items-center">
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-hot-pink p-2 rounded-full transition-transform group-hover:scale-110">
            <Heart className="text-white fill-white" size={20} />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-2xl text-hot-pink leading-none">
              PINK
            </span>
            <span className="font-heading text-[10px] tracking-[0.2em] text-bubblegum">
              LABS
            </span>
          </div>
        </Link>

        {/* LINKS */}
        <div className="hidden md:flex gap-8 font-medium text-doll-text">
          {["Home", "Shop", "Science", "FAQ"].map((item) => (
            <Link
              key={item}
              to={`/${item.toLowerCase()}`}
              className="hover:text-hot-pink transition-colors relative after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-hot-pink after:left-0 after:-bottom-1 hover:after:w-full after:transition-all"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* ACTIONS */}
        <div className="flex items-center gap-4">
          {/* 3. Update this button to open the drawer and show the real count */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-hot-pink hover:bg-soft-pink rounded-full transition-colors cursor-pointer"
          >
            <ShoppingBag size={24} />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-bubblegum text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center border-2 border-white">
                {cartCount}
              </span>
            )}
          </button>

          <button className="md:hidden text-hot-pink">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
}

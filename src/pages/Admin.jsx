import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import ProductManager from "../components/admin/ProductManager";
import OrderManager from "../components/admin/OrderManager";
import {
  Package,
  ShoppingCart,
  LogOut,
  Loader2,
  ArrowRight,
  Heart,
} from "lucide-react";
import SEO from "../components/SEO";

export default function Admin() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [currentView, setCurrentView] = useState("orders");

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) alert(error.message);
    setAuthLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-cute-bg">
        <Loader2 className="animate-spin text-hot-pink" size={48} />
      </div>
    );
  }

  // --- STYLED LOGIN SCREEN ---
  if (!session) {
    return (
      <div className="min-h-screen flex w-full bg-white font-body text-doll-text">
        <SEO title="Admin Portal | Pink Labs" />

        {/* LEFT SIDE: Login Form */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 md:p-12 lg:p-20 relative z-10">
          <div className="max-w-md w-full mx-auto">
            {/* Logo Section */}
            <div className="mb-12 flex flex-col items-start gap-2">
              <div className="bg-hot-pink p-3 rounded-full mb-4">
                <Heart className="text-white fill-white" size={28} />
              </div>
              <h1 className="font-heading text-4xl font-bold text-hot-pink mb-2">
                Operations Portal
              </h1>
              <p className="text-doll-text/60 font-medium">
                Secure access for authorized laboratory personnel only.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-doll-text/50 tracking-wider pl-4">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="admin@pinklabs.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-4 bg-cute-bg border-2 border-soft-pink focus:border-hot-pink focus:bg-white outline-none transition-all font-medium text-doll-text placeholder-doll-text/30 rounded-2xl"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-doll-text/50 tracking-wider pl-4">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-4 bg-cute-bg border-2 border-soft-pink focus:border-hot-pink focus:bg-white outline-none transition-all font-medium text-doll-text placeholder-doll-text/30 rounded-2xl"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="group w-full bg-hot-pink text-white py-4 px-6 rounded-full font-bold text-lg hover:bg-bubblegum shadow-lg shadow-hot-pink/30 transition-all duration-300 flex items-center justify-between disabled:opacity-70 disabled:cursor-not-allowed mt-8 active:scale-95"
              >
                <span>
                  {authLoading ? "Authenticating..." : "Access System"}
                </span>
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>

        {/* RIGHT SIDE: Stylistic Image */}
        <div className="hidden lg:block w-1/2 bg-soft-pink relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-hot-pink/10 to-bubblegum/20 mix-blend-multiply"></div>
          <div className="absolute top-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-white/40 rounded-full blur-[80px] animate-pulse-glow"></div>

          <div className="absolute bottom-20 left-16 right-16 text-doll-text z-20 bg-white/60 backdrop-blur-md p-10 rounded-[3rem] border border-white/50 shadow-xl">
            <h2 className="font-heading text-5xl font-bold leading-tight mb-4 text-hot-pink">
              Laboratory <br />
              Control Center
            </h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-hot-pink to-bubblegum rounded-full mb-6"></div>
            <p className="font-medium text-doll-text/80 text-lg max-w-md">
              Manage inventory, process clinical requests, and oversee
              distribution from a centralized, secure environment.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // --- DASHBOARD SCREEN ---
  return (
    <div className="flex min-h-screen bg-cute-bg font-body text-doll-text">
      <SEO title="Dashboard | Pink Labs" />

      {/* SIDEBAR (Desktop) */}
      <aside className="w-72 bg-white flex flex-col hidden md:flex h-screen sticky top-0 border-r border-soft-pink shadow-sm">
        <div className="p-8 border-b border-soft-pink flex items-center gap-3">
          <div className="bg-hot-pink p-2 rounded-xl">
            <Heart className="text-white fill-white" size={20} />
          </div>
          <div>
            <h2 className="font-heading font-bold text-xl text-hot-pink leading-none">
              PINK LABS
            </h2>
            <p className="text-[10px] text-doll-text/50 uppercase tracking-widest font-bold mt-1">
              Admin Portal
            </p>
          </div>
        </div>

        <nav className="flex-1 p-6 space-y-3 mt-4">
          <button
            onClick={() => setCurrentView("orders")}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all font-bold ${
              currentView === "orders"
                ? "bg-hot-pink text-white shadow-lg shadow-hot-pink/30"
                : "bg-transparent text-doll-text/60 hover:text-hot-pink hover:bg-cute-bg"
            }`}
          >
            <ShoppingCart size={20} />
            <span>Orders</span>
          </button>

          <button
            onClick={() => setCurrentView("products")}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all font-bold ${
              currentView === "products"
                ? "bg-hot-pink text-white shadow-lg shadow-hot-pink/30"
                : "bg-transparent text-doll-text/60 hover:text-hot-pink hover:bg-cute-bg"
            }`}
          >
            <Package size={20} />
            <span>Products</span>
          </button>
        </nav>

        <div className="p-6 border-t border-soft-pink">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-5 py-4 rounded-2xl text-doll-text/50 hover:text-hot-pink hover:bg-cute-bg transition-colors font-bold"
          >
            <LogOut size={18} />
            <span>Secure Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-4 md:p-10 overflow-y-auto h-screen relative">
        {/* MOBILE HEADER */}
        <div className="flex justify-between items-center mb-6 md:hidden sticky top-0 bg-white/90 backdrop-blur-md z-20 p-4 rounded-2xl border border-soft-pink shadow-sm">
          <div className="flex items-center gap-2">
            <div className="bg-hot-pink p-1.5 rounded-lg">
              <Heart className="text-white fill-white" size={16} />
            </div>
            <span className="font-heading font-bold text-hot-pink">
              PINK LABS
            </span>
          </div>
          <button
            onClick={handleLogout}
            className="p-2 text-doll-text/40 hover:text-hot-pink bg-cute-bg rounded-xl"
          >
            <LogOut size={20} />
          </button>
        </div>

        {/* MOBILE TABS */}
        <div className="flex gap-3 mb-6 md:hidden">
          <button
            onClick={() => setCurrentView("orders")}
            className={`flex-1 py-4 text-sm font-bold rounded-2xl transition-all ${
              currentView === "orders"
                ? "bg-hot-pink text-white shadow-md shadow-hot-pink/20"
                : "bg-white text-doll-text/60 border border-soft-pink"
            }`}
          >
            Orders
          </button>
          <button
            onClick={() => setCurrentView("products")}
            className={`flex-1 py-4 text-sm font-bold rounded-2xl transition-all ${
              currentView === "products"
                ? "bg-hot-pink text-white shadow-md shadow-hot-pink/20"
                : "bg-white text-doll-text/60 border border-soft-pink"
            }`}
          >
            Products
          </button>
        </div>

        <div className="max-w-7xl mx-auto">
          {currentView === "orders" ? <OrderManager /> : <ProductManager />}
        </div>
      </main>
    </div>
  );
}

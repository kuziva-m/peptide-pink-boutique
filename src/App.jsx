import { Routes, Route } from "react-router-dom";
import { CartProvider } from "./lib/CartContext"; // Import the provider
import Navbar from "./components/Navbar";
import Hero from "./components/home/Hero";
import Home from "./pages/Home";
import CartDrawer from "./components/CartDrawer";

function App() {
  return (
    <CartProvider>
      {" "}
      <CartDrawer />
      {/* Wrap the whole app here */}
      <div className="min-h-screen flex flex-col bg-cute-bg">
        <Navbar />

        <main className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <Home />
                </>
              }
            />
            <Route
              path="/shop"
              element={
                <div className="py-20 text-center font-heading text-4xl">
                  Shop Coming Soon! ✨
                </div>
              }
            />
          </Routes>
        </main>

        <footer className="bg-white border-t border-soft-pink py-12 text-center text-doll-text/50 text-xs">
          © {new Date().getFullYear()} Pink Labs Boutique.
        </footer>
      </div>
    </CartProvider>
  );
}

export default App;

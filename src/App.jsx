import { Routes, Route, useLocation } from "react-router-dom";
import { CartProvider } from "./lib/CartContext";
import Navbar from "./components/Navbar";
import Hero from "./components/home/Hero";
import Home from "./pages/Home";
import CartDrawer from "./components/CartDrawer";
import Shop from "./pages/Shop";
import Admin from "./pages/Admin";
import Product from "./pages/Product"; // <-- 1. Imported the new Product page!

function App() {
  const location = useLocation();

  // Hide the navigation, footer, and cart on the Admin portal
  const hideLayoutRoutes = ["/admin"];
  const isHiddenRoute = hideLayoutRoutes.some((route) =>
    location.pathname.startsWith(route),
  );

  return (
    <CartProvider>
      {/* Only show the Cart Drawer if we aren't in the Admin portal */}
      {!isHiddenRoute && <CartDrawer />}

      <div className="min-h-screen flex flex-col bg-cute-bg">
        {/* Only show the Navbar if we aren't in the Admin portal */}
        {!isHiddenRoute && <Navbar />}

        <main className="flex-grow">
          <Routes>
            {/* Home Page Route */}
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <Home />
                </>
              }
            />

            {/* Shop Catalog Route */}
            <Route path="/shop" element={<Shop />} />
            <Route path="/home" element={<Home />} />

            {/* ✨ Individual Product Details Route ✨ */}
            <Route path="/product/:slug" element={<Product />} />

            {/* Secure Admin Portal Route */}
            <Route path="/admin" element={<Admin />} />

            {/* 404 / Placeholder Route */}
            <Route
              path="*"
              element={
                <div className="py-32 text-center font-heading text-4xl text-hot-pink">
                  Page Not Found ✨
                </div>
              }
            />
          </Routes>
        </main>

        {/* Only show the Footer if we aren't in the Admin portal */}
        {!isHiddenRoute && (
          <footer className="bg-white border-t border-soft-pink py-12 text-center text-doll-text/60 text-sm font-bold tracking-widest uppercase">
            © {new Date().getFullYear()} Pink Labs. Excellence in Research.
          </footer>
        )}
      </div>
    </CartProvider>
  );
}

export default App;

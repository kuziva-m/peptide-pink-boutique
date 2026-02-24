import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-soft-pink">
      {/* Decorative Bubbles */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-white/40 rounded-full blur-2xl animate-float" />
      <div className="absolute bottom-20 right-20 w-64 h-64 bg-bubblegum/20 rounded-full blur-3xl animate-pulse" />

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <h1 className="text-5xl md:text-8xl mb-6 leading-tight drop-shadow-sm text-doll-text">
          Science is <br />
          <span className="inline-block bg-hot-pink text-white px-6 py-2 rounded-bubbly -rotate-2 shadow-lg">
            Better in Pink
          </span>
        </h1>

        <p className="text-lg md:text-2xl text-doll-text/80 mb-10 font-medium max-w-2xl mx-auto italic">
          High-purity research peptides for the girls who prioritize their glow
          and their goals. ✨
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/shop"
            className="bg-hot-pink text-white px-10 py-4 rounded-full text-xl font-bold shadow-xl shadow-hot-pink/30 hover:bg-bubblegum hover:-translate-y-1 transition-all active:scale-95"
          >
            Start Your Journey 🛍️
          </Link>
          <Link
            to="/research"
            className="bg-white text-hot-pink border-2 border-hot-pink px-10 py-4 rounded-full text-xl font-bold hover:bg-soft-pink transition-all"
          >
            The Science
          </Link>
        </div>
      </div>
    </section>
  );
}

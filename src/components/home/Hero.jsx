import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] lg:min-h-screen flex flex-col lg:flex-row bg-cute-bg overflow-hidden">
      {/* Subtle Background Glow behind the text to make it pop */}
      <div className="absolute top-1/2 left-[35%] w-[600px] h-[600px] bg-white rounded-full blur-[120px] pointer-events-none opacity-60 transform -translate-x-1/2 -translate-y-1/2" />

      {/* --- LEFT SIDE: CENTERED TEXT & BUTTONS (70%) --- */}
      <div className="w-full lg:w-[70%] flex flex-col justify-center items-center text-center p-6 lg:p-20 relative z-10 min-h-[60vh] lg:min-h-screen">
        {/* The Massive Headline */}
        <h1 className="font-heading font-extrabold text-doll-text leading-none mb-6">
          <span className="text-7xl md:text-8xl lg:text-[10rem] tracking-tight block drop-shadow-sm">
            GlowPeps
          </span>
          <span className="block text-2xl md:text-4xl text-hot-pink tracking-[0.4em] uppercase mt-6">
            Australia
          </span>
        </h1>

        {/* The Subtext */}
        <p className="text-xl md:text-3xl text-doll-text/80 mt-8 mb-12 max-w-2xl font-medium leading-relaxed">
          The done for you peptides stack to help you glow up in every part of
          your life.
        </p>

        {/* The Call to Action */}
        <Link
          to="/shop"
          className="group flex items-center gap-3 bg-hot-pink text-doll-text px-12 py-5 rounded-full font-bold text-xl hover:bg-white transition-all duration-300 shadow-xl shadow-hot-pink/30 border-2 border-transparent hover:border-hot-pink"
        >
          Shop The Stack{" "}
          <ArrowRight className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* --- RIGHT SIDE: FULL HEIGHT WOMAN IMAGE (30%) --- */}
      {/* On desktop, this is absolutely positioned to perfectly span 100% of the section's height */}
      <div className="w-full lg:absolute lg:top-0 lg:right-0 lg:w-[30%] lg:h-full flex justify-center items-end pointer-events-none relative">
        {/* THE PINK GLOWING DIVIDER LINE */}
        {/* Spans the top on mobile, and the left edge on desktop */}
        <div className="absolute top-0 left-0 w-full h-1.5 lg:w-1.5 lg:h-full bg-hot-pink shadow-[0_10px_20px_rgba(255,196,214,0.8)] lg:shadow-[-20px_0_40px_rgba(255,196,214,0.6)] z-20" />

        <img
          src="/hero-model.png"
          alt="GlowPeps Australia"
          className="w-full h-[50vh] lg:h-full object-cover object-bottom drop-shadow-2xl"
        />
      </div>
    </section>
  );
}

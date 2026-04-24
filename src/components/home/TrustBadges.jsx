import {
  Lightbulb,
  Sparkles,
  Droplets,
  Microscope,
  TrendingUp,
  ClipboardList,
} from "lucide-react";

export default function TrustBadges() {
  return (
    <section className="bg-white py-24 lg:py-32 border-b border-soft-pink relative z-20">
      <div className="container mx-auto px-6">
        {/* The Bold Centered Headline */}
        <div className="text-center mb-20 max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-doll-text leading-tight">
            Why GLOW-PEPS is the go-to for research peptides
          </h2>
        </div>

        {/* 2-Column Layout for the 6 Bubbles */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10 lg:gap-y-12">
          {/* --- LEFT SIDE --- */}
          <div className="space-y-10 lg:space-y-12">
            {/* Bubble 1 */}
            <div className="flex items-center gap-6 group">
              <div className="w-20 h-20 shrink-0 bg-cute-bg rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500 border-2 border-soft-pink shadow-sm">
                <Lightbulb size={32} className="text-hot-pink" />
              </div>
              <h3 className="font-heading font-bold text-doll-text text-2xl lg:text-3xl">
                Guidance & education
              </h3>
            </div>

            {/* Bubble 2 */}
            <div className="flex items-center gap-6 group">
              <div className="w-20 h-20 shrink-0 bg-cute-bg rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500 border-2 border-soft-pink shadow-sm">
                <Sparkles size={32} className="text-hot-pink" />
              </div>
              <h3 className="font-heading font-bold text-doll-text text-2xl lg:text-3xl">
                Designed specifically for women
              </h3>
            </div>

            {/* Bubble 3 */}
            <div className="flex items-center gap-6 group">
              <div className="w-20 h-20 shrink-0 bg-cute-bg rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500 border-2 border-soft-pink shadow-sm">
                <Droplets size={32} className="text-hot-pink" />
              </div>
              <h3 className="font-heading font-bold text-doll-text text-2xl lg:text-3xl">
                No math or complex mixing
              </h3>
            </div>
          </div>

          {/* --- RIGHT SIDE --- */}
          <div className="space-y-10 lg:space-y-12">
            {/* Bubble 4 */}
            <div className="flex items-center gap-6 group">
              <div className="w-20 h-20 shrink-0 bg-cute-bg rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500 border-2 border-soft-pink shadow-sm">
                <Microscope size={32} className="text-hot-pink" />
              </div>
              <h3 className="font-heading font-bold text-doll-text text-2xl lg:text-3xl">
                Quality sourced & verified
              </h3>
            </div>

            {/* Bubble 5 */}
            <div className="flex items-center gap-6 group">
              <div className="w-20 h-20 shrink-0 bg-cute-bg rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500 border-2 border-soft-pink shadow-sm">
                <TrendingUp size={32} className="text-hot-pink" />
              </div>
              <h3 className="font-heading font-bold text-doll-text text-2xl lg:text-3xl">
                Built for the long game
              </h3>
            </div>

            {/* Bubble 6 */}
            <div className="flex items-center gap-6 group">
              <div className="w-20 h-20 shrink-0 bg-cute-bg rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500 border-2 border-soft-pink shadow-sm">
                <ClipboardList size={32} className="text-hot-pink" />
              </div>
              <h3 className="font-heading font-bold text-doll-text text-2xl lg:text-3xl">
                Clearly defined protocols
              </h3>
            </div>
          </div>
        </div>

        {/* The Bottom Footer Text */}
        <div className="text-center mt-24">
          <p className="text-2xl md:text-3xl text-doll-text/80 font-medium italic">
            ...because your research deserves precision you can depend on.
          </p>
        </div>
      </div>
    </section>
  );
}

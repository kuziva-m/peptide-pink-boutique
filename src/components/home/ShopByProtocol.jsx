import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { supabase } from "../../lib/supabase";

export default function ShopByProtocol() {
  const [vialImages, setVialImages] = useState([]);

  useEffect(() => {
    async function fetchFeaturedVials() {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("in_stock", true)
        .limit(10);

      if (!error && data) {
        const validImages = data
          .map((product) => product.image_url || product.image)
          .filter(Boolean)
          .slice(0, 2);

        if (validImages.length === 2) {
          setVialImages(validImages);
        } else {
          setVialImages([
            "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b?q=80&w=600&auto=format&fit=crop",
          ]);
        }
      }
    }
    fetchFeaturedVials();
  }, []);

  const stacks = [
    "THE QUIET MIND",
    "PRETTY PRIVILLEGE",
    "FOREVER YOUNG",
    "HEAL",
    "FEMININE FLOW",
    "LEAN & SCULPT",
    "HER 2.0",
  ];

  return (
    <section className="bg-[#FAF9F9] py-24 lg:py-32 px-6 relative overflow-hidden border-y border-soft-pink">
      <div className="container mx-auto max-w-7xl">
        {/* Keep items-stretch so both columns span full height, allowing vertical positioning */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-stretch">
          {/* --- LEFT SIDE: CENTERED HEADINGS & MASSIVE VISUALS --- */}
          <div className="flex flex-col justify-center items-center text-center relative z-10 w-full min-h-[60vh] lg:min-h-[80vh]">
            <div className="w-full">
              {/* Soft 3D/Outlined Feminine Headline */}
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold text-hot-pink uppercase tracking-wide drop-shadow-[3px_3px_0px_rgba(252,231,236,1)] mb-6">
                No More Guessing
              </h2>

              {/* Minimal Editorial Subheading */}
              <p className="text-doll-text uppercase tracking-[0.25em] font-bold text-sm md:text-base opacity-90 max-w-xl mx-auto">
                Take the quiz to find your perfect stack today
              </p>
            </div>

            {/* Overlapping Vial Visuals - SCALED MASSIVELY AND TIGHTENED */}
            <div className="relative mt-16 w-full h-[450px] md:h-[600px] lg:h-[700px] flex items-center justify-center group">
              {/* Massive soft background glow to anchor the products */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white rounded-full blur-[100px] opacity-90 z-0 transition-opacity duration-700 group-hover:opacity-100"></div>

              {/* 1. Syringe Accent - LEFT (Massive) */}
              <img
                src="/syringe.png"
                alt="Precision Syringe Left"
                className="absolute z-0 w-32 md:w-48 lg:w-64 h-auto object-contain opacity-40 left-[-5%] lg:left-[0%] top-[10%] drop-shadow-sm transition-transform duration-700 group-hover:-translate-y-2"
              />

              {/* 2. Syringe Accent - RIGHT 1 (Massive, Higher) */}
              <img
                src="/syringe.png"
                alt="Precision Syringe Right 1"
                className="absolute z-0 w-32 md:w-48 lg:w-64 h-auto object-contain opacity-30 left-[65%] lg:left-[60%] top-[0%] drop-shadow-sm transition-transform duration-700 group-hover:-translate-y-2"
              />

              {/* 3. Syringe Accent - RIGHT 2 (Massive, Lower) */}
              <img
                src="/syringe.png"
                alt="Precision Syringe Right 2"
                className="absolute z-0 w-32 md:w-48 lg:w-64 h-auto object-contain opacity-50 left-[80%] lg:left-[75%] top-[25%] drop-shadow-sm transition-transform duration-700 group-hover:-translate-y-2"
              />

              {/* PRIMARY VIAL - Pushed closer to center */}
              <img
                src={vialImages[0] || "/vial-1.png"}
                alt="Primary Protocol"
                className="absolute z-10 w-64 md:w-[380px] lg:w-[440px] h-auto object-contain drop-shadow-2xl left-[15%] lg:left-[18%] top-0 transition-transform duration-700 hover:-translate-y-4"
              />

              {/* SECONDARY VIAL - Overlapping heavily, touching the primary */}
              <img
                src={vialImages[1] || "/vial-2.png"}
                alt="Secondary Protocol"
                className="absolute z-20 w-64 md:w-[380px] lg:w-[440px] h-auto object-contain drop-shadow-[0_25px_40px_rgba(43,26,18,0.25)] left-[32%] lg:left-[35%] top-16 lg:top-24 transition-transform duration-700 hover:-translate-y-4"
              />
            </div>
          </div>

          {/* --- RIGHT SIDE: VERTICAL STACK LIST (PUSHED TO TOP) --- */}
          {/* justify-start pushes items to the absolute top of the flex container */}
          <div className="flex flex-col justify-start space-y-10 lg:space-y-12 relative z-10 pt-4 lg:pt-10">
            {stacks.map((stack, idx) => (
              <div
                key={idx}
                className="group flex items-center justify-center lg:justify-end gap-4 cursor-pointer"
              >
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-doll-text/80 group-hover:text-doll-text group-hover:-translate-x-2 transition-all duration-500 tracking-wide uppercase">
                  {stack}
                </h3>
                {/* Tiny pink directional arrow pointing toward the text */}
                <ArrowLeft
                  size={24}
                  strokeWidth={3}
                  className="text-hot-pink opacity-0 -translate-x-6 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

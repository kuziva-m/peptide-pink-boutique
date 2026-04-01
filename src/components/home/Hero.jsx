import { Link } from "react-router-dom";
import { Syringe, Beaker, Dna, TestTube, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-soft-pink to-cute-bg">
      {/* --- LAYER 1: DEEP BACKGROUND GLOWS --- */}
      <div className="absolute top-10 left-[-10%] w-64 h-64 md:w-96 md:h-96 bg-white/60 rounded-full animate-pulse-glow" />
      <div
        className="absolute bottom-10 right-[-10%] w-80 h-80 md:w-[30rem] md:h-[30rem] bg-bubblegum/30 rounded-full animate-pulse-glow"
        style={{ animationDelay: "2s" }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-3xl bg-hot-pink/5 rounded-full blur-[100px] animate-pulse" />

      {/* --- LAYER 2: MASSIVE FLOATING LAB ICONS (VISIBLE ON MOBILE) --- */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <Syringe
          size={160}
          strokeWidth={1}
          className="absolute top-[10%] left-[5%] text-hot-pink/15 animate-drift-1"
        />
        <Beaker
          size={200}
          strokeWidth={1}
          className="absolute bottom-[15%] right-[5%] text-hot-pink/20 animate-drift-2"
        />
        <Dna
          size={140}
          strokeWidth={1.5}
          className="absolute top-[20%] right-[10%] text-bubblegum/25 animate-float-extreme"
          style={{ animationDelay: "1s" }}
        />
        <TestTube
          size={180}
          strokeWidth={1}
          className="absolute bottom-[20%] left-[10%] text-hot-pink/15 animate-drift-1"
          style={{ animationDelay: "3s" }}
        />
        <Sparkles
          size={100}
          strokeWidth={1}
          className="absolute top-[40%] left-[80%] text-white/50 animate-spin-slow"
        />
        <Sparkles
          size={80}
          strokeWidth={1}
          className="absolute top-[60%] left-[20%] text-hot-pink/20 animate-spin-slow"
          style={{ animationDirection: "reverse" }}
        />
      </div>

      {/* --- LAYER 3: FOREGROUND CONTENT --- */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-16 md:mt-0 backdrop-blur-[2px] bg-white/10 p-8 md:p-16 rounded-[3rem] border border-white/40 shadow-2xl shadow-hot-pink/10">
        <h1 className="text-6xl md:text-8xl lg:text-[7rem] mb-8 leading-[1.1] drop-shadow-md text-doll-text font-bold">
          Premium Grade <br />
          <span className="relative inline-block mt-4">
            <span className="absolute -inset-2 bg-hot-pink/20 blur-xl rounded-full"></span>
            <span className="relative inline-block bg-gradient-to-r from-hot-pink to-bubblegum text-white px-8 py-3 rounded-2xl -rotate-2 shadow-xl border border-white/30 transform hover:rotate-0 hover:scale-105 transition-all duration-500">
              Peptides
            </span>
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-doll-text/90 mb-12 font-medium max-w-3xl mx-auto leading-relaxed">
          High-purity compounds formulated for clinical excellence. Access the
          gold standard in laboratory research with industry-leading quality
          control and transparent testing.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Link
            to="/shop"
            className="group relative w-full sm:w-auto bg-hot-pink text-white px-12 py-5 rounded-2xl text-xl font-bold shadow-xl shadow-hot-pink/30 hover:bg-bubblegum transition-all duration-300 active:scale-95 overflow-hidden"
          >
            <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-black"></span>
            <span className="relative flex items-center justify-center gap-3">
              Shop The Collection
              <Sparkles className="group-hover:animate-spin-slow" size={24} />
            </span>
          </Link>
          <Link
            to="/research"
            className="w-full sm:w-auto bg-white/80 backdrop-blur-md text-hot-pink border-2 border-hot-pink/50 px-12 py-5 rounded-2xl text-xl font-bold hover:bg-white hover:border-hot-pink hover:shadow-lg transition-all duration-300 flex justify-center items-center"
          >
            View Lab Reports
          </Link>
        </div>
      </div>
    </section>
  );
}

import { ArrowRight, ShieldCheck, Truck, Sparkles } from "lucide-react";

export default function Hero({ onShopNow }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/70 via-white to-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-100/80 text-indigo-700 text-xs font-semibold mb-5">
            <Sparkles className="w-3.5 h-3.5" /> New Season Collection 2026
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Elevated essentials for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
              modern living.
            </span>
          </h1>
          <p className="mt-4 text-slate-600 text-base sm:text-lg max-w-lg">
            Curated tech, minimalist accessories, and warm home pieces—backed by
            instant store assistance and automated order tracking.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              onClick={onShopNow}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 shadow-md shadow-indigo-200 transition cursor-pointer"
            >
              Explore Collection <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-8 flex flex-wrap gap-6 text-xs font-medium text-slate-500">
            <span className="flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-emerald-600" /> Free Shipping $100+
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-indigo-600" /> 30-Day Returns
            </span>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-indigo-100 border border-slate-100 bg-white">
            <img
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80"
              alt="Lumière Featured Product"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

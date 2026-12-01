import { X, Star, ShoppingCart, Package, Check } from "lucide-react";

export default function ProductDetailModal({ product, onClose, onAddToCart }) {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-100 grid md:grid-cols-2 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 text-slate-600 hover:bg-slate-100 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="bg-slate-50 aspect-square md:aspect-auto">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              {product.category}
            </span>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              {product.name}
            </h2>
            <div className="mt-2 flex items-center gap-3 text-sm">
              <span className="flex items-center gap-1 font-semibold text-amber-500">
                <Star className="w-4 h-4 fill-amber-400" /> {product.rating}
              </span>
              <span className="text-slate-300">|</span>
              <span className="flex items-center gap-1 text-emerald-600 font-medium">
                <Package className="w-4 h-4" /> {product.stock} available
              </span>
            </div>

            <p className="mt-4 text-sm text-slate-600 leading-relaxed">
              {product.description}
            </p>

            <ul className="mt-4 space-y-1.5 text-xs text-slate-500">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-500" /> Free express shipping over $100
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-500" /> 30-day hassle-free returns
              </li>
            </ul>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400">Price</p>
              <p className="text-2xl font-bold text-slate-900">
                $${product.price.toFixed(2)}
              </p>
            </div>
            <button
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 shadow-md shadow-indigo-200 transition cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" /> Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

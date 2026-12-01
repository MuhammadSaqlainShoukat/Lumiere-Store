import { Star, ShoppingCart, Eye } from "lucide-react";

export default function ProductCard({ product, onAddToCart, onViewDetails }) {
  return (
    <div className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden hover:shadow-xl hover:shadow-slate-200/60 hover:-translate-y-0.5 transition-all duration-200 flex flex-col">
      <div className="relative aspect-[4/3] bg-slate-50 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur text-xs font-semibold text-slate-700 shadow-sm">
          {product.category}
        </span>
        <button
          onClick={() => onViewDetails(product)}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-slate-700 hover:bg-indigo-600 hover:text-white shadow-sm transition cursor-pointer"
          title="Quick View"
        >
          <Eye className="w-4 h-4" />
        </button>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
          <span className="flex items-center gap-1 font-medium text-amber-500">
            <Star className="w-3.5 h-3.5 fill-amber-400" /> {product.rating}
          </span>
          <span className={product.stock < 10 ? "text-rose-600 font-medium" : ""}>
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </span>
        </div>

        <h3
          onClick={() => onViewDetails(product)}
          className="font-semibold text-slate-900 text-base leading-snug hover:text-indigo-600 cursor-pointer line-clamp-1"
        >
          {product.name}
        </h3>
        <p className="mt-1.5 text-xs text-slate-500 line-clamp-2 flex-1">
          {product.description}
        </p>

        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-lg font-bold text-slate-900">
            $${product.price.toFixed(2)}
          </span>
          <button
            onClick={() => onAddToCart(product)}
            disabled={product.stock === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 disabled:bg-slate-300 transition cursor-pointer"
          >
            <ShoppingCart className="w-3.5 h-3.5" /> Add
          </button>
        </div>
      </div>
    </div>
  );
}

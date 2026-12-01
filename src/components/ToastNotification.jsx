import { CheckCircle2, X } from "lucide-react";

export default function ToastNotification({ toast, onDismiss }) {
  if (!toast) return null;

  return (
    <div className="fixed top-20 right-5 z-50 max-w-sm bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3 animate-fade-in">
      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
      <p className="text-xs sm:text-sm font-medium flex-1">{toast}</p>
      <button
        onClick={onDismiss}
        className="text-slate-400 hover:text-white cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

import { useState } from "react";
import { X, CheckCircle2, CreditCard, Lock } from "lucide-react";

export default function CheckoutModal({ isOpen, onClose, cart, onPlaceOrder }) {
  const [form, setForm] = useState({ name: "", email: "", address: "" });
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal >= 100 ? 0 : 9.99;
  const total = subtotal + shipping;

  const handleSubmit = (e) => {
    e.preventDefault();
    const order = onPlaceOrder({
      customer: form.name,
      email: form.email,
      address: form.address,
      total,
    });
    setConfirmedOrder(order);
  };

  const handleClose = () => {
    setConfirmedOrder(null);
    setForm({ name: "", email: "", address: "" });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:bg-slate-100 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {confirmedOrder ? (
          <div className="text-center py-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Order Confirmed!</h3>
            <p className="mt-2 text-sm text-slate-600">
              Thank you, <span className="font-semibold">{confirmedOrder.customer}</span>.
              An automated confirmation has been sent to{" "}
              <span className="font-medium text-indigo-600">{confirmedOrder.email}</span>.
            </p>
            <div className="mt-5 p-4 rounded-2xl bg-slate-50 border border-slate-100 text-left text-sm space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-500">Order ID:</span>
                <span className="font-bold text-slate-900">{confirmedOrder.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Total Paid:</span>
                <span className="font-bold text-emerald-600">
                  $${confirmedOrder.total.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Status:</span>
                <span className="font-medium text-indigo-600">Processing</span>
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-400">
              Tip: Ask the Lumière Assistant to track <strong>{confirmedOrder.id}</strong>!
            </p>
            <button
              onClick={handleClose}
              className="mt-6 w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 mb-5">
              <CreditCard className="w-5 h-5 text-indigo-600" />
              <h3 className="text-xl font-bold text-slate-900">Express Checkout</h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Muhammad Saqlain"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Shipping Address
                </label>
                <textarea
                  required
                  rows={2}
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="Street, City, Postal Code"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 outline-none"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-indigo-50/70 flex justify-between items-center text-sm">
                <span className="font-medium text-slate-700">Order Total</span>
                <span className="text-lg font-bold text-indigo-700">
                  $${total.toFixed(2)}
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 flex items-center justify-center gap-2 shadow-md shadow-indigo-200 cursor-pointer"
              >
                <Lock className="w-4 h-4" /> Place Order
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

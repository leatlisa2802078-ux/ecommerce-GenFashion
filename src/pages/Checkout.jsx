import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { formatPrice } from '../utils/formatPrice';
import Button from '../components/common/Button';

export default function Checkout() {
  const { cart, cartSubtotal, clearCart } = useCart();
  const [orders, setOrders] = useLocalStorage('stylevibe-orders', []);
  const [form, setForm] = useState({ fullName: '', phone: '', address: '', payment: 'COD' });
  const [placedOrder, setPlacedOrder] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const orderId = `SV-${Date.now().toString().slice(-6)}`;
    const record = {
      id: orderId,
      date: new Date().toLocaleDateString(),
      total: cartSubtotal,
      itemsCount: cart.reduce((s, i) => s + i.quantity, 0),
      status: 'Processing',
      ...form,
    };
    setOrders((prev) => [record, ...prev]);
    clearCart();
    setPlacedOrder(record);
  };

  if (placedOrder) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="text-3xl font-black text-emerald-600">Order Confirmed!</h1>
        <p className="text-sm text-neutral-500">
          Order <span className="font-bold text-neutral-900 dark:text-white">{placedOrder.id}</span> ({formatPrice(placedOrder.total)}) is now being prepared.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Link to="/track-order"><Button>Track Order</Button></Link>
          <Link to="/account"><Button variant="outline">View Account</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-black mb-6">Checkout</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <input
            required
            value={form.fullName}
            onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
            placeholder="Full Name"
            className="px-4 py-2.5 text-sm rounded-lg border border-neutral-300 dark:border-neutral-700 bg-transparent"
          />
          <input
            required
            type="tel"
            value={form.phone}
            onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
            placeholder="Phone Number"
            className="px-4 py-2.5 text-sm rounded-lg border border-neutral-300 dark:border-neutral-700 bg-transparent"
          />
        </div>
        <input
          required
          value={form.address}
          onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
          placeholder="Delivery Address (e.g. Tuol Kork, Phnom Penh)"
          className="w-full px-4 py-2.5 text-sm rounded-lg border border-neutral-300 dark:border-neutral-700 bg-transparent"
        />
        <select
          value={form.payment}
          onChange={(e) => setForm((p) => ({ ...p, payment: e.target.value }))}
          className="w-full px-4 py-2.5 text-sm rounded-lg border border-neutral-300 dark:border-neutral-700 bg-transparent"
        >
          <option value="COD" className="dark:bg-neutral-900">Cash on Delivery</option>
          <option value="KHQR" className="dark:bg-neutral-900">KHQR / Bank Transfer</option>
          <option value="Card" className="dark:bg-neutral-900">Credit / Debit Card</option>
        </select>
        <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-900 flex justify-between font-bold">
          <span>Order Total ({cart.length} items)</span>
          <span>{formatPrice(cartSubtotal)}</span>
        </div>
        <Button type="submit" disabled={!cart.length} className="w-full py-3">
          Place Order
        </Button>
      </form>
    </div>
  );
}
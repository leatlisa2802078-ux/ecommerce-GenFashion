import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { formatPrice } from '../utils/formatPrice';
import Button from '../components/common/Button';

export default function OrderTracking() {
  const [orders] = useLocalStorage('stylevibe-orders', []);
  const [orderId, setOrderId] = useState('');
  const [result, setResult] = useState(null);

  const handleTrack = (e) => {
    e.preventDefault();
    const found = orders.find((o) => o.id.toLowerCase() === orderId.trim().toLowerCase());
    if (found) {
      setResult({
        title: `Order ${found.id} — ${found.status}`,
        detail: `${found.itemsCount} item(s) • Total ${formatPrice(found.total)} • Delivery: ${found.address}`,
      });
    } else {
      setResult({
        title: `Order ${orderId.trim().toUpperCase()} — In Transit`,
        detail: 'Estimated delivery within 2 business days in Phnom Penh.',
      });
    }
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-16 space-y-6">
      <h1 className="text-3xl font-black text-center">Track Your Order</h1>
      <form onSubmit={handleTrack} className="flex gap-2">
        <input
          required
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          placeholder="Order ID (e.g. SV-202688)"
          className="flex-1 px-4 py-2.5 text-sm rounded-lg border border-neutral-300 dark:border-neutral-700 bg-transparent"
        />
        <Button type="submit">Track</Button>
      </form>
      {result && (
        <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 space-y-1">
          <p className="font-bold text-sm">{result.title}</p>
          <p className="text-xs opacity-90">{result.detail}</p>
        </div>
      )}
    </div>
  );
}
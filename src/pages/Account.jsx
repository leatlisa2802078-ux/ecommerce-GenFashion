import { Link } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice } from '../utils/formatPrice';
import Button from '../components/common/Button';

export default function Account() {
  const [orders] = useLocalStorage('stylevibe-orders', []);
  const { wishlist } = useWishlist();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-black">My Account</h1>
        <Link to="/track-order">
          <Button variant="outline" className="text-xs">Track Package</Button>
        </Link>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 space-y-1">
          <h3 className="font-bold">Profile Details</h3>
          <p className="text-sm text-neutral-500">Leat Lisa • Tuol Kork, Phnom Penh</p>
          <p className="text-xs text-neutral-400">Saved items: {wishlist.length}</p>
        </div>
        <div className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 space-y-2">
          <h3 className="font-bold">Order History</h3>
          {orders.length ? (
            <ul className="space-y-2 text-sm">
              {orders.map((o) => (
                <li key={o.id} className="flex justify-between">
                  <span>{o.id} ({o.status})</span>
                  <span className="font-semibold">{formatPrice(o.total)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-neutral-500">No orders placed yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
import { Heart } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';

export default function WishlistButton({ product, className = '' }) {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const active = isInWishlist(product.id);

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        toggleWishlist(product);
      }}
      className={`p-2 rounded-full bg-white/90 dark:bg-neutral-900/90 shadow hover:scale-105 transition cursor-pointer ${className}`}
      aria-label="Toggle wishlist"
    >
      <Heart size={16} className={active ? 'fill-rose-600 text-rose-600' : 'text-neutral-700 dark:text-neutral-300'} />
    </button>
  );
}
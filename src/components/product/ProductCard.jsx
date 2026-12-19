import { Link } from 'react-router-dom';
import { ShoppingBag, Eye } from 'lucide-react';
import Badge from '../common/Badge';
import WishlistButton from '../wishlist/WishlistButton';
import { formatPrice } from '../../utils/formatPrice';
import { getBrandName } from '../../utils/filterProducts';
import { useCart } from '../../context/CartContext';

export default function ProductCard({ product, onQuickView }) {
  const { addToCart } = useCart();

  return (
    <div className="group flex flex-col">
      <div
        className="relative aspect-4/5 rounded-xl overflow-hidden bg-neutral-100 dark:bg-neutral-900"
        style={{ aspectRatio: '4 / 5' }}
      >
        <Link to={`/product/${product.id}`}>
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
        </Link>
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {product.isFlashSale && <Badge variant="flash">Flash Sale</Badge>}
          {product.discount > 0 && <Badge variant="sale">-{product.discount}%</Badge>}
          {product.isNewArrival && <Badge variant="new">New</Badge>}
        </div>
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <WishlistButton product={product} />
          {onQuickView && (
            <button
              onClick={() => onQuickView(product)}
              className="p-2 rounded-full bg-white/90 dark:bg-neutral-900/90 shadow hover:scale-105 transition cursor-pointer"
              aria-label="Quick view"
            >
              <Eye size={16} />
            </button>
          )}
        </div>
        <button
          onClick={() => addToCart(product, product.sizes[0], product.colors[0], 1)}
          className="absolute bottom-3 left-3 right-3 py-2.5 bg-neutral-900/90 dark:bg-white/90 text-white dark:text-neutral-900 text-xs font-semibold rounded-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition flex items-center justify-center gap-2 cursor-pointer"
        >
          <ShoppingBag size={14} /> Quick Add
        </button>
      </div>
      <div className="mt-3 space-y-1">
        <p className="text-[11px] uppercase tracking-wider text-neutral-500">{getBrandName(product.brandId)}</p>
        <Link to={`/product/${product.id}`} className="text-sm font-medium hover:underline line-clamp-1">
          {product.name}
        </Link>
        <div className="flex items-center gap-2 text-sm">
          <span className="font-semibold">{formatPrice(product.price)}</span>
          {product.originalPrice > product.price && (
            <span className="text-xs text-neutral-400 line-through">{formatPrice(product.originalPrice)}</span>
          )}
        </div>
      </div>
    </div>
  );
}
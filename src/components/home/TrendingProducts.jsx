import { Link } from 'react-router-dom';
import { Flame } from 'lucide-react';
import { products } from '../../data/products';
import ProductGrid from '../product/ProductGrid';

export default function TrendingProducts({ onQuickView }) {
  const trendingItems = [...products]
    .filter((product) => product.isFlashSale || product.isPromotion)
    .sort((a, b) => (b.sales || 0) - (a.sales || 0))
    .slice(0, 4);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-neutral-500">
            Hot Right Now
          </p>
          <h2 className="text-2xl font-black flex items-center gap-2">
            <Flame className="text-amber-500" size={24} /> Trending &amp; Flash Sale
          </h2>
        </div>
        <Link
          to="/sale"
          className="text-sm font-medium text-rose-600 hover:underline"
        >
          Shop Sale
        </Link>
      </div>

      <ProductGrid products={trendingItems} onQuickView={onQuickView} />
    </section>
  );
}
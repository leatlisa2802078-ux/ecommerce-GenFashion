import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { products } from '../../data/products';
import ProductGrid from '../product/ProductGrid';

export default function NewArrivals({ onQuickView }) {
  const items = products.filter((product) => product.isNewArrival).slice(0, 4);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-neutral-500">Fresh Drops</p>
          <h2 className="text-2xl font-black flex items-center gap-2">
            <Sparkles className="text-emerald-600" size={22} /> New Arrivals
          </h2>
        </div>
        <Link to="/shop" className="text-sm font-medium underline hover:text-rose-600">
          See All
        </Link>
      </div>
      <ProductGrid products={items} onQuickView={onQuickView} />
    </section>
  );
}
import { Link } from 'react-router-dom';
import { products } from '../../data/products';
import ProductGrid from '../product/ProductGrid';

export default function BestSellers({ onQuickView }) {
  const items = products.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-black">Best Sellers</h2>
        <Link to="/shop" className="text-sm font-medium hover:underline">
          See All
        </Link>
      </div>
      <ProductGrid products={items} onQuickView={onQuickView} />
    </section>
  );
}

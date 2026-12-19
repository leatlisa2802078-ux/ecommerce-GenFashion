import { Link } from 'react-router-dom';
import { brands } from '../../data/brands';

export default function FeaturedBrands() {
  return (
    <section className="border-y border-neutral-200 dark:border-neutral-800 py-10 my-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-neutral-500">Partners</p>
            <h2 className="text-xl font-black">Featured Brands</h2>
          </div>
          <Link to="/shop" className="text-xs font-medium underline hover:text-rose-600">
            All Products
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {brands.map((brand) => (
            <Link
              key={brand.id}
              to={`/shop?q=${encodeURIComponent(brand.name)}`}
              className="flex items-center justify-center h-16 px-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/70 text-sm sm:text-base font-black tracking-widest uppercase text-neutral-700 dark:text-neutral-200 hover:border-neutral-900 dark:hover:border-white hover:text-neutral-950 dark:hover:text-white transition"
            >
              {brand.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
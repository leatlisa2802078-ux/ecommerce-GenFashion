import { Link } from 'react-router-dom';
import { categories } from '../../data/categories';

export default function CategorySection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="flex items-end justify-between mb-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-neutral-500">Collections</p>
          <h2 className="text-2xl font-black">Shop by Category</h2>
        </div>
        <Link to="/shop" className="text-sm font-medium underline hover:text-rose-600">
          View All
        </Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/${category.slug}`}
            className="relative aspect-3/4 rounded-2xl overflow-hidden group bg-neutral-100 dark:bg-neutral-900"
            style={{ aspectRatio: '3 / 4' }}
          >
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/75 via-transparent flex items-end p-4">
              <span className="text-white text-base font-bold">{category.name}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
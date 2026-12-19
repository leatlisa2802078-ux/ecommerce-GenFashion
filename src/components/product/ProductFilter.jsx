import { brands } from '../../data/brands';
import { categories } from '../../data/categories';

export default function ProductFilter({ filters, setFilters }) {
  return (
    <div className="space-y-6 text-sm">
      <div>
        <h4 className="font-semibold mb-2">Category</h4>
        <select
          value={filters.categoryId}
          onChange={(e) => setFilters((p) => ({ ...p, categoryId: e.target.value }))}
          className="w-full px-3 py-2 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-transparent"
        >
          <option value="all" className="dark:bg-neutral-900">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id} className="dark:bg-neutral-900">{c.name}</option>
          ))}
        </select>
      </div>
      <div>
        <h4 className="font-semibold mb-2">Brand</h4>
        <select
          value={filters.brandId}
          onChange={(e) => setFilters((p) => ({ ...p, brandId: e.target.value }))}
          className="w-full px-3 py-2 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-transparent"
        >
          <option value="all" className="dark:bg-neutral-900">All Brands</option>
          {brands.map((b) => (
            <option key={b.id} value={b.id} className="dark:bg-neutral-900">{b.name}</option>
          ))}
        </select>
      </div>
      <div>
        <h4 className="font-semibold mb-2">Max Price: ${filters.maxPrice || 200}</h4>
        <input
          type="range"
          min="20"
          max="200"
          value={filters.maxPrice || 200}
          onChange={(e) => setFilters((p) => ({ ...p, maxPrice: e.target.value }))}
          className="w-full accent-neutral-900 dark:accent-white"
        />
      </div>
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={filters.onlySale}
          onChange={(e) => setFilters((p) => ({ ...p, onlySale: e.target.checked }))}
          className="rounded"
        />
        Flash Sale & Promotions Only
      </label>
    </div>
  );
}
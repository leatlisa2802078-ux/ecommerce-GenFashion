export default function ProductSort({ sortBy, setSortBy }) {
  return (
    <select
      value={sortBy}
      onChange={(e) => setSortBy(e.target.value)}
      className="px-3 py-2 text-sm rounded-lg border border-neutral-300 dark:border-neutral-700 bg-transparent"
    >
      <option value="default" className="dark:bg-neutral-900">Featured</option>
      <option value="newest" className="dark:bg-neutral-900">Newest</option>
      <option value="best-selling" className="dark:bg-neutral-900">Best Selling</option>
      <option value="price-low" className="dark:bg-neutral-900">Price: Low to High</option>
      <option value="price-high" className="dark:bg-neutral-900">Price: High to Low</option>
    </select>
  );
}
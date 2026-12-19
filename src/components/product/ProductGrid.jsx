import ProductCard from './ProductCard';

export default function ProductGrid({ products, onQuickView }) {
  if (!products.length) {
    return (
      <div className="text-center py-16 text-neutral-500 text-sm">
        No products found matching your criteria.
      </div>
    );
  }
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
      ))}
    </div>
  );
}
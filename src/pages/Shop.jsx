import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products } from '../data/products';
import { filterProducts } from '../utils/filterProducts';
import { sortProducts } from '../utils/sortProducts';
import Breadcrumb from '../components/common/Breadcreumb';
import ProductGrid from '../components/product/ProductGrid';
import ProductFilter from '../components/product/ProductFilter';
import ProductSort from '../components/product/ProductSort';
import SearchBar from '../components/search/SearchBar';
import QuickView from '../components/product/QuickView';

export default function Shop({
  title = 'All Products',
  defaultCategoryId = 'all',
  defaultGender = 'all',
  onlySale = false,
}) {
  const [searchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState('default');
  const [quickView, setQuickView] = useState(null);
  const [filters, setFilters] = useState({
    categoryId: defaultCategoryId,
    gender: defaultGender,
    brandId: 'all',
    maxPrice: 200,
    onlySale,
    search: searchParams.get('q') || '',
  });

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      categoryId: defaultCategoryId,
      gender: defaultGender,
      onlySale,
      search: searchParams.get('q') || '',
    }));
  }, [defaultCategoryId, defaultGender, onlySale, searchParams]);

  const filtered = useMemo(
    () => sortProducts(filterProducts(products, filters), sortBy),
    [filters, sortBy]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumb items={[{ label: title }]} />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black">{title}</h1>
          <p className="text-xs text-neutral-500 mt-1">{filtered.length} products</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="flex-1 sm:w-64">
            <SearchBar
              value={filters.search}
              onChange={(val) => setFilters((p) => ({ ...p, search: val }))}
            />
          </div>
          <ProductSort sortBy={sortBy} setSortBy={setSortBy} />
        </div>
      </div>
      <div className="grid lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1">
          <ProductFilter filters={filters} setFilters={setFilters} />
        </aside>
        <div className="lg:col-span-3">
          <ProductGrid products={filtered} onQuickView={setQuickView} />
        </div>
      </div>
      <QuickView product={quickView} onClose={() => setQuickView(null)} />
    </div>
  );
}
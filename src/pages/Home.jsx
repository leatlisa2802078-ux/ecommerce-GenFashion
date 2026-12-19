import { useState } from 'react';
import HeroSlider from '../components/home/HeroSlider';
import CategorySection from '../components/home/CategorySection';
import TrendingProducts from '../components/home/TrendingProducts';
import FeaturedBrands from '../components/home/FeaturedBrands';
import NewArrivals from '../components/home/NewArrivals';
import BestSellers from '../components/home/BestSellers';
import Newsletter from '../components/home/Newsletter';
import QuickView from '../components/product/QuickView';

export default function Home() {
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  return (
    <>
      <HeroSlider />
      <CategorySection />
      <TrendingProducts onQuickView={setQuickViewProduct} />
      <FeaturedBrands />
      <NewArrivals onQuickView={setQuickViewProduct} />
      <BestSellers onQuickView={setQuickViewProduct} />
      <Newsletter />
      <QuickView
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </>
  );
}
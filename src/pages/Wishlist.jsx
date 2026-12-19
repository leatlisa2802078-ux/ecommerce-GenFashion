import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import ProductGrid from '../components/product/ProductGrid';
import QuickView from '../components/product/QuickView';
import Button from '../components/common/Button';

export default function Wishlist() {
  const { wishlist } = useWishlist();
  const [quickView, setQuickView] = useState(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-black mb-8">My Wishlist ({wishlist.length})</h1>
      {wishlist.length ? (
        <ProductGrid products={wishlist} onQuickView={setQuickView} />
      ) : (
        <div className="text-center py-16 space-y-4">
          <p className="text-neutral-500 text-sm">You have no saved items yet.</p>
          <Link to="/shop"><Button>Browse Products</Button></Link>
        </div>
      )}
      <QuickView product={quickView} onClose={() => setQuickView(null)} />
    </div>
  );
}
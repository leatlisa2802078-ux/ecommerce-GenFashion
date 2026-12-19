import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { products } from '../data/products';
import { getBrandName } from '../utils/filterProducts';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';
import Breadcrumb from '../components/common/Breadcreumb';
import ProductGallery from '../components/product/ProductGallery';
import ProductVariants from '../components/product/ProductVariants';
import ProductReviews from '../components/product/ProductReviews';
import WishlistButton from '../components/wishlist/WishlistButton';
import Button from '../components/common/Button';

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id)) || products[0];
  const { addToCart } = useCart();
  const [size, setSize] = useState(product.sizes[0]);
  const [color, setColor] = useState(product.colors[0]);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product, size, color, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumb items={[{ label: 'Shop', path: '/shop' }, { label: product.name }]} />
      <div className="grid md:grid-cols-2 gap-10">
        <ProductGallery images={product.images} name={product.name} />
        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">{getBrandName(product.brandId)}</p>
            <h1 className="text-3xl font-black mt-1">{product.name}</h1>
            <div className="flex items-center gap-3 mt-3">
              <span className="text-2xl font-bold">{formatPrice(product.price)}</span>
              {product.originalPrice > product.price && (
                <span className="text-neutral-400 line-through">{formatPrice(product.originalPrice)}</span>
              )}
              {product.stock > 0 && (
                <span className="text-xs text-emerald-600 font-medium">{product.stock} in stock</span>
              )}
            </div>
          </div>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">{product.description}</p>
          <ProductVariants
            sizes={product.sizes}
            colors={product.colors}
            selectedSize={size}
            setSelectedSize={setSize}
            selectedColor={color}
            setSelectedColor={setColor}
          />
          <div className="flex items-center gap-3 pt-2">
            <Button onClick={handleAdd} className="flex-1 py-3">
              {added ? 'Added to Bag ✓' : 'Add to Bag'}
            </Button>
            <WishlistButton product={product} className="p-3 border border-neutral-300 dark:border-neutral-700" />
          </div>
          {product.flashSaleEnd && (
            <p className="text-xs text-amber-600 font-medium">
              Flash sale ends: {new Date(product.flashSaleEnd).toLocaleString()}
            </p>
          )}
        </div>
      </div>
      <ProductReviews sales={product.sales} />
    </div>
  );
}
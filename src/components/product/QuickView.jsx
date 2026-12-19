 import { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import ProductVariants from './ProductVariants';
import { getBrandName } from '../../utils/filterProducts';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';

export default function QuickView({ product, onClose }) {
  const { addToCart } = useCart();
  const [size, setSize] = useState(product?.sizes?.[0] || 'M');
  const [color, setColor] = useState(product?.colors?.[0] || 'Black');

  useEffect(() => {
    if (product) {
      setSize(product.sizes?.[0] || 'M');
      setColor(product.colors?.[0] || 'Black');
    }
  }, [product]);

  if (!product) return null;

  return (
    <Modal isOpen={!!product} onClose={onClose} title="Quick View">
      <div className="grid sm:grid-cols-2 gap-6">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full aspect-4/5 object-cover rounded-xl"
          style={{ aspectRatio: '4 / 5' }}
        />
        <div className="flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <p className="text-xs uppercase text-neutral-500">{getBrandName(product.brandId)}</p>
            <h2 className="text-xl font-bold">{product.name}</h2>
            <p className="text-lg font-semibold">{formatPrice(product.price)}</p>
            <p className="text-xs text-neutral-500 leading-relaxed">{product.description}</p>
            <ProductVariants
              sizes={product.sizes}
              colors={product.colors}
              selectedSize={size}
              setSelectedSize={setSize}
              selectedColor={color}
              setSelectedColor={setColor}
            />
          </div>
          <Button
            onClick={() => {
              addToCart(product, size, color, 1);
              onClose();
            }}
            className="w-full"
          >
            Add to Bag
          </Button>
        </div>
      </div>
    </Modal>
  );
}
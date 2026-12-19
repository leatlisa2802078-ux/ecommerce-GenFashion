import { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/formatPrice';
import { coupons } from '../../data/coupons';
import Button from '../common/Button';

export default function CartSummary({ subtotal }) {
  const [code, setCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const shipping = subtotal > 75 || subtotal === 0 ? 0 : 8;
  const total = subtotal - (subtotal * discount) / 100 + shipping;

  const applyCoupon = (e) => {
    e.preventDefault();
    const match = coupons.find((c) => c.code === code.trim().toUpperCase());
    setDiscount(match ? match.discountPercent : 0);
  };

  return (
    <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-900 space-y-4 h-fit">
      <h3 className="font-bold text-lg">Order Summary</h3>
      <form onSubmit={applyCoupon} className="flex gap-2">
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Promo code (STYLE10)"
          className="flex-1 px-3 py-2 text-xs rounded-lg border border-neutral-300 dark:border-neutral-700 bg-transparent"
        />
        <Button type="submit" variant="outline" className="text-xs px-3 py-2">Apply</Button>
      </form>
      <div className="space-y-2 text-sm border-t border-neutral-200 dark:border-neutral-800 pt-4">
        <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
        {discount > 0 && <div className="flex justify-between text-emerald-600"><span>Discount ({discount}%)</span><span>-{formatPrice((subtotal * discount) / 100)}</span></div>}
        <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span></div>
        <div className="flex justify-between font-bold text-base pt-2 border-t border-neutral-200 dark:border-neutral-800">
          <span>Total</span><span>{formatPrice(total)}</span>
        </div>
      </div>
      <Link to="/checkout" className="block"><Button className="w-full">Proceed to Checkout</Button></Link>
    </div>
  );
}
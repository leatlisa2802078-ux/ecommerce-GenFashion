import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';
import Button from '../components/common/Button';

export default function Cart() {
  const { cart, cartSubtotal, clearCart } = useCart();

  if (!cart.length) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="text-2xl font-bold">Your Bag is Empty</h1>
        <p className="text-sm text-neutral-500">Explore our latest arrivals and find something you love.</p>
        <Link to="/shop"><Button>Continue Shopping</Button></Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-black">Shopping Bag</h1>
        <button onClick={clearCart} className="text-xs text-rose-600 hover:underline cursor-pointer">
          Clear Bag
        </button>
      </div>
      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          {cart.map((item, i) => (
            <CartItem key={`${item.id}-${item.size}-${item.color}-${i}`} item={item} />
          ))}
        </div>
        <CartSummary subtotal={cartSubtotal} />
      </div>
    </div>
  );
}
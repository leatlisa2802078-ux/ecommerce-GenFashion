import { Trash2, Minus, Plus } from 'lucide-react';
import { formatPrice } from '../../utils/formatPrice';
import { useCart } from '../../context/CartContext';

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();
  return (
    <div className="flex gap-4 py-4 border-b border-neutral-200 dark:border-neutral-800">
      <img src={item.images[0]} alt={item.name} className="w-24 h-28 object-cover rounded-lg bg-neutral-100" />
      <div className="flex-1 flex flex-col justify-between">
        <div className="flex justify-between gap-2">
          <div>
            <h4 className="font-semibold text-sm">{item.name}</h4>
            <p className="text-xs text-neutral-500 mt-0.5">{item.color} • Size {item.size}</p>
          </div>
          <p className="font-semibold text-sm">{formatPrice(item.price * item.quantity)}</p>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center border border-neutral-300 dark:border-neutral-700 rounded-lg">
            <button onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity - 1)} className="p-1.5 cursor-pointer"><Minus size={14} /></button>
            <span className="px-3 text-xs font-medium">{item.quantity}</span>
            <button onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)} className="p-1.5 cursor-pointer"><Plus size={14} /></button>
          </div>
          <button onClick={() => removeFromCart(item.id, item.size, item.color)} className="text-neutral-400 hover:text-rose-600 cursor-pointer">
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
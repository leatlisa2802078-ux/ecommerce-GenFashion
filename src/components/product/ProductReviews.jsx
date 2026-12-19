import { Star } from 'lucide-react';

export default function ProductReviews({ sales = 0 }) {
  return (
    <div className="mt-12 pt-8 border-t border-neutral-200 dark:border-neutral-800">
      <h3 className="text-lg font-bold mb-4">Customer Feedback</h3>
      <div className="flex items-center gap-3 mb-6">
        <span className="text-3xl font-black">4.9</span>
        <div>
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-current" />)}
          </div>
          <p className="text-xs text-neutral-500">{sales} units sold across verified buyers</p>
        </div>
      </div>
      <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-900 text-sm">
        <p className="font-semibold">Dara S.</p>
        <p className="text-neutral-500 mt-1">Heavyweight cotton and clean drape — fits true to size.</p>
      </div>
    </div>
  );
}
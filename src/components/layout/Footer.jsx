import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
        <div className="col-span-2 md:col-span-1">
          <Link to="/" className="text-xl font-black tracking-tighter">
            GEN<span className="text-rose-600">Fashion</span>
          </Link>
          <p className="mt-3 text-neutral-500 text-xs leading-relaxed">
            Modern apparel, footwear, and everyday essentials designed for movement and minimalism.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Shop</h4>
          <ul className="space-y-2 text-neutral-500">
            <li><Link to="/men" className="hover:text-neutral-900 dark:hover:text-white">Men</Link></li>
            <li><Link to="/women" className="hover:text-neutral-900 dark:hover:text-white">Women</Link></li>
            <li><Link to="/shoes" className="hover:text-neutral-900 dark:hover:text-white">Shoes</Link></li>
            <li><Link to="/sale" className="hover:text-rose-600">Flash Sale</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Customer Care</h4>
          <ul className="space-y-2 text-neutral-500">
            <li><Link to="/track-order" className="hover:text-neutral-900 dark:hover:text-white">Track Order</Link></li>
            <li><Link to="/account" className="hover:text-neutral-900 dark:hover:text-white">My Account</Link></li>
            <li><Link to="/wishlist" className="hover:text-neutral-900 dark:hover:text-white">Wishlist</Link></li>
            <li><Link to="/cart" className="hover:text-neutral-900 dark:hover:text-white">Shopping Bag</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Contact</h4>
          <p className="text-neutral-500 text-xs">Tuol Kork, Phnom Penh, Cambodia</p>
          <p className="text-neutral-500 text-xs mt-1">support@stylevibe.com</p>
        </div>
      </div>
      <div className="border-t border-neutral-200 dark:border-neutral-800 py-4 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} GENFASHION. All rights reserved.
      </div>
    </footer>
  );
}
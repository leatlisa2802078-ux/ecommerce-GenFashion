import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, User, Search, Sun, Moon, Menu, X } from 'lucide-react';
import { navLinks } from '../../data/navigation';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useTheme } from '../../context/ThemeContext';

export default function Navbar() {
  const { cartCount } = useCart();
  const { wishlist } = useWishlist();
  const { darkMode, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
      setQuery('');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-neutral-950/90 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <Link to="/" className="text-xl font-black tracking-tighter">
            GEN<span className="text-rose-600">Fashion</span>
          </Link>
        </div>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                isActive
                  ? 'text-rose-600 font-semibold underline underline-offset-4'
                  : 'text-neutral-700 dark:text-neutral-200 hover:text-rose-600 transition'
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
          >
            <Search size={19} />
          </button>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
          >
            {darkMode ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <Link
            to="/account"
            className="hidden sm:flex p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800"
          >
            <User size={19} />
          </Link>
          <Link
            to="/wishlist"
            className="relative p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800"
          >
            <Heart size={19} />
            {wishlist.length > 0 && (
              <span className="absolute top-0.5 right-0.5 w-4 h-4 text-[10px] font-bold bg-rose-600 text-white rounded-full flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>
          <Link
            to="/cart"
            className="relative p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800"
          >
            <ShoppingBag size={19} />
            {cartCount > 0 && (
              <span className="absolute top-0.5 right-0.5 w-4 h-4 text-[10px] font-bold bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-neutral-200 dark:border-neutral-800 px-4 py-3 bg-white dark:bg-neutral-950">
          <form onSubmit={handleSearch} className="max-w-xl mx-auto flex gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, brands, categories..."
              autoFocus
              className="flex-1 px-4 py-2 text-sm rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-sm font-medium rounded-lg cursor-pointer"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {menuOpen && (
        <nav className="lg:hidden border-t border-neutral-200 dark:border-neutral-800 px-4 py-4 flex flex-col gap-3 bg-white dark:bg-neutral-950">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? 'text-sm font-semibold py-1 text-rose-600'
                  : 'text-sm font-medium py-1 text-neutral-700 dark:text-neutral-200 hover:text-rose-600 transition'
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
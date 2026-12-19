import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function Breadcrumb({ items = [] }) {
  return (
    <nav className="flex items-center gap-2 text-xs text-neutral-500 mb-6">
      <Link to="/" className="hover:text-neutral-900 dark:hover:text-white">Home</Link>
      {items.map((item, idx) => (
        <span key={idx} className="flex items-center gap-2">
          <ChevronRight size={14} />
          {item.path ? (
            <Link to={item.path} className="hover:text-neutral-900 dark:hover:text-white">{item.label}</Link>
          ) : (
            <span className="text-neutral-900 dark:text-white font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
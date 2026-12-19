import { useState, useEffect } from 'react';
import { announcements } from '../../data/promotions';

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIndex((p) => (p + 1) % announcements.length), 4000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="bg-neutral-900 dark:bg-neutral-800 text-white text-[11px] font-medium tracking-wider text-center py-2 px-4">
      {announcements[index]}
    </div>
  );
}
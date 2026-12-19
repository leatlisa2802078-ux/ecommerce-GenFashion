import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { heroBanners } from '../../data/banners';
import Button from '../common/Button';

export default function HeroSlider() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIdx((prev) => (prev + 1) % heroBanners.length),
      6000
    );
    return () => clearInterval(timer);
  }, []);

  if (!heroBanners.length) return null;

  const banner = heroBanners[idx];

  const prevSlide = () =>
    setIdx((prev) => (prev - 1 + heroBanners.length) % heroBanners.length);
  const nextSlide = () =>
    setIdx((prev) => (prev + 1) % heroBanners.length);

  return (
    <section
      className="relative h-125 sm:h-140 flex items-center overflow-hidden bg-neutral-950"
      style={{ minHeight: '500px' }}
    >
      <img
        src={banner.image}
        alt={banner.title}
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
      />

      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(10, 10, 10, 0.82), rgba(10, 10, 10, 0.35), transparent)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 text-white space-y-4 w-full">
        <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest bg-rose-600 rounded-full">
          Style 2026
        </span>
        <h1 className="text-4xl sm:text-6xl font-black max-w-xl leading-tight">
          {banner.title}
        </h1>
        <p className="text-sm sm:text-base max-w-md text-neutral-200">
          {banner.subtitle}
        </p>
        <div className="pt-2 flex flex-wrap gap-3">
          <Link to={banner.link}>
            <Button className="bg-white text-neutral-900 hover:bg-neutral-200">
              {banner.cta}
            </Button>
          </Link>
          <Link to="/shop">
            <Button
              variant="outline"
              className="border-white/60 text-white hover:bg-white/15"
            >
              Browse All
            </Button>
          </Link>
        </div>
      </div>

      <button
        type="button"
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/75 transition cursor-pointer"
        aria-label="Previous slide"
      >
        <ChevronLeft size={20} />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/75 transition cursor-pointer"
        aria-label="Next slide"
      >
        <ChevronRight size={20} />
      </button>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
        {heroBanners.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIdx(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              i === idx ? 'w-7 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
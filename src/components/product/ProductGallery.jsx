import { useState } from 'react';

export default function ProductGallery({ images = [], name }) {
  const [selected, setSelected] = useState(0);

  return (
    <div className="space-y-3">
      <div
        className="aspect-4/5 rounded-2xl overflow-hidden bg-neutral-100 dark:bg-neutral-900"
        style={{ aspectRatio: '4 / 5' }}
      >
        <img
          src={images[selected]}
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>

      {images.length > 1 && (
        <div className="flex gap-3">
          {images.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSelected(i)}
              className={`w-20 h-20 rounded-lg overflow-hidden border-2 cursor-pointer ${
                selected === i
                  ? 'border-neutral-900 dark:border-white'
                  : 'border-transparent'
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
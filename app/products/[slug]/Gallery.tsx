'use client';

import { useState } from 'react';

export default function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [i, setI] = useState(0);
  if (!images.length) return <div className="pd-main pd-empty">No image</div>;
  return (
    <div className="pd-gal">
      <div className="pd-main">
        <img src={images[i]} alt={alt} />
      </div>
      {images.length > 1 && (
        <div className="pd-thumbs">
          {images.map((src, n) => (
            <button key={src} type="button" className={n === i ? 'on' : ''} onClick={() => setI(n)} aria-label={'Image ' + (n + 1)}>
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

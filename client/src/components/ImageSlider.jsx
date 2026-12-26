import { useState } from 'react';

export default function ImageSlider({ images, title }) {
  const [index, setIndex] = useState(0);
  const [startX, setStartX] = useState(null);
  const total = images.length;
  const move = step => setIndex((index + step + total) % total);

  // Geser dengan jari (HP) atau tarik dengan mouse
  const end = e => {
    if (startX !== null && Math.abs(e.clientX - startX) > 40) move(e.clientX < startX ? 1 : -1);
    setStartX(null);
  };

  return (
    <div className="slider">
      <div className="slider-window" onPointerDown={e => setStartX(e.clientX)} onPointerUp={end} onPointerCancel={() => setStartX(null)}>
        <div className="slider-track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {images.map((src, i) => <img key={i} src={src} alt={`${title} ${i + 1}`} draggable="false" />)}
        </div>
      </div>

      {total > 1 && (<>
        <button className="slider-arrow prev" onClick={() => move(-1)} aria-label="Previous image">‹</button>
        <button className="slider-arrow next" onClick={() => move(1)} aria-label="Next image">›</button>
        <span className="slider-count">{index + 1}/{total}</span>
        <div className="slider-thumbs">
          {images.map((src, i) => (
            <img key={i} src={src} alt="" className={i === index ? 'active' : ''} onClick={() => setIndex(i)} />
          ))}
        </div>
      </>)}
    </div>
  );
}
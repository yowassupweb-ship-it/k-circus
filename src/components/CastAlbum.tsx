import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ANIMALS } from '../data/troupe';

export function CastAlbum() {
  const [offset, setOffset] = useState(0);
  const pair = [0, 1].map((n) => ANIMALS[(offset + n) % ANIMALS.length]);

  function turn(direction: number) {
    setOffset((current) => (current + direction * 2 + ANIMALS.length) % ANIMALS.length);
  }

  return (
    <div className="cast-album" role="group" aria-label="Фотоальбом хвостатой труппы">
      <div className="cast-album__photos" aria-live="polite" aria-atomic="true">
        {pair.map(({ name, img }) => (
          <figure key={img}>
            <img src={img} alt="" width="210" height="210" loading="lazy" decoding="async" />
            <figcaption>{name}</figcaption>
          </figure>
        ))}
      </div>
      <div className="cast-album__controls">
        <button type="button" className="icon-btn" onClick={() => turn(-1)} aria-label="Предыдущие фотографии артистов">
          <ArrowLeft size={20} aria-hidden="true" />
        </button>
        Хвостатая труппа
        <button type="button" className="icon-btn" onClick={() => turn(1)} aria-label="Следующие фотографии артистов">
          <ArrowRight size={20} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { ANIMALS } from '../data/troupe';
import { useAccessibility } from '../context/AccessibilityContext';
import { useMediaQuery } from '../lib/hooks';

const rows = [ANIMALS.slice(0, 12), ANIMALS.slice(12, 25), ANIMALS.slice(25)];

function Portraits({ animals, copy = false }: { animals: typeof ANIMALS; copy?: boolean }) {
  return (
    <ul className="animal-portraits" aria-hidden={copy || undefined}>
      {animals.map(animal => (
        <li key={animal.img} className="animal-card">
          <div className="animal-card__photo">
            <img src={animal.img} alt="" decoding="async" />
          </div>
          <h3 className="animal-card__name">{animal.name}</h3>
        </li>
      ))}
    </ul>
  );
}

export function AnimalGallery() {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const { settings } = useAccessibility();
  const [paused, setPaused] = useState(false);
  const [grid, setGrid] = useState(false);
  const staticOnly = reduced || settings.enabled;
  return (
    <section className="section section--canvas" id="animals" aria-labelledby="troupe-animals-title">
      <div className="container">
        <div className="section-head">
          <div className="section-head__text">
            <span className="eyebrow">Хвостатые</span>
            <h2 className="h2" id="troupe-animals-title">Кошки и собаки</h2>
            <p className="lead">
              Пушистые артисты с характерами и привычками. Каждый из них выходит на сцену только потому, что ему
              это нравится.
            </p>
          </div>
          {!staticOnly && (
            <div className="animal-controls">
              {!grid && (
                <button type="button" className="animal-control" onClick={() => setPaused(!paused)} aria-controls="animal-gallery">
                  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
                    <path d={paused ? 'M3 1L15 8L3 15Z' : 'M3 2H6V14H3ZM10 2H13V14H10Z'} />
                  </svg>
                  {paused ? 'Продолжить' : 'Пауза'}
                </button>
              )}
              <button type="button" className="animal-control" aria-controls="animal-gallery"
                onClick={() => { setGrid(!grid); setPaused(false); }}>
                {grid ? 'Включить ленту' : 'Показать всех'}
              </button>
            </div>
          )}
        </div>
      </div>
      {staticOnly || grid ? (
        <div className="animals-grid" id="animal-gallery"><Portraits animals={ANIMALS} /></div>
      ) : (
        <div className="animal-gallery" id="animal-gallery" data-paused={paused || undefined}>
          {rows.map(animals => (
            <div className="animal-reel" key={animals[0].img}>
              <Portraits animals={animals} />
              <Portraits animals={animals} copy />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { PROMOS } from '../data/promos';
import { useMediaQuery } from '../lib/hooks';

const AUTOPLAY_MS = 6500;

export function PromoCarousel() {
  const root = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const total = PROMOS.length;
  const slide = PROMOS[index];

  const go = useCallback(
    (next: number) => setIndex(((next % total) + total) % total),
    [total],
  );

  // The announcement is below the playbill. Start with the first slide when it comes into view.
  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= 0.3), {
      threshold: 0.3,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const playing = visible && !userPaused && !hovered && !focusWithin && !reducedMotion;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % total), AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [playing, total]);

  return (
    <section
      ref={root}
      className="promo"
      aria-roledescription="карусель"
      aria-label="Главные события театра"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocusWithin(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocusWithin(false);
      }}
    >
      <div className="promo__card">
        <Link to={slide.href} className="promo__media" tabIndex={-1} aria-hidden="true">
          <img key={slide.id} src={slide.image} alt="" loading="lazy" className="promo__img" />
        </Link>

        <div className="promo__body">
          <div className="promo__texts" aria-live={playing ? 'off' : 'polite'}>
            {PROMOS.map((item, i) => (
              <div
                className={`promo__text${i === index ? ' is-active' : ''}`}
                key={`text-${item.id}`}
                aria-hidden={i === index ? undefined : true}
              >
                <p className="promo__eyebrow">{item.eyebrow}</p>
                <h2 className="promo__title">{item.title}</h2>
                <p className="promo__desc">{item.text}</p>
                <Link to={item.href} className="link-arrow promo__link" tabIndex={i === index ? undefined : -1}>
                  {item.cta}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>

          <div className="promo__controls">
            <div className="promo__dots" role="group" aria-label="Выбор слайда">
              {PROMOS.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  className={`promo__dot${i === index ? ' is-active' : ''}`}
                  aria-label={`Слайд ${i + 1}: ${item.title}`}
                  aria-current={i === index ? 'true' : undefined}
                  onClick={() => go(i)}
                >
                  <span className="promo__dot-fill" />
                </button>
              ))}
            </div>
            <div className="promo__nav">
              <span className="promo__counter tabular" aria-hidden="true">
                {index + 1} / {total}
              </span>
              <button
                type="button"
                className="icon-btn icon-btn--bordered icon-btn--sm"
                hidden={reducedMotion}
                onClick={() => setUserPaused((v) => !v)}
                aria-label={userPaused ? 'Запустить слайдшоу' : 'Остановить слайдшоу'}
                aria-pressed={userPaused}
                title={userPaused ? 'Запустить слайдшоу' : 'Остановить слайдшоу'}
              >
                {userPaused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
              </button>
              <button
                type="button"
                className="icon-btn icon-btn--bordered icon-btn--sm"
                onClick={() => go(index - 1)}
                aria-label="Предыдущий слайд"
              >
                <ChevronLeft size={17} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="icon-btn icon-btn--bordered icon-btn--sm"
                onClick={() => go(index + 1)}
                aria-label="Следующий слайд"
              >
                <ChevronRight size={17} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

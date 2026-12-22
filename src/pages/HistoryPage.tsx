import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { CatDuet } from '../components/CatDuet';
import { CtaBand } from '../components/CtaBand';
import { HISTORY_FACTS, HISTORY_HERO, HISTORY_SECTIONS } from '../data/history';
import type { HistoryBlock } from '../data/history';
import { usePageMeta } from '../lib/hooks';

function Block({ block }: { block: HistoryBlock }) {
  if (block.type === 'p') {
    return <p className={block.lead ? 'lead' : undefined}>{block.text}</p>;
  }
  if (block.type === 'heading') {
    return <h3 className="h3">{block.text}</h3>;
  }
  if (block.type === 'quote') {
    return (
      <blockquote className="h-quote">
        <p className="h-quote__text">{block.text}</p>
        {block.note && <p className="h-quote__note">{block.note}</p>}
      </blockquote>
    );
  }
  return (
    <div className={`h-gallery h-gallery--${block.columns ?? 3}`}>
      {block.images.map((img) => (
        <figure key={img.src} className="h-gallery__item">
          <img src={img.src} alt={img.alt} loading="lazy" decoding="async" />
          {img.caption && <figcaption>{img.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

export function HistoryPage() {
  usePageMeta(
    'История театра',
    'История Театра кошек Куклачёва: Хрустальный замок и пушистые апартаменты, зрительный зал, галерея «КЭТ», философия доброты и Школа Доброты Юрия Куклачёва.',
  );

  return (
    <>
      <PageHero
        eyebrow={HISTORY_HERO.eyebrow}
        title={HISTORY_HERO.title}
        lead={HISTORY_HERO.lead}
        crumbs={[
          { label: 'Главная', to: '/' },
          { label: 'О театре', to: '/#about' },
          { label: 'История' },
        ]}
      />

      <section className="history-hero-media" aria-label="Фасад театра">
        <div className="container">
          <figure className="history-hero-media__figure">
            <img src={HISTORY_HERO.image} alt={HISTORY_HERO.imageAlt} decoding="async" />
            <figcaption>
              <span>Театр кошек Куклачёва</span>
              <span>Москва, Кутузовский проспект, 25</span>
            </figcaption>
          </figure>

          <dl className="history-facts">
            {HISTORY_FACTS.map((fact) => (
              <div key={fact.label} className="history-facts__item">
                <dt>{fact.value}</dt>
                <dd>{fact.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--tight" aria-label="Разделы истории">
        <div className="container">
          <div className="chip-scroll history-nav" role="navigation" aria-label="Разделы страницы">
            {HISTORY_SECTIONS.map((section) => (
              <a key={section.id} href={`#${section.id}`} className="chip">
                {section.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {HISTORY_SECTIONS.map((section, i) => (
        <section
          key={section.id}
          id={section.id}
          className={`section history-section${i % 2 === 1 ? ' section--canvas' : ''}`}
          aria-labelledby={`history-${section.id}-title`}
        >
          <div className="container">
            <div className="history-section__grid">
              <div className="history-section__aside">
                <span className="eyebrow">{section.eyebrow}</span>
                <h2 className="h2" id={`history-${section.id}-title`}>
                  {section.title}
                </h2>
                {section.id === 'debut' && <CatDuet />}
              </div>
              <div className="history-section__body">
                {section.blocks.map((block, j) => (
                  <Block key={j} block={block} />
                ))}
                {section.id === 'debut' && (
                  <Link to="/shows/kot-i-povar" className="link-arrow">
                    Спектакль Владимира Куклачёва «Кот и повар»
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="section section--tight">
        <div className="container">
          <div className="history-more card card--pad">
            <div>
              <span className="eyebrow">Продолжение знакомства</span>
              <h2 className="h3">Загляните за кулисы</h2>
              <p className="muted">
                Артисты театра — люди и кошки, схема зала и ответы на частые вопросы.
              </p>
            </div>
            <div className="history-more__links">
              <Link to="/troupe" className="btn btn--secondary">
                Труппа
              </Link>
              <Link to="/hall" className="btn btn--secondary">
                Схема зала
              </Link>
              <Link to="/cats" className="btn btn--ghost">
                Кошки Донбасса
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

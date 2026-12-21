import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Armchair, ArrowRight, Fan, Eye, Grid3x3, Maximize2 } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Lightbox } from '../components/Lightbox';
import { usePageMeta } from '../lib/hooks';

const HALL_IMAGE = '/uploads/D69AF7D819065643E040D35F06BE4293_hall-bg.jpg';

const HALL_FACTS = [
  {
    icon: Eye,
    title: 'Небольшой подъём',
    text: 'Пушистых артистов видно с любого места — даже с последнего ряда.',
  },
  {
    icon: Armchair,
    title: 'Кресла без подлокотников',
    text: 'Маленького ребёнка не нужно держать на руках: он прекрасно сидит рядом с вами.',
  },
  {
    icon: Fan,
    title: 'Климат-контроль',
    text: 'В зрительном зале комфортно и уютно в любое время года.',
  },
  {
    icon: Grid3x3,
    title: 'Партер и две ложи',
    text: 'Ориентируйтесь по рядам и местам на схеме — номер ложи указан на билете.',
  },
];

export function HallPage() {
  usePageMeta('Схема зала', 'Схема зрительного зала Театра кошек Куклачёва: партер и ложи, как устроен зал и почему спектакль видно с любого места.');
  const [zoomOpen, setZoomOpen] = useState(false);

  return (
    <>
      <PageHero
        eyebrow="Зрительный зал"
        title="Схема зала"
        lead="Зрительный зал в нашем театре очень удобный: небольшой подъём даёт возможность видеть пушистых артистов с любого места."
        crumbs={[
          { label: 'Главная', to: '/' },
          { label: 'О театре' },
          { label: 'Схема зала' },
        ]}
      />

      <section className="section section--flush-top" aria-label="Схема зрительного зала">
        <div className="container">
          <div className="hall-grid">
            <div className="hall-scheme">
              <button
                type="button"
                className="hall-scheme__zoom"
                onClick={() => setZoomOpen(true)}
                aria-label="Увеличить схему зала"
              >
                <img src={HALL_IMAGE} alt="Схема зрительного зала: партер, ложи 1 и 2, сцена" decoding="async" />
                <span className="hall-scheme__hint" aria-hidden="true">
                  <Maximize2 size={16} />
                  Нажмите, чтобы увеличить
                </span>
              </button>
              <p className="hall-scheme__caption small muted">
                Сцена расположена в правой нижней части схемы, партер — по центру, ложи 1 и 2 — по бокам.
              </p>
            </div>

            <aside className="hall-info card card--pad" aria-labelledby="hall-info-title">
              <span className="eyebrow">Комфорт</span>
              <h2 className="h2" id="hall-info-title">
                Почему здесь всё видно
              </h2>
              <ul className="hall-info__list">
                {HALL_FACTS.map((fact) => {
                  const Icon = fact.icon;
                  return (
                    <li key={fact.title} className="hall-info__item">
                      <span className="hall-info__icon" aria-hidden="true">
                        <Icon size={20} />
                      </span>
                      <div>
                        <h3 className="h4">{fact.title}</h3>
                        <p>{fact.text}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <div className="hall-info__actions">
                <Link to="/afisha" className="btn btn--primary">
                  Выбрать спектакль
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link to="/faq" className="btn btn--secondary">
                  Вопросы о посещении
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Lightbox
        photos={[{ full: HALL_IMAGE, thumb: HALL_IMAGE }]}
        index={zoomOpen ? 0 : -1}
        onClose={() => setZoomOpen(false)}
        onIndexChange={() => undefined}
        label="Схема зрительного зала"
      />
    </>
  );
}

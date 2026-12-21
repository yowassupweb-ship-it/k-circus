import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, CalendarDays, Clock, Images, MapPin, Send } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ShowCard } from '../components/ShowCard';
import { Lightbox } from '../components/Lightbox';
import { EmptyState } from '../components/States';
import { NotFoundPage } from './NotFoundPage';
import {
  getEventsForProduction,
  getProduction,
  productionsByNextDate,
  productionVenueLabel,
} from '../lib/catalog';
import { VENUES, SITE } from '../data/site';
import {
  dateTile,
  formatDayMonth,
  PLURAL_PHOTOS,
  pluralize,
  weekdayShort,
  weekdayFull,
} from '../lib/format';
import { usePageMeta } from '../lib/hooks';

const PHOTO_PREVIEW_COUNT = 8;

export function ShowPage() {
  const { slug } = useParams();
  const production = getProduction(slug);
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const [showAll, setShowAll] = useState(false);

  usePageMeta(
    production ? production.title : 'Спектакль не найден',
    production ? `Спектакль «${production.title}» в Театре кошек Куклачёва: описание, фото, ближайшие даты и билеты.` : undefined,
  );

  if (!production) return <NotFoundPage />;

  const events = getEventsForProduction(production.slug);
  const next = events[0];
  const venueLabel = productionVenueLabel(production.slug);
  const gallery = production.gallery;
  const visiblePhotos = showAll ? gallery : gallery.slice(0, PHOTO_PREVIEW_COUNT);
  const others = productionsByNextDate()
    .filter((p) => p.slug !== production.slug)
    .slice(0, 3);
  const datesSummary =
    events.length > 0
      ? `${formatDayMonth(events[0].date)} — ${formatDayMonth(events[events.length - 1].date)}`
      : '';

  return (
    <>
      <section className="show-hero">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Главная', to: '/' },
              { label: 'Спектакли', to: '/shows' },
              { label: production.title },
            ]}
          />
          <div className="show-hero__grid">
            <div className="show-hero__copy">
              <div className="show-hero__badges">
                {production.tag && <span className="badge">{production.tag}</span>}
                {next && (
                  <span className="badge badge--neutral">
                    <CalendarDays size={14} aria-hidden="true" />
                    Ближайший: {formatDayMonth(next.date)}
                  </span>
                )}
              </div>
              <h1 className="h1 show-hero__title">{production.title}</h1>
              {production.subtitle && <p className="lead show-hero__subtitle">{production.subtitle}</p>}

              <dl className="show-hero__facts">
                {production.duration && (
                  <div>
                    <dt>
                      <Clock size={15} aria-hidden="true" />
                      Длительность
                    </dt>
                    <dd>{production.duration}</dd>
                  </div>
                )}
                <div>
                  <dt>
                    <MapPin size={15} aria-hidden="true" />
                    Площадка
                  </dt>
                  <dd>{venueLabel}</dd>
                </div>
                {datesSummary && (
                  <div>
                    <dt>
                      <CalendarDays size={15} aria-hidden="true" />
                      Даты
                    </dt>
                    <dd>{datesSummary}</dd>
                  </div>
                )}
              </dl>

              <div className="show-hero__actions">
                {next ? (
                  <a
                    href={next.buyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary btn--lg"
                  >
                    Купить билет
                    <ArrowUpRight size={18} aria-hidden="true" />
                    <span className="sr-only"> (откроется в новой вкладке)</span>
                  </a>
                ) : null}
                <a href="#dates" className="btn btn--secondary btn--lg">
                  {events.length > 1 ? `Все даты (${events.length})` : 'Ближайшие даты'}
                  <ArrowDown size={17} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="show-hero__media">
              <img
                src={production.image}
                alt={`Афиша спектакля «${production.title}»`}
                width="800"
                height="600"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--flush-top show-about" aria-labelledby="show-about-title">
        <div className="container">
          <div className="show-about__grid">
            <div className="show-about__aside">
              <span className="eyebrow">О спектакле</span>
              <h2 className="h2" id="show-about-title">
                {production.descriptionHtml ? 'Сюжет' : 'Скоро'}
              </h2>
            </div>
            <div className="show-about__body">
              {production.descriptionHtml ? (
                <div className="prose" dangerouslySetInnerHTML={{ __html: production.descriptionHtml }} />
              ) : (
                <p className="lead">
                  Подробное описание спектакля скоро появится. Ближайшие даты и билеты — в разделе ниже.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="section section--canvas" aria-labelledby="show-gallery-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <span className="eyebrow">Фото</span>
                <h2 className="h2" id="show-gallery-title">
                  Фото спектакля
                </h2>
              </div>
              <p className="small muted show-gallery__count">
                <Images size={16} aria-hidden="true" />
                {pluralize(gallery.length, PLURAL_PHOTOS)}
              </p>
            </div>

            <div className="gallery-grid">
              {visiblePhotos.map((photo, i) => (
                <button
                  key={photo.full}
                  type="button"
                  className="gallery-grid__item"
                  onClick={() => setLightboxIndex(i)}
                  aria-label={`Открыть фото ${i + 1} из ${gallery.length}`}
                >
                  <img src={photo.thumb} alt="" loading="lazy" decoding="async" />
                </button>
              ))}
            </div>

            {gallery.length > PHOTO_PREVIEW_COUNT && (
              <div className="gallery-more">
                <button type="button" className="btn btn--secondary" onClick={() => setShowAll((v) => !v)}>
                  {showAll ? 'Свернуть фотографии' : `Показать все фото (${gallery.length})`}
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      <section className="section section--canvas" id="dates" aria-labelledby="show-dates-title">
        <div className="container">
          <div className="section-head">
            <div className="section-head__text">
              <span className="eyebrow">Билеты</span>
              <h2 className="h2" id="show-dates-title">
                Ближайшие даты
              </h2>
              <p className="lead">Выберите удобный день — билеты продаются на сайтах билетных операторов.</p>
            </div>
          </div>

          {events.length > 0 ? (
            <ul className="date-list">
              {events.map((event) => {
                const v = VENUES[event.venue];
                const tile = dateTile(event.date);
                return (
                  <li key={event.id} className="date-row">
                    <div className="date-row__date">
                      <span className="date-row__day tabular">{tile.day}</span>
                      <span className="date-row__month">
                        {tile.monthGen}
                        <span className="date-row__wd"> · {weekdayShort(event.date)}</span>
                      </span>
                    </div>
                    <div className="date-row__info">
                      <span className="date-row__time tabular">{event.time}</span>
                      <span className="date-row__venue">
                        <strong>{v.name}</strong>
                        <span>
                          {v.address}, {v.city}
                        </span>
                      </span>
                      <span className="sr-only">{weekdayFull(event.date)}</span>
                    </div>
                    <a
                      href={event.buyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary btn--sm date-row__buy"
                    >
                      Купить билет
                      <ArrowUpRight size={16} aria-hidden="true" />
                      <span className="sr-only"> (откроется в новой вкладке)</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="card card--flat">
              <EmptyState
                icon={<CalendarDays size={26} />}
                title="Даты пока не объявлены"
                text="Следите за анонсами в Telegram-канале театра — там новости появляются первыми."
                action={
                  <a href={SITE.telegram} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
                    <Send size={17} aria-hidden="true" />
                    Telegram-канал
                  </a>
                }
              />
            </div>
          )}
        </div>
      </section>

      {others.length > 0 && (
        <section className="section" aria-labelledby="show-others-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <span className="eyebrow">Ещё в репертуаре</span>
                <h2 className="h2" id="show-others-title">
                  Другие спектакли
                </h2>
              </div>
              <div className="section-head__link">
                <Link to="/shows" className="link-arrow">
                  Все спектакли
                </Link>
              </div>
            </div>
            <div className="shows-grid shows-grid--three">
              {others.map((p) => (
                <ShowCard key={p.slug} production={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Lightbox
        photos={gallery}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(-1)}
        onIndexChange={setLightboxIndex}
        label={`Фото спектакля «${production.title}»`}
      />
    </>
  );
}

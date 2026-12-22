import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CalendarDays, Clock, Images, MapPin } from 'lucide-react';
import { TelegramMark } from '../components/SocialMarks';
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
const SESSION_PREVIEW_COUNT = 4;

export function ShowPage() {
  const { slug } = useParams();
  const production = getProduction(slug);
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const [allDates, setAllDates] = useState(() => window.location.hash === '#dates');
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
  const dates = [...new Set(events.map(event => event.date))];
  const [first, second] = dates;
  const last = dates.at(-1);
  let datesSummary = first ? formatDayMonth(first) : '';
  if (second && last) {
    const start = first.slice(0, 7) === last.slice(0, 7) ? Number(dateTile(first).day) : formatDayMonth(first);
    datesSummary = `${start}${dates.length === 2 ? ' и ' : ' — '}${formatDayMonth(last)}`;
  }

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
                      {dates.length === 1 ? 'Дата' : 'Даты'}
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
                    <span className="sr-only"> (откроется в новой вкладке)</span>
                  </a>
                ) : null}
                <a href="#dates" className="btn btn--secondary btn--lg" onClick={() => setAllDates(true)}>
                  {events.length > 1 ? `Все сеансы (${events.length})` : 'Даты и билеты'}
                </a>
              </div>
            </div>

            <div className="show-hero__media">
              <img
                src={production.image}
                alt={`Афиша спектакля «${production.title}»`}
                width="880"
                height="560"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--canvas show-dates" id="dates" aria-labelledby="show-dates-title">
        <div className="container">
          <div className="show-dates__head">
            <h2 className="h2" id="show-dates-title">Даты и билеты</h2>
            {events.length > SESSION_PREVIEW_COUNT && (
              <button
                type="button"
                className="show-dates__toggle"
                aria-expanded={allDates}
                aria-controls="show-sessions"
                onClick={() => setAllDates(value => !value)}
              >
                {allDates ? 'Только ближайшие' : `Все сеансы (${events.length})`}
              </button>
            )}
          </div>

          {events.length > 0 ? (
            <ul className="date-list" id="show-sessions">
              {events.map((event, index) => {
                const v = VENUES[event.venue];
                const tile = dateTile(event.date);
                return (
                  <li key={event.id} className="date-row" hidden={!allDates && index >= SESSION_PREVIEW_COUNT}>
                    <div className="date-row__date">
                      <span className="date-row__day tabular">{tile.day}</span>
                      <span className="date-row__month">
                        {tile.monthGen}
                        <span className="date-row__wd"> · {weekdayShort(event.date)}</span>
                      </span>
                      <span className="date-row__time tabular">{event.time}</span>
                      <span className="sr-only">{weekdayFull(event.date)}</span>
                    </div>
                    <div className="date-row__venue">
                      <strong>{v.name}</strong>
                      <span>{v.city}, {v.address}</span>
                    </div>
                    <a
                      href={event.buyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Купить билет на ${formatDayMonth(event.date)} в ${event.time} (откроется в новой вкладке)`}
                      className="btn btn--primary btn--sm date-row__buy"
                    >
                      Купить билет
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
                    <TelegramMark />
                    Telegram-канал
                  </a>
                }
              />
            </div>
          )}
        </div>
      </section>

      <section className="section show-about" aria-labelledby="show-about-title">
        <div className="container">
          <div className="show-about__grid">
            <div className="show-about__aside">
              <span className="eyebrow">О спектакле</span>
              <h2 className="h2" id="show-about-title">
                {production.descriptionHtml ? production.descriptionHeading ?? 'Сюжет' : 'Скоро'}
              </h2>
            </div>
            <div className="show-about__body">
              {production.descriptionHtml ? (
                <div className="prose" dangerouslySetInnerHTML={{ __html: production.descriptionHtml }} />
              ) : (
                <p className="lead">Подробное описание спектакля скоро появится.</p>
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

import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarX2, Info, RotateCcw, Search, Ticket, X } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { EventRow } from '../components/EventRow';
import { EmptyState } from '../components/States';
import { SCHEDULE, type ScheduleEvent } from '../data/schedule';
import { PRODUCTION_BY_SLUG, MONTH_KEYS } from '../lib/catalog';
import { VENUES, VENUE_ORDER, type VenueId } from '../data/site';
import {
  dateTile,
  formatDateLong,
  formatDayMonth,
  formatMonth,
  PLURAL_EVENTS,
  pluralize,
} from '../lib/format';
import { usePageMeta } from '../lib/hooks';

type MonthFilter = 'all' | string;
type VenueFilter = 'all' | VenueId;

export function AfishaPage() {
  usePageMeta(
    'Афиша',
    'Афиша Театра кошек Куклачёва: расписание спектаклей, гастролей и выездных показов, выбор даты и покупка билетов.',
  );

  const [month, setMonth] = useState<MonthFilter>('all');
  const [venue, setVenue] = useState<VenueFilter>('all');
  const [date, setDate] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  const monthCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const e of SCHEDULE) {
      const key = e.date.slice(0, 7);
      map.set(key, (map.get(key) ?? 0) + 1);
    }
    return map;
  }, []);

  const venueOptions = useMemo(() => {
    const present = new Set<VenueId>();
    for (const e of SCHEDULE) {
      if (month === 'all' || e.date.slice(0, 7) === month) present.add(e.venue);
    }
    return VENUE_ORDER.filter((id) => present.has(id));
  }, [month]);

  const normalizedQuery = query.trim().toLowerCase();

  const baseFiltered = useMemo(() => {
    return SCHEDULE.filter((e) => {
      if (month !== 'all' && e.date.slice(0, 7) !== month) return false;
      if (venue !== 'all' && e.venue !== venue) return false;
      if (normalizedQuery) {
        const prod = PRODUCTION_BY_SLUG[e.production];
        const v = VENUES[e.venue];
        const haystack = `${prod.title} ${prod.subtitle} ${v.name} ${v.city} ${v.address} ${e.time}`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }
      return true;
    });
  }, [month, venue, normalizedQuery]);

  const dateOptions = useMemo(() => {
    const map = new Map<string, number>();
    for (const e of baseFiltered) map.set(e.date, (map.get(e.date) ?? 0) + 1);
    return [...map.entries()].map(([d, count]) => ({ date: d, count }));
  }, [baseFiltered]);

  const filtered = useMemo(
    () => (date ? baseFiltered.filter((e) => e.date === date) : baseFiltered),
    [baseFiltered, date],
  );

  const groups = useMemo(() => {
    const map = new Map<string, ScheduleEvent[]>();
    for (const e of filtered) {
      const list = map.get(e.date);
      if (list) list.push(e);
      else map.set(e.date, [e]);
    }
    return [...map.entries()];
  }, [filtered]);

  const hasActiveFilters = month !== 'all' || venue !== 'all' || date !== null || query.trim() !== '';

  const resetAll = () => {
    setMonth('all');
    setVenue('all');
    setDate(null);
    setQuery('');
  };

  const chooseMonth = (next: MonthFilter) => {
    setMonth(next);
    setDate(null);
    if (venue !== 'all' && next !== 'all' && !SCHEDULE.some((e) => e.date.slice(0, 7) === next && e.venue === venue)) {
      setVenue('all');
    }
  };

  const chooseVenue = (next: VenueFilter) => {
    setVenue(next);
    if (date && !SCHEDULE.some((e) => e.date === date && (next === 'all' || e.venue === next))) {
      setDate(null);
    }
  };

  const rangeLabel = `${formatDayMonth(SCHEDULE[0].date)} — ${formatDayMonth(SCHEDULE[SCHEDULE.length - 1].date)}`;

  return (
    <>
      <PageHero
        eyebrow="Афиша"
        title="Что идёт в театре"
        lead="Спектакли в Театре кошек Куклачёва на Кутузовском, гастроли и выездные показы. Выберите месяц, площадку или дату — билеты продаются на tickets.mos.ru и intickets.ru."
        crumbs={[
          { label: 'Главная', to: '/' },
          { label: 'Афиша' },
        ]}
      >
        <p className="page-hero__note">
          <Ticket size={17} aria-hidden="true" />
          {pluralize(SCHEDULE.length, PLURAL_EVENTS)} · {rangeLabel}
        </p>
      </PageHero>

      <section className="section section--flush-top afisha" aria-label="Расписание спектаклей">
        <div className="container">
          <div className="afisha-filters card card--pad">
            <div className="afisha-filters__row">
              <div className="afisha-filters__group">
                <span className="afisha-filters__label" id="afisha-month-label">
                  Месяц
                </span>
                <div className="segmented" role="group" aria-labelledby="afisha-month-label">
                  <button
                    type="button"
                    className="segmented__btn"
                    aria-pressed={month === 'all'}
                    onClick={() => chooseMonth('all')}
                  >
                    Все
                    <span className="segmented__count">{SCHEDULE.length}</span>
                  </button>
                  {MONTH_KEYS.map((key) => (
                    <button
                      key={key}
                      type="button"
                      className="segmented__btn"
                      aria-pressed={month === key}
                      onClick={() => chooseMonth(key)}
                    >
                      {formatMonth(key)}
                      <span className="segmented__count">{monthCounts.get(key) ?? 0}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="afisha-filters__controls">
                <div className="field afisha-filters__search">
                  <label htmlFor="afisha-search" className="sr-only">
                    Поиск по названию спектакля или площадке
                  </label>
                  <div className="input-wrap">
                    <Search size={18} aria-hidden="true" className="input-wrap__icon" />
                    <input
                      id="afisha-search"
                      type="search"
                      className="field__control"
                      placeholder="Поиск по афише"
                      value={query}
                      onChange={(event) => {
                        setQuery(event.target.value);
                        setDate(null);
                      }}
                    />
                    {query && (
                      <button
                        type="button"
                        className="input-wrap__clear"
                        aria-label="Очистить поиск"
                        onClick={() => setQuery('')}
                      >
                        <X size={17} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="field afisha-filters__venue">
                  <label htmlFor="afisha-venue" className="sr-only">
                    Площадка
                  </label>
                  <select
                    id="afisha-venue"
                    className="field__control"
                    value={venue}
                    onChange={(event) => chooseVenue(event.target.value as VenueFilter)}
                  >
                    <option value="all">Все площадки</option>
                    {venueOptions.map((id) => (
                      <option key={id} value={id}>
                        {VENUES[id].name}
                        {VENUES[id].city !== 'Москва' ? `, ${VENUES[id].city}` : ''}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {dateOptions.length > 1 && (
              <div className="afisha-filters__dates">
                <span className="afisha-filters__label" id="afisha-date-label">
                  Дата
                </span>
                <div className="chip-scroll" role="group" aria-labelledby="afisha-date-label">
                  {dateOptions.map(({ date: d, count }) => {
                    const tile = dateTile(d);
                    return (
                      <button
                        key={d}
                        type="button"
                        className="date-chip"
                        aria-pressed={date === d}
                        onClick={() => setDate(date === d ? null : d)}
                      >
                        <span className="date-chip__top">
                          {tile.weekdayShort}, {tile.monthShort}
                        </span>
                        <span className="date-chip__day tabular">{tile.day}</span>
                        <span className="sr-only">
                          {' '}
                          — {formatDateLong(d)}, {pluralize(count, PLURAL_EVENTS)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {hasActiveFilters && (
              <div className="afisha-filters__foot">
                <p className="small muted" aria-live="polite">
                  {normalizedQuery
                    ? `Найдено: ${pluralize(filtered.length, PLURAL_EVENTS)}`
                    : `Показано: ${pluralize(filtered.length, PLURAL_EVENTS)}`}
                </p>
                <button type="button" className="btn btn--ghost btn--sm" onClick={resetAll}>
                  <RotateCcw size={15} aria-hidden="true" />
                  Сбросить фильтры
                </button>
              </div>
            )}
          </div>

          {groups.length === 0 ? (
            <div className="card card--flat afisha-empty">
              <EmptyState
                icon={<CalendarX2 size={26} />}
                title="Ничего не нашлось"
                text="Попробуйте выбрать другой месяц или площадку — или сбросьте фильтры."
                action={
                  <button type="button" className="btn btn--primary" onClick={resetAll}>
                    <RotateCcw size={16} aria-hidden="true" />
                    Сбросить фильтры
                  </button>
                }
              />
            </div>
          ) : (
            <div className="afisha-groups">
              {groups.map(([d, events]) => (
                <section key={d} className="afisha-group" aria-labelledby={`afisha-day-${d}`}>
                  <div className="afisha-group__head">
                    <h2 id={`afisha-day-${d}`} className="h3 afisha-group__title">
                      {formatDateLong(d)}
                    </h2>
                    <span className="afisha-group__count small muted">
                      {pluralize(events.length, PLURAL_EVENTS)}
                    </span>
                  </div>
                  <div className="afisha-group__list">
                    {events.map((event) => (
                      <EventRow key={event.id} event={event} production={PRODUCTION_BY_SLUG[event.production]} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}

          <div className="afisha-note card card--canvas">
            <Info size={20} aria-hidden="true" />
            <div>
              <p>
                <strong>Как купить билет.</strong> Кнопка «Купить билет» открывает защищённую страницу билетного
                оператора — tickets.mos.ru или intickets.ru — в новой вкладке. Возврат билетов Мосбилета —{' '}
                <a
                  className="link-underline"
                  href="https://tickets.mos.ru/widget/return/registration"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  по ссылке
                </a>
                . Вопросы по заказу —{' '}
                <Link className="link-underline" to="/faq">
                  в разделе «Вопросы и ответы»
                </Link>
                .
              </p>
              <p className="small muted">
                Цены, наличие мест и льготы уточняйте на странице билетного оператора.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

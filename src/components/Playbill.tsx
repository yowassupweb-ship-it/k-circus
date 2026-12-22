import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, MapPin } from 'lucide-react';
import { SCHEDULE } from '../data/schedule';
import { VENUES } from '../data/site';
import { getNextEvent, PRODUCTION_BY_SLUG } from '../lib/catalog';
import { dateTile } from '../lib/format';

// Show the first session of each production in schedule order.
const upcoming = SCHEDULE.filter((event) => getNextEvent(event.production)?.id === event.id).slice(0, 3);

export function Playbill() {
  return (
    <section className="playbill" aria-labelledby="home-afisha-title">
      <div className="container">
        <div className="playbill__heading">
          <h2 className="h2" id="home-afisha-title">
            Ближайшие спектакли
            <svg viewBox="0 0 42 46" fill="currentColor" aria-hidden="true">
              <path d="M2 26Q3 5 10 2Q17 1 11 13L4 27ZM10 31Q25 6 33 11Q39 17 11 33ZM15 38Q39 28 40 36Q39 42 15 41Z" />
            </svg>
          </h2>
          <Link to="/afisha" className="link-arrow">
            Вся афиша <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>
        <div className="playbill__shows">
          {upcoming.map((event) => {
            const show = PRODUCTION_BY_SLUG[event.production];
            const day = dateTile(event.date);
            const venue = VENUES[event.venue];
            return (
              <article key={event.id} className="play">
                <div className="play__art">
                  <img src={event.image || show.image} alt="" width="880" height="560" loading="lazy" />
                </div>
                <div className="play__details">
                  <time className="play__day" dateTime={event.date}>
                    <CalendarDays size={17} aria-hidden="true" />
                    {day.day} {day.monthGen}
                  </time>
                  <h3 className="h3">
                    <Link to={`/shows/${show.slug}`}>{show.title.replaceAll('-', '‑')}</Link>
                  </h3>
                  <p className="play__place">
                    <MapPin size={16} aria-hidden="true" />
                    {venue.name}{venue.city !== 'Москва' && `, ${venue.city}`}
                  </p>
                  <div className="play__stub">
                    <time dateTime={`${event.date}T${event.time}`}>{day.weekdayShort}, {event.time}</time>
                    <a className="btn btn--primary btn--sm" href={event.buyUrl} target="_blank" rel="noopener noreferrer">
                      Купить билет
                      <span className="sr-only"> на «{show.title}», {day.day} {day.monthGen} в {event.time} (в новой вкладке)</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

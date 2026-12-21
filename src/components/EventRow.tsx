import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, MapPin } from 'lucide-react';
import type { ScheduleEvent } from '../data/schedule';
import type { Production } from '../data/productions';
import { VENUES } from '../data/site';
import { dateTile } from '../lib/format';

interface EventRowProps {
  event: ScheduleEvent;
  production: Production;
  showDate?: boolean;
}

export function EventRow({ event, production, showDate = false }: EventRowProps) {
  const venue = VENUES[event.venue];
  const tile = dateTile(event.date);
  const image = event.image || production.image;
  const showUrl = `/shows/${production.slug}`;

  return (
    <article className={`event-row${showDate ? '' : ' event-row--nodate'}`}>
      {showDate && (
        <div className="event-row__date" aria-hidden="true">
          <span className="event-row__day tabular">{tile.day}</span>
          <span className="event-row__month">{tile.monthShort}</span>
          <span className="event-row__wd">{tile.weekdayShort}</span>
        </div>
      )}

      <Link to={showUrl} className="event-row__thumb" tabIndex={-1} aria-hidden="true">
        <img src={image} alt="" width="144" height="108" loading="lazy" decoding="async" />
      </Link>

      <div className="event-row__body">
        <div className="event-row__meta">
          <span className="event-row__time">
            <Clock size={15} aria-hidden="true" />
            <span className="tabular">{event.time}</span>
          </span>
          <span className="event-row__venue">
            <MapPin size={14} aria-hidden="true" />
            {venue.name}
            {venue.city !== 'Москва' ? `, ${venue.city}` : ''}
          </span>
        </div>
        <h3 className="event-row__title">
          <Link to={showUrl}>{production.title}</Link>
        </h3>
        {production.subtitle && <p className="event-row__sub">{production.subtitle}</p>}
        <p className="event-row__addr">
          {venue.address}
          {', '}
          {venue.city}
        </p>
      </div>

      <div className="event-row__actions">
        <a
          className="btn btn--primary btn--sm"
          href={event.buyUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Купить билет
          <ArrowUpRight size={16} aria-hidden="true" />
          <span className="sr-only"> (откроется в новой вкладке)</span>
        </a>
        <Link className="btn btn--secondary btn--sm" to={showUrl}>
          О спектакле
        </Link>
      </div>
    </article>
  );
}

import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Clock } from 'lucide-react';
import type { Production } from '../data/productions';
import { formatDayMonth } from '../lib/format';
import { getNextEvent, plainTextFromHtml, productionVenueLabel } from '../lib/catalog';

interface ShowCardProps {
  production: Production;
  variant?: 'grid' | 'feature' | 'compact';
}

export function ShowCard({ production: p, variant = 'grid' }: ShowCardProps) {
  const next = getNextEvent(p.slug);
  const url = `/shows/${p.slug}`;
  const venueLabel = productionVenueLabel(p.slug);
  const excerpt = plainTextFromHtml(p.descriptionHtml);

  if (variant === 'compact') {
    return (
      <article className="show-card show-card--compact">
        <Link to={url} className="show-card__media" tabIndex={-1} aria-hidden="true">
          <img src={p.image} alt="" loading="lazy" decoding="async" />
        </Link>
        <div className="show-card__body">
          <h3 className="show-card__title">
            <Link to={url}>{p.title}</Link>
          </h3>
          {p.subtitle && <p className="show-card__sub">{p.subtitle}</p>}
          <p className="show-card__meta">
            {next && (
              <span>
                <CalendarDays size={14} aria-hidden="true" />
                Ближайший: {formatDayMonth(next.date)}
              </span>
            )}
            {p.duration && (
              <span>
                <Clock size={14} aria-hidden="true" />
                {p.duration}
              </span>
            )}
          </p>
        </div>
      </article>
    );
  }

  const feature = variant === 'feature';

  return (
    <article className={`show-card${feature ? ' show-card--feature' : ''}`}>
      <Link to={url} className="show-card__media" tabIndex={-1} aria-hidden="true">
        <img src={p.image} alt="" loading="lazy" decoding="async" />
        {p.tag && <span className="badge badge--on-image show-card__badge">{p.tag}</span>}
      </Link>
      <div className="show-card__body">
        <h3 className={feature ? 'h3 show-card__title' : 'h4 show-card__title'}>
          <Link to={url}>{p.title}</Link>
        </h3>
        {p.subtitle && <p className="show-card__sub">{p.subtitle}</p>}
        {feature && excerpt && <p className="show-card__excerpt">{excerpt}</p>}
        <p className="show-card__meta">
          {next && (
            <span>
              <CalendarDays size={14} aria-hidden="true" />
              Ближайший: {formatDayMonth(next.date)}
            </span>
          )}
          {p.duration ? (
            <span>
              <Clock size={14} aria-hidden="true" />
              {p.duration}
            </span>
          ) : (
            <span>{venueLabel}</span>
          )}
        </p>
        {feature && (
          <Link to={url} className="link-arrow show-card__cta">
            Подробнее и билеты
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  );
}

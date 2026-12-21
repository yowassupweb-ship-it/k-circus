import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { NewsItem } from '../data/news';

interface NewsCardProps {
  item: NewsItem;
  variant?: 'feature' | 'row';
}

export function NewsCard({ item, variant = 'feature' }: NewsCardProps) {
  const base = `/${item.kind}`;
  const url = `${base}/${item.id}`;
  const kindLabel = item.kind === 'events' ? 'Событие' : 'Пресса';
  const titleNode = item.hasArticle ? <Link to={url}>{item.title}</Link> : item.title;

  if (variant === 'row') {
    return (
      <article className="news-card news-card--row">
        {item.image && (
          <Link to={url} className="news-card__thumb" tabIndex={-1} aria-hidden="true">
            <img src={item.image} alt="" loading="lazy" decoding="async" />
          </Link>
        )}
        <div className="news-card__body">
          <p className="news-card__meta">
            <span>{kindLabel}</span>
            {item.dateText && <span>{item.dateText}</span>}
          </p>
          <h3 className="news-card__title news-card__title--row">{titleNode}</h3>
          {item.hasArticle && (
            <Link to={url} className="link-arrow">
              Читать
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          )}
        </div>
      </article>
    );
  }

  return (
    <article className="news-card news-card--feature">
      {item.image && (
        <Link to={url} className="news-card__media" tabIndex={-1} aria-hidden="true">
          <img src={item.image} alt="" loading="lazy" decoding="async" />
        </Link>
      )}
      <div className="news-card__body">
        <p className="news-card__meta">
          <span>{kindLabel}</span>
          {item.dateText && <span>{item.dateText}</span>}
        </p>
        <h3 className="h3 news-card__title">{titleNode}</h3>
        {item.excerpt && <p className="news-card__excerpt">{item.excerpt}</p>}
        {item.hasArticle && (
          <Link to={url} className="link-arrow">
            Читать далее
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  );
}

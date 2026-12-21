import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionHead } from '../components/SectionHead';
import { NewsCard } from '../components/NewsCard';
import { NotFoundPage } from './NotFoundPage';
import { EVENTS, PRESS, type NewsItem } from '../data/news';
import { usePageMeta } from '../lib/hooks';

interface ArticlePageProps {
  kind: 'events' | 'press';
}

export function ArticlePage({ kind }: ArticlePageProps) {
  const { id } = useParams();
  const isEvents = kind === 'events';
  const items: NewsItem[] = isEvents ? EVENTS : PRESS;
  const item = items.find((entry) => entry.id === id);

  usePageMeta(item ? item.title : 'Материал не найден');

  if (!item || !item.hasArticle) return <NotFoundPage />;

  const base = `/${kind}`;
  const listLabel = isEvents ? 'События' : 'Пресса';
  const kindLabel = isEvents ? 'Событие' : 'Пресса';
  const index = items.findIndex((entry) => entry.id === item.id);
  const others = [...items.slice(index + 1), ...items.slice(0, index)]
    .filter((entry) => entry.hasArticle)
    .slice(0, 3);

  return (
    <>
      <article className="article">
        <div className="container container--narrow">
          <Breadcrumbs
            items={[
              { label: 'Главная', to: '/' },
              { label: listLabel, to: base },
              { label: item.title },
            ]}
          />
          <header className="article__head">
            <p className="article__meta">
              <span className="badge badge--neutral">{kindLabel}</span>
              {item.dateText && <span>{item.dateText}</span>}
            </p>
            <h1 className="h1 article__title">{item.title}</h1>
          </header>
        </div>

        {item.image && (
          <div className="container article__hero">
            <img src={item.image} alt="" decoding="async" />
          </div>
        )}

        <div className="container container--narrow">
          <div className="prose article__body" dangerouslySetInnerHTML={{ __html: item.bodyHtml }} />
          <div className="article__foot">
            <Link to={base} className="btn btn--secondary">
              <ArrowLeft size={17} aria-hidden="true" />
              {isEvents ? 'Все события' : 'Все публикации'}
            </Link>
          </div>
        </div>
      </article>

      {others.length > 0 && (
        <section className="section section--canvas section--tight" aria-labelledby="article-related-title">
          <div className="container">
            <SectionHead
              id="article-related-title"
              eyebrow="Читайте также"
              title={isEvents ? 'Другие события' : 'Другие материалы'}
              action={
                <Link to={base} className="link-arrow">
                  {isEvents ? 'Все события' : 'Вся пресса'}
                </Link>
              }
            />
            <div className="news-grid">
              {others.map((entry) => (
                <NewsCard key={entry.id} item={entry} variant="feature" />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

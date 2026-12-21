import { useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHero } from './PageHero';
import { Pagination } from './States';
import { EVENTS, PRESS, type NewsItem } from '../data/news';
import { PLURAL_EVENTS, pluralize } from '../lib/format';
import { usePageMeta } from '../lib/hooks';

const PAGE_SIZE = 10;

interface MediaArchiveProps {
  kind: 'events' | 'press';
}

export function MediaArchive({ kind }: MediaArchiveProps) {
  const isEvents = kind === 'events';
  const items: NewsItem[] = isEvents ? EVENTS : PRESS;
  const [searchParams, setSearchParams] = useSearchParams();
  const listRef = useRef<HTMLDivElement>(null);

  usePageMeta(
    isEvents ? 'События' : 'Пресса',
    isEvents
      ? 'События Театра кошек Куклачёва: новости, премьеры, гастроли и специальные показы.'
      : 'Пресса о Театре кошек Куклачёва: публикации, интервью и материалы средств массовой информации.',
  );

  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const rawPage = Number.parseInt(searchParams.get('page') ?? '1', 10);
  const page = Math.min(totalPages, Math.max(1, Number.isFinite(rawPage) ? rawPage : 1));
  const visible = isEvents ? items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE) : items;
  const base = `/${kind}`;

  const goPage = (next: number) => {
    setSearchParams(next <= 1 ? {} : { page: String(next) });
    window.requestAnimationFrame(() => {
      listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <>
      <PageHero
        eyebrow="Медиа"
        title={isEvents ? 'События' : 'Пресса'}
        lead={
          isEvents
            ? 'Новости театра, премьеры, гастроли и специальные показы — всё, чем живёт Театр кошек Куклачёва.'
            : 'Публикации и интервью о Театре кошек Куклачёва и его артистах в средствах массовой информации.'
        }
        crumbs={[
          { label: 'Главная', to: '/' },
          { label: isEvents ? 'События' : 'Пресса' },
        ]}
      >
        <p className="page-hero__note">
          {isEvents ? pluralize(items.length, PLURAL_EVENTS) : `${items.length} публикаций`}
        </p>
      </PageHero>

      <section className="section section--flush-top" aria-label={isEvents ? 'Список событий' : 'Список публикаций'}>
        <div className="container">
          <div className="segmented media-tabs" role="navigation" aria-label="Разделы медиа">
            <Link
              to="/events"
              className={`segmented__btn${isEvents ? ' is-active' : ''}`}
              aria-current={isEvents ? 'page' : undefined}
            >
              События
              <span className="segmented__count">{EVENTS.length}</span>
            </Link>
            <Link
              to="/press"
              className={`segmented__btn${!isEvents ? ' is-active' : ''}`}
              aria-current={!isEvents ? 'page' : undefined}
            >
              Пресса
              <span className="segmented__count">{PRESS.length}</span>
            </Link>
          </div>

          <div className="archive-list" ref={listRef}>
            {visible.map((item) => {
              const url = `${base}/${item.id}`;
              const kindLabel = isEvents ? 'Событие' : 'Пресса';
              return (
                <article key={item.id} className="archive-item card">
                  {item.image &&
                    (item.hasArticle ? (
                      <Link to={url} className="archive-item__media" tabIndex={-1} aria-hidden="true">
                        <img src={item.image} alt="" loading="lazy" decoding="async" />
                      </Link>
                    ) : (
                      <div className="archive-item__media" aria-hidden="true">
                        <img src={item.image} alt="" loading="lazy" decoding="async" />
                      </div>
                    ))}
                  <div className="archive-item__body">
                    <p className="archive-item__meta">
                      <span>{kindLabel}</span>
                      {item.dateText && <span>{item.dateText}</span>}
                    </p>
                    <h2 className="h3 archive-item__title">
                      {item.hasArticle ? <Link to={url}>{item.title}</Link> : item.title}
                    </h2>
                    {item.hasArticle
                      ? item.excerpt && <p className="archive-item__excerpt">{item.excerpt}</p>
                      : item.shortHtml && (
                          <div className="prose archive-item__short" dangerouslySetInnerHTML={{ __html: item.shortHtml }} />
                        )}
                    {item.hasArticle && (
                      <Link to={url} className="link-arrow archive-item__link">
                        Читать далее
                        <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {isEvents && totalPages > 1 && (
            <Pagination page={page} totalPages={totalPages} onChange={goPage} label="Страницы событий" />
          )}
        </div>
      </section>
    </>
  );
}

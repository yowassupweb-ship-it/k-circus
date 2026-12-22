import { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, FileSearch, RotateCcw, Search, X } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { EmptyState } from '../components/States';
import { DOCS, DOC_GROUPS, type DocGroupId, type DocType } from '../data/docs';
import { PLURAL_DOCS, pluralize } from '../lib/format';
import { usePageMeta } from '../lib/hooks';

const TYPE_LABEL: Record<DocType, string> = {
  pdf: 'PDF',
  xlsx: 'XLSX',
  docx: 'DOCX',
  doc: 'DOC',
  rar: 'RAR',
  zip: 'ZIP',
  image: 'IMG',
  site: 'Сайт',
  file: 'Файл',
};

type GroupFilter = 'all' | DocGroupId;

export function DocumentsPage() {
  usePageMeta(
    'Официальная документация',
    'Официальные документы Театра кошек Куклачёва: устав, лицензия, билеты и льготы, планы финансово-хозяйственной деятельности, отчётность и противодействие коррупции.',
  );

  const [group, setGroup] = useState<GroupFilter>('all');
  const [query, setQuery] = useState('');

  const normalized = query.trim().toLowerCase();

  const filtered = useMemo(
    () =>
      DOCS.filter((doc) => {
        if (group !== 'all' && doc.group !== group) return false;
        if (normalized && !doc.title.toLowerCase().includes(normalized)) return false;
        return true;
      }),
    [group, normalized],
  );

  const groupCounts = useMemo(() => {
    const map = new Map<DocGroupId, number>();
    for (const doc of DOCS) map.set(doc.group, (map.get(doc.group) ?? 0) + 1);
    return map;
  }, []);

  const visibleGroups = DOC_GROUPS.map((g) => ({
    ...g,
    items: filtered.filter((doc) => doc.group === g.id),
  })).filter((g) => g.items.length > 0);

  const hasFilters = group !== 'all' || normalized !== '';

  const reset = () => {
    setGroup('all');
    setQuery('');
  };

  return (
    <>
      <PageHero
        eyebrow="Документы"
        title="Официальная документация"
        lead="Устав, лицензия, билеты и льготы, финансово-хозяйственная деятельность и противодействие коррупции — все официальные документы театра в одном месте."
        crumbs={[
          { label: 'Главная', to: '/' },
          { label: 'О театре', to: '/#about' },
          { label: 'Документация' },
        ]}
      >
        <p className="page-hero__note">{pluralize(DOCS.length, PLURAL_DOCS)} в шести разделах</p>
      </PageHero>

      <section className="section section--flush-top" aria-label="Список документов">
        <div className="container">
          <div className="docs-toolbar card card--pad">
            <div className="field docs-toolbar__search">
              <label htmlFor="docs-search" className="sr-only">
                Поиск по документам
              </label>
              <div className="input-wrap">
                <Search size={18} aria-hidden="true" className="input-wrap__icon" />
                <input
                  id="docs-search"
                  type="search"
                  className="field__control"
                  placeholder="Поиск по названию документа"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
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
            <div className="chip-scroll" role="group" aria-label="Разделы документов">
              <button
                type="button"
                className="chip"
                aria-pressed={group === 'all'}
                onClick={() => setGroup('all')}
              >
                Все
                <span className="chip__count">{DOCS.length}</span>
              </button>
              {DOC_GROUPS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  className="chip"
                  aria-pressed={group === g.id}
                  onClick={() => setGroup(g.id)}
                >
                  {g.title}
                  <span className="chip__count">{groupCounts.get(g.id) ?? 0}</span>
                </button>
              ))}
            </div>
            {hasFilters && (
              <div className="docs-toolbar__foot">
                <p className="small muted" aria-live="polite">
                  Найдено: {pluralize(filtered.length, PLURAL_DOCS)}
                </p>
                <button type="button" className="btn btn--ghost btn--sm" onClick={reset}>
                  <RotateCcw size={15} aria-hidden="true" />
                  Сбросить
                </button>
              </div>
            )}
          </div>

          {visibleGroups.length === 0 ? (
            <div className="card card--flat docs-empty">
              <EmptyState
                icon={<FileSearch size={26} />}
                title="Документы не найдены"
                text="Попробуйте изменить запрос или выбрать другой раздел."
                action={
                  <button type="button" className="btn btn--primary" onClick={reset}>
                    <RotateCcw size={16} aria-hidden="true" />
                    Сбросить поиск
                  </button>
                }
              />
            </div>
          ) : (
            <div className="docs-groups">
              {visibleGroups.map((g) => (
                <section key={g.id} className="docs-group" aria-labelledby={`docs-${g.id}`}>
                  <div className="docs-group__head">
                    <h2 className="h3" id={`docs-${g.id}`}>
                      {g.title}
                    </h2>
                    <p className="muted">{g.note}</p>
                  </div>
                  <ul className="doc-list card">
                    {g.items.map((doc) => (
                      <li key={doc.href}>
                        <a
                          className="doc-row"
                          href={doc.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span className={`doc-row__type doc-row__type--${doc.type}`} aria-hidden="true">
                            {TYPE_LABEL[doc.type]}
                          </span>
                          <span className="doc-row__title">{doc.title}</span>
                          <span className="doc-row__action" aria-hidden="true">
                            {doc.external ? <ArrowUpRight size={18} /> : <ExternalLink size={18} />}
                          </span>
                          <span className="sr-only"> (откроется в новой вкладке)</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

import { Link } from 'react-router-dom';
import { Ticket } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ShowCard } from '../components/ShowCard';
import { CtaBand } from '../components/CtaBand';
import { PRODUCTIONS } from '../data/productions';
import { productionsByNextDate } from '../lib/catalog';
import { PLURAL_SHOWS, pluralize } from '../lib/format';
import { usePageMeta } from '../lib/hooks';

export function ShowsPage() {
  usePageMeta(
    'Спектакли',
    'Репертуар Театра кошек Куклачёва: сказочные истории, приключения котов-чемпионов, бенефисы и музыкальные вечера.',
  );

  const productions = productionsByNextDate();

  return (
    <>
      <PageHero
        eyebrow="Репертуар"
        title="Спектакли"
        lead="Сказочные истории, приключения котов-чемпионов и бенефисы Юрия Куклачёва. Выберите спектакль — даты и билеты уже внутри."
        crumbs={[
          { label: 'Главная', to: '/' },
          { label: 'Спектакли' },
        ]}
      >
        <p className="page-hero__note">
          <Ticket size={17} aria-hidden="true" />
          {pluralize(PRODUCTIONS.length, PLURAL_SHOWS)} в репертуаре · билеты на tickets.mos.ru и intickets.ru
        </p>
      </PageHero>

      <section className="section section--flush-top" aria-labelledby="shows-list-title">
        <div className="container">
          <h2 id="shows-list-title" className="sr-only">
            Список спектаклей
          </h2>
          <div className="shows-grid">
            {productions.map((p) => (
              <ShowCard key={p.slug} production={p} />
            ))}
          </div>
          <p className="shows-note small muted">
            Ищете конкретную дату?{' '}
            <Link to="/afisha" className="link-underline">
              Откройте афишу
            </Link>{' '}
            — там все ближайшие спектакли и площадки.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

import { PageHero } from '../components/PageHero';
import { CtaBand } from '../components/CtaBand';
import { ANIMALS, PEOPLE } from '../data/troupe';
import { PLURAL_SHOWS, pluralize } from '../lib/format';
import { usePageMeta } from '../lib/hooks';

export function TroupePage() {
  usePageMeta(
    'Труппа',
    'Труппа Театра кошек Куклачёва: артисты театра и пушистые звёзды — кошки и собаки, которые выходят на сцену.',
  );

  return (
    <>
      <PageHero
        eyebrow="Труппа"
        title="Люди и кошки"
        lead="Артисты, которые каждый день выходят на сцену. Без людей не было бы номеров, а без хвостатых — самого театра."
        crumbs={[
          { label: 'Главная', to: '/' },
          { label: 'О театре' },
          { label: 'Труппа' },
        ]}
      >
        <div className="chip-row page-hero__chips">
          <a href="#people" className="chip">
            Бесхвостые
            <span className="chip__count">{PEOPLE.length}</span>
          </a>
          <a href="#animals" className="chip">
            Хвостатые
            <span className="chip__count">{ANIMALS.length}</span>
          </a>
        </div>
      </PageHero>

      <section className="section section--flush-top" id="people" aria-labelledby="troupe-people-title">
        <div className="container">
          <div className="section-head">
            <div className="section-head__text">
              <span className="eyebrow">Бесхвостые</span>
              <h2 className="h2" id="troupe-people-title">
                Артисты театра
              </h2>
              <p className="lead">
                Народные и заслуженные артисты, клоуны, режиссёры и музыканты — династия Куклачёвых и их коллеги.
              </p>
            </div>
            <p className="small muted troupe-count">{pluralize(PEOPLE.length, ['артист', 'артиста', 'артистов'])}</p>
          </div>

          <ul className="people-grid">
            {PEOPLE.map((person) => (
              <li key={person.name} className="person-card">
                <div className="person-card__photo">
                  <img src={person.img} alt={`${person.name}${person.role ? ` — ${person.role}` : ''}`} loading="lazy" decoding="async" />
                </div>
                <h3 className="person-card__name">{person.name}</h3>
                {person.role && <p className="person-card__role">{person.role}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--canvas" id="animals" aria-labelledby="troupe-animals-title">
        <div className="container">
          <div className="section-head">
            <div className="section-head__text">
              <span className="eyebrow">Хвостатые</span>
              <h2 className="h2" id="troupe-animals-title">
                Кошки и собаки
              </h2>
              <p className="lead">
                Пушистые артисты с характерами и привычками. Каждый из них выходит на сцену только потому, что ему
                это нравится.
              </p>
            </div>
            <p className="small muted troupe-count">{pluralize(ANIMALS.length, PLURAL_SHOWS)}</p>
          </div>

          <ul className="animals-grid">
            {ANIMALS.map((animal) => (
              <li key={animal.name} className="animal-card">
                <div className="animal-card__photo">
                  <img src={animal.img} alt={animal.name} loading="lazy" decoding="async" />
                </div>
                <h3 className="animal-card__name">{animal.name}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

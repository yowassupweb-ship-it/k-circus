import { ArrowUpRight, CalendarDays, Mail, MapPin, Phone, Theater } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { GASTROLI } from '../data/gastroli';
import { CONTACT_TOUR_ORGANIZERS } from '../data/contacts';
import { dateTile } from '../lib/format';
import { usePageMeta } from '../lib/hooks';

export function GastroliPage() {
  usePageMeta(
    'Гастроли',
    'Гастроли Театра кошек Куклачёва: Екатерина Куклачёва и пушистые артисты в Симферополе, Севастополе и Керчи. Контакты для организаторов гастролей.',
  );

  return (
    <>
      <PageHero
        eyebrow="Гастроли"
        title="Театр едет к вам"
        lead="Екатерина Куклачёва и пушистые артисты — в весенних гастролях по Крыму. А для организаторов выездных спектаклей мы оставили прямые контакты."
        crumbs={[
          { label: 'Главная', to: '/' },
          { label: 'Гастроли' },
        ]}
      >
        <p className="page-hero__note">
          <Theater size={17} aria-hidden="true" />
          Екатерина Куклачёва · весна 2027
        </p>
      </PageHero>

      <section className="section section--flush-top" aria-labelledby="gastroli-dates-title">
        <div className="container">
          <h2 className="h3 gastroli-heading" id="gastroli-dates-title">
            <CalendarDays size={20} aria-hidden="true" />
            Ближайшие гастроли
          </h2>
          <div className="gastro-grid">
            {GASTROLI.map((item) => {
              const tile = dateTile(item.date);
              return (
                <article key={`${item.date}-${item.city}`} className="gastro-card card">
                  <div className="gastro-card__top">
                    <div className="gastro-card__date" aria-hidden="true">
                      <span className="gastro-card__day tabular">{tile.day}</span>
                      <span className="gastro-card__month">
                        {tile.monthGen} {item.date.slice(0, 4)}
                      </span>
                    </div>
                    <span className="badge badge--neutral">{tile.weekdayShort}</span>
                  </div>
                  <div className="gastro-card__body">
                    <h3 className="h3 gastro-card__city">{item.city}</h3>
                    <p className="gastro-card__venue">
                      <MapPin size={16} aria-hidden="true" />
                      {item.venue}
                    </p>
                    <p className="gastro-card__time">
                      Начало в <strong className="tabular">{item.time}</strong>
                    </p>
                  </div>
                  <a
                    href={item.buyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary gastro-card__btn"
                  >
                    Купить билет
                    <ArrowUpRight size={17} aria-hidden="true" />
                    <span className="sr-only"> (откроется в новой вкладке)</span>
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="gastroli-org-title">
        <div className="container">
          <div className="organizer-band">
            <div className="organizer-band__copy">
              <span className="eyebrow eyebrow--on-dark">Организаторам</span>
              <h2 className="h2" id="gastroli-org-title">
                Пригласите театр на гастроли
              </h2>
              <p>
                Выездные спектакли, бенефисы и большие шоу с участием Юрия и Дмитрия Куклачёвых. Расскажем о
                технических требованиях и поможем спланировать даты.
              </p>
              <p className="organizer-band__person">
                {CONTACT_TOUR_ORGANIZERS.role} — {CONTACT_TOUR_ORGANIZERS.name}
              </p>
            </div>
            <div className="organizer-band__contacts">
              <a href={CONTACT_TOUR_ORGANIZERS.phoneHref} className="organizer-band__contact">
                <Phone size={18} aria-hidden="true" />
                <span>
                  <small>Телефон</small>
                  {CONTACT_TOUR_ORGANIZERS.phone}
                </span>
              </a>
              <a href={`mailto:${CONTACT_TOUR_ORGANIZERS.email}`} className="organizer-band__contact">
                <Mail size={18} aria-hidden="true" />
                <span>
                  <small>E-mail</small>
                  {CONTACT_TOUR_ORGANIZERS.email}
                </span>
              </a>
              <a
                href={CONTACT_TOUR_ORGANIZERS.raiderHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--light"
              >
                {CONTACT_TOUR_ORGANIZERS.raiderLabel}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import { Link } from 'react-router-dom';
import {
  Accessibility,
  ArrowRight,
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
  Ticket,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SectionHead } from '../components/SectionHead';
import {
  CONTACT_ACCESSIBILITY,
  CONTACT_DEPARTMENTS,
  CONTACT_DIRECTIONS,
  CONTACT_FOUNDER,
  CONTACT_HOURS,
  CONTACT_LEADERSHIP,
  CONTACT_RECEPTION,
  CONTACT_TICKETS,
  CONTACT_TOUR_ORGANIZERS,
  type ContactLine,
} from '../data/contacts';
import { SITE } from '../data/site';
import { usePageMeta } from '../lib/hooks';

function LineItem({ line }: { line: ContactLine }) {
  return (
    <li className="contact-line">
      <span className="contact-line__label">{line.label}</span>
      {line.href ? (
        <a className="contact-line__value contact-line__value--link" href={line.href}>
          {line.value}
        </a>
      ) : (
        <span className="contact-line__value">{line.value}</span>
      )}
    </li>
  );
}

export function ContactsPage() {
  usePageMeta(
    'Контакты',
    'Контакты Театра кошек Куклачёва: Москва, Кутузовский проспект, 25. Телефоны кассы и отдела бронирования, как добраться, часы работы, руководство и реквизиты.',
  );

  return (
    <>
      <PageHero
        eyebrow="Контакты"
        title="Как нас найти"
        lead="Театр кошек Куклачёва находится в Москве на Кутузовском проспекте, 25 — в двух остановках от метро и МЦК «Кутузовская»."
        crumbs={[
          { label: 'Главная', to: '/' },
          { label: 'Контакты' },
        ]}
      />

      <section className="section section--flush-top" aria-label="Адрес и карта">
        <div className="container">
          <div className="contacts-top">
            <div className="contacts-map card">
              <iframe
                title="Театр кошек Куклачёва на карте Москвы"
                src={SITE.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="contacts-map__bar">
                <div className="contacts-map__addr">
                  <MapPin size={20} aria-hidden="true" />
                  <div>
                    <strong>{SITE.addressShort}</strong>
                    <span>м. Кутузовская · МЦК Кутузовская · м. Студенческая</span>
                  </div>
                </div>
                <a href={SITE.mapLink} target="_blank" rel="noopener noreferrer" className="btn btn--secondary btn--sm">
                  Открыть в Яндекс.Картах
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="contacts-side">
              <div className="card card--pad contacts-block">
                <h2 className="h3">Как добраться</h2>
                <ul className="contacts-directions">
                  {CONTACT_DIRECTIONS.map((d) => (
                    <li key={d.from}>
                      <strong>{d.from}</strong>
                      <p>{d.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card card--pad contacts-block contacts-block--soft">
                <h2 className="h3">
                  <Accessibility size={20} aria-hidden="true" />
                  Доступность
                </h2>
                <p>{CONTACT_ACCESSIBILITY}</p>
                <Link to="/faq" className="link-arrow">
                  Вопросы о посещении
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--canvas section--tight" aria-labelledby="contacts-phone-title">
        <div className="container">
          <SectionHead
            id="contacts-phone-title"
            eyebrow="Связаться"
            title="Телефоны и почта"
            lead="Касса и отдел бронирования работают ежедневно. Для организаторов гастролей — отдельный контакт выездного отдела."
          />
          <div className="contacts-cards">
            <div className="card card--pad contacts-card">
              <div className="contacts-card__head">
                <span className="contacts-card__icon" aria-hidden="true">
                  <Ticket size={20} />
                </span>
                <h3 className="h4">Билеты и касса</h3>
              </div>
              <ul className="contact-lines">
                {CONTACT_TICKETS.map((line) => (
                  <LineItem key={line.label} line={line} />
                ))}
              </ul>
              <hr className="divider" />
              <ul className="contact-lines">
                {CONTACT_HOURS.map((line) => (
                  <li key={line.label} className="contact-line">
                    <span className="contact-line__label">
                      <Clock size={15} aria-hidden="true" />
                      {line.label}
                    </span>
                    <span className="contact-line__value">{line.value}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card card--pad contacts-card">
              <div className="contacts-card__head">
                <span className="contacts-card__icon" aria-hidden="true">
                  <Phone size={20} />
                </span>
                <h3 className="h4">Отделы театра</h3>
              </div>
              <ul className="contact-lines">
                {CONTACT_DEPARTMENTS.map((line) => (
                  <LineItem key={line.label} line={line} />
                ))}
              </ul>
            </div>

            <div className="card card--pad contacts-card">
              <div className="contacts-card__head">
                <span className="contacts-card__icon" aria-hidden="true">
                  <Send size={20} />
                </span>
                <h3 className="h4">Организаторам гастролей</h3>
              </div>
              <p className="muted">
                {CONTACT_TOUR_ORGANIZERS.role} — {CONTACT_TOUR_ORGANIZERS.name}
              </p>
              <ul className="contact-lines">
                <li className="contact-line">
                  <span className="contact-line__label">Телефон</span>
                  <a className="contact-line__value contact-line__value--link" href={CONTACT_TOUR_ORGANIZERS.phoneHref}>
                    {CONTACT_TOUR_ORGANIZERS.phone}
                  </a>
                </li>
                <li className="contact-line">
                  <span className="contact-line__label">E-mail</span>
                  <a
                    className="contact-line__value contact-line__value--link"
                    href={`mailto:${CONTACT_TOUR_ORGANIZERS.email}`}
                  >
                    {CONTACT_TOUR_ORGANIZERS.email}
                  </a>
                </li>
              </ul>
              <a
                href={CONTACT_TOUR_ORGANIZERS.raiderHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary btn--sm contacts-card__btn"
              >
                {CONTACT_TOUR_ORGANIZERS.raiderLabel}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight" aria-label="Руководство и реквизиты">
        <div className="container">
          <div className="contacts-about-grid">
            <div className="card card--pad contacts-block">
              <h2 className="h3">Руководство</h2>
              <dl className="contacts-leadership">
                {CONTACT_LEADERSHIP.map((person) => (
                  <div key={person.role}>
                    <dt>{person.role}</dt>
                    <dd>{person.name}</dd>
                  </div>
                ))}
              </dl>
              <p className="small muted contacts-reception">{CONTACT_RECEPTION}</p>
            </div>

            <div className="card card--pad contacts-block">
              <h2 className="h3">О театре</h2>
              <p>{SITE.legalNameFull}</p>
              <p className="muted">
                Юридический и фактический (почтовый) адрес: 121151, г. Москва, Кутузовский проспект, д. 25.
              </p>
              <p>{CONTACT_FOUNDER}</p>
              <ul className="contacts-links">
                <li>
                  <a href={SITE.wellfond} target="_blank" rel="noopener noreferrer" className="link-arrow">
                    Школа доброты Юрия Куклачёва
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href={SITE.vk} target="_blank" rel="noopener noreferrer" className="link-arrow">
                    Группа ВКонтакте
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href={SITE.telegram} target="_blank" rel="noopener noreferrer" className="link-arrow">
                    Telegram-канал
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href={SITE.cultureContacts} target="_blank" rel="noopener noreferrer" className="link-arrow">
                    Департамент культуры города Москвы
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href={SITE.busGov} target="_blank" rel="noopener noreferrer" className="link-arrow">
                    Оценить Театр кошек Куклачёва
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SITE.email}`} className="link-arrow">
                    <Mail size={15} aria-hidden="true" />
                    {SITE.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

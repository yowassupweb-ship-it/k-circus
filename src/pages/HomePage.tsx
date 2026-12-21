import { Link } from 'react-router-dom';
import { ArrowRight, Baby, Clock, Send, Timer } from 'lucide-react';
import { PromoCarousel } from '../components/PromoCarousel';
import { SectionHead } from '../components/SectionHead';
import { EventRow } from '../components/EventRow';
import { ShowCard } from '../components/ShowCard';
import { NewsCard } from '../components/NewsCard';
import { SCHEDULE } from '../data/schedule';
import { EVENTS } from '../data/news';
import { PRODUCTIONS } from '../data/productions';
import { PRODUCTION_BY_SLUG } from '../lib/catalog';
import { HISTORY_FACTS } from '../data/history';
import { CAT_STORIES } from '../data/cats';
import { TELEGRAM_POSTERS } from '../data/promos';
import { SITE } from '../data/site';
import { formatDayMonth, PLURAL_EVENTS, pluralize } from '../lib/format';
import { usePageMeta } from '../lib/hooks';

export function HomePage() {
  usePageMeta(
    '',
    'Официальный сайт Театра кошек Куклачёва: афиша спектаклей, билеты, гастроли, история театра, труппа, экскурсии, магазин книг и проект «Кошки Донбасса».',
  );

  const nextEvent = SCHEDULE[0];
  const nextProduction = PRODUCTION_BY_SLUG[nextEvent.production];
  const previewEvents = SCHEDULE.slice(0, 6);
  const featured = PRODUCTIONS.filter((p) => p.featured);
  const leadShow = featured[0];
  const sideShows = featured.slice(1, 4);
  const latestNews = EVENTS.slice(0, 3);

  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="container hero__grid">
          <div className="hero__copy reveal">
            <span className="eyebrow">Театр кошек Куклачёва · Москва</span>
            <h1 className="display hero__title">
              Где кошки — <span className="accent">артисты</span>.
            </h1>
            <p className="lead hero__lead">
              Единственный в мире театр кошек. На сцене — сказочные истории, головокружительные трюки и пушистые
              артисты, которые говорят со зрителем на языке чувств.
            </p>
            <div className="hero__actions">
              <Link to="/afisha" className="btn btn--primary btn--lg">
                Выбрать спектакль
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/history" className="btn btn--secondary btn--lg">
                О театре
              </Link>
            </div>
            <ul className="hero__facts">
              <li>
                <strong>Ближайший спектакль</strong>
                <span>
                  {formatDayMonth(nextEvent.date)}, {nextEvent.time} — «{nextProduction.title}»
                </span>
              </li>
              <li>
                <strong>Адрес</strong>
                <span>Кутузовский проспект, 25</span>
              </li>
              <li>
                <strong>Касса</strong>
                <span>ежедневно с 11:00 до 19:00</span>
              </li>
            </ul>
          </div>

          <div className="hero__showcase reveal">
            <PromoCarousel />
          </div>
        </div>
      </section>

      {/* ---------------- Ближайшие спектакли ---------------- */}
      <section className="section section--canvas" aria-labelledby="home-afisha-title">
        <div className="container">
          <SectionHead
            id="home-afisha-title"
            eyebrow="Афиша"
            title="Ближайшие спектакли"
            lead={`${pluralize(SCHEDULE.length, PLURAL_EVENTS)} по ${formatDayMonth(SCHEDULE[SCHEDULE.length - 1].date)} — в театре на Кутузовском и на выездных площадках.`}
            action={
              <Link to="/afisha" className="link-arrow">
                Вся афиша
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            }
          />
          <div className="home-events">
            {previewEvents.map((event) => (
              <EventRow key={event.id} event={event} production={PRODUCTION_BY_SLUG[event.production]} showDate />
            ))}
          </div>
          <div className="home-events__more">
            <Link to="/afisha" className="btn btn--secondary">
              Смотреть все события и площадки
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <p className="small muted">Билеты — на tickets.mos.ru и intickets.ru</p>
          </div>
        </div>
      </section>

      {/* ---------------- О театре (dark band) ---------------- */}
      <section className="section section--tight">
        <div className="container">
          <div className="about-band">
            <div className="about-band__glow" aria-hidden="true" />
            <div className="about-band__copy">
              <span className="eyebrow eyebrow--on-dark">О театре</span>
              <h2 className="h2">Территория любви и доброты</h2>
              <p className="about-band__lead">
                Театр открыл двери 1 января 1990 года. Здесь нет слова «дрессировка» — только игра, терпение и
                уважение к характеру каждой кошки. Небольшой подъём в зале, кресла без подлокотников и
                климат-контроль: смотреть спектакль удобно с любого места.
              </p>
              <dl className="about-band__stats">
                {HISTORY_FACTS.map((fact) => (
                  <div key={fact.label} className="about-band__stat">
                    <dt>{fact.value}</dt>
                    <dd>{fact.label}</dd>
                  </div>
                ))}
              </dl>
              <div className="about-band__actions">
                <Link to="/history" className="btn btn--light">
                  История театра
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link to="/troupe" className="btn btn--on-dark">
                  Труппа
                </Link>
              </div>
            </div>
            <div className="about-band__media" aria-hidden="true">
              <figure className="about-band__img about-band__img--main">
                <img src="/uploads/ANT_4018.jpg" alt="" loading="lazy" decoding="async" />
              </figure>
              <figure className="about-band__img about-band__img--sub">
                <img src="/uploads/ANT_3973.jpg" alt="" loading="lazy" decoding="async" />
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Спектакли ---------------- */}
      <section className="section" aria-labelledby="home-shows-title">
        <div className="container">
          <SectionHead
            id="home-shows-title"
            eyebrow="Репертуар"
            title="Спектакли"
            lead="Сказочные истории, бенефисы и музыкальные вечера — выберите свой."
            action={
              <Link to="/shows" className="link-arrow">
                Все спектакли
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            }
          />
          <div className="home-shows">
            <ShowCard production={leadShow} variant="feature" />
            <div className="home-shows__side">
              {sideShows.map((p) => (
                <ShowCard key={p.slug} production={p} variant="compact" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Кошки Донбасса ---------------- */}
      <section className="section section--tight" aria-labelledby="home-cats-title">
        <div className="container">
          <div className="cats-promo">
            <div className="cats-promo__copy">
              <span className="eyebrow">Специальный проект</span>
              <h2 className="h2" id="home-cats-title">
                Кошки Донбасса
              </h2>
              <p className="lead">
                Вижа, Глуша и Холли прошли путь от опасности и приюта до заботы, реабилитации и сцены Театра кошек.
                Теперь их истории помогают другим животным находить дом.
              </p>
              <div className="cats-promo__actions">
                <Link to="/cats" className="btn btn--primary">
                  Читать истории
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link to="/cats#kittens" className="btn btn--secondary">
                  Котята ищут дом
                </Link>
              </div>
            </div>
            <div className="cats-promo__cats" aria-hidden="true">
              {CAT_STORIES.map((cat) => (
                <div key={cat.name} className="cats-promo__cat">
                  <img src={cat.img} alt="" width="132" height="160" loading="lazy" decoding="async" />
                  <span>{cat.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- События ---------------- */}
      <section className="section section--canvas" aria-labelledby="home-news-title">
        <div className="container">
          <SectionHead
            id="home-news-title"
            eyebrow="Жизнь театра"
            title="События"
            action={
              <Link to="/events" className="link-arrow">
                Все события
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            }
          />
          <div className="home-news">
            <NewsCard item={latestNews[0]} variant="feature" />
            <div className="home-news__side">
              {latestNews.slice(1).map((item) => (
                <NewsCard key={item.id} item={item} variant="row" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Telegram ---------------- */}
      <section className="section section--tight" aria-labelledby="home-tg-title">
        <div className="container">
          <div className="telegram-band">
            <div className="telegram-band__copy">
              <span className="eyebrow">Telegram-канал</span>
              <h2 className="h2" id="home-tg-title">
                Анонсы, закулисье и новые истории
              </h2>
              <p className="lead">
                Первыми узнавайте о премьерах, гастролях и специальных показах — и заглядывайте за кулисы театра.
              </p>
              <a
                href={SITE.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary btn--lg"
              >
                <Send size={18} aria-hidden="true" />
                Подписаться на канал
              </a>
            </div>
            <div className="telegram-band__posters">
              {TELEGRAM_POSTERS.map((poster) => (
                <a
                  key={poster.image}
                  href={SITE.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="telegram-band__poster"
                  aria-label={`${poster.alt} — открыть Telegram-канал театра`}
                >
                  <img src={poster.image} alt={poster.alt} loading="lazy" decoding="async" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Полезно знать ---------------- */}
      <section className="section section--tight section--flush-top" aria-label="Полезно знать">
        <div className="container">
          <div className="info-strip">
            <div className="info-strip__item">
              <span className="info-strip__icon" aria-hidden="true">
                <Clock size={20} />
              </span>
              <div>
                <h3 className="h4">Касса театра</h3>
                <p>Ежедневно с 11:00 до 19:00</p>
              </div>
            </div>
            <div className="info-strip__item">
              <span className="info-strip__icon" aria-hidden="true">
                <Timer size={20} />
              </span>
              <div>
                <h3 className="h4">Длительность</h3>
                <p>Большинство спектаклей — 1 час 40 минут с антрактом</p>
              </div>
            </div>
            <div className="info-strip__item">
              <span className="info-strip__icon" aria-hidden="true">
                <Baby size={20} />
              </span>
              <div>
                <h3 className="h4">Детям до трёх лет</h3>
                <p>Вход в театр бесплатный</p>
              </div>
            </div>
            <Link to="/faq" className="link-arrow info-strip__link">
              Все вопросы и ответы
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

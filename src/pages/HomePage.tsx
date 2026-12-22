import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { VisitorIcon } from '../components/VisitorIcon';
import { TicketLink, HistoryLink } from '../components/TheatreLinks';
import { TelegramMark } from '../components/SocialMarks';
import { PromoCarousel } from '../components/PromoCarousel';
import { SectionHead } from '../components/SectionHead';
import { CastAlbum } from '../components/CastAlbum';
import { StageTrim } from '../components/StageTrim';
import { Playbill } from '../components/Playbill';
import { ShowCard } from '../components/ShowCard';
import { NewsCard } from '../components/NewsCard';
import { EVENTS } from '../data/news';
import { PRODUCTIONS } from '../data/productions';
import { HISTORY_FACTS } from '../data/history';
import { CAT_STORIES } from '../data/cats';
import { TELEGRAM_POSTERS } from '../data/promos';
import { SITE } from '../data/site';
import { usePageMeta } from '../lib/hooks';

export function HomePage() {
  usePageMeta(
    '',
    'Официальный сайт Театра кошек Куклачёва: афиша спектаклей, билеты, гастроли, история театра, труппа, экскурсии, магазин книг и проект «Кошки Донбасса».',
  );

  const featured = PRODUCTIONS.filter((p) => p.featured);
  const leadShow = featured[0];
  const sideShows = featured.slice(1, 4);
  const latestNews = EVENTS.slice(0, 4);

  return (
    <>
      <section className="hero" aria-labelledby="theatre-name">
        <StageTrim />
        <div className="container hero__grid">
          <div className="hero__copy">
            <div className="hero__since">
              <span aria-hidden="true" />
              Москва <i aria-hidden="true" /> с {SITE.founded} года
              <span aria-hidden="true" />
            </div>
            <h1 className="hero__title" id="theatre-name">
              Театр кошек{' '}
              <span>
                Куклачёва
                <svg viewBox="0 0 425 35" aria-hidden="true" fill="currentColor">
                  <path d="M2 30Q164 -14 395 11Q422 15 423 21Q422 25 406 22Q225 -2 16 32Q-5 36 2 30Z" />
                  <path d="M122 28Q264 6 366 25Q390 31 362 28Q261 15 122 30Z" />
                </svg>
              </span>
            </h1>
            <p className="hero__lead">
              Единственный в мире театр, где главные роли играют кошки
            </p>
            <div className="hero__actions">
              <TicketLink />
              <HistoryLink />
            </div>
          </div>
          <div className="hero__stage">
            <img src="/art/curtain-call.webp"
              srcSet="/art/curtain-call-small.webp 900w, /art/curtain-call.webp 1536w"
              sizes="(max-width: 760px) 100vw, (min-width: 1440px) 765px, 54vw"
              width="1536" height="1024" fetchPriority="high"
              alt="Рыжий кот дотянулся лапкой до красного носа Юрия Куклачёва. За ними наблюдают ещё две кошки." />
          </div>
        </div>
        <svg className="hero__edge" viewBox="0 0 1440 74" preserveAspectRatio="none" aria-hidden="true">
          <path fill="currentColor" d="M0 26Q150 66 367 40T763 36T1110 31T1440 27V75H0Z" />
          <path className="hero__stitch" fill="none" strokeWidth="1.5" strokeDasharray="7 7" d="M0 37Q150 77 367 51T763 47T1110 42T1440 38" />
        </svg>
      </section>

      <Playbill />

      <div className="container home-announcement">
        <PromoCarousel />
      </div>

      {/* ---------------- О театре (dark band) ---------------- */}
      <section className="section section--tight">
        <div className="container">
          <div className="about-band" id="about">
            <div className="about-band__copy">
              <span className="eyebrow eyebrow--on-dark">О театре</span>
              <h2 className="h2">Территория любви и доброты</h2>
              <p className="about-band__lead">
                1 января 1990 года Юрий Куклачёв открыл театр на Кутузовском проспекте. А задолго
                до открытия у него уже были первые артисты — <Link to="/history#debut" className="about-band__story">Кутька и Стрелка</Link>.
                Один выскакивал из огромной конфеты, другая никак не хотела расставаться с любимой кастрюлей.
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
                </Link>
                <Link to="/troupe" className="btn btn--on-dark">
                  Вся труппа
                </Link>
              </div>
            </div>
            <CastAlbum />
          </div>
        </div>
      </section>

      {/* ---------------- Спектакли ---------------- */}
      <section className="section section--flush-top" aria-labelledby="home-shows-title">
        <div className="container">
          <SectionHead
            id="home-shows-title"
            eyebrow="Репертуар"
            title="На сцене театра"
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
                <TelegramMark />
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
      <section className="section section--tight section--flush-top" aria-labelledby="visitor-guide">
        <div className="container">
          <div className="info-strip">
            <div className="info-strip__head">
              <h2 className="h3" id="visitor-guide">Перед визитом</h2>
              <Link to="/faq" className="link-underline">Все вопросы и ответы</Link>
            </div>
            <Link to="/contacts" className="info-strip__item">
              <VisitorIcon name="route" />
              <div>
                <h3 className="h4">Как добраться</h3>
                <p>{SITE.addressShort}</p>
              </div>
            </Link>
            <div className="info-strip__item">
              <VisitorIcon name="office" />
              <div>
                <h3 className="h4">Касса театра</h3>
                <p>Ежедневно с 11:00 до 19:00</p>
              </div>
            </div>
            <div className="info-strip__item">
              <VisitorIcon name="watch" />
              <div>
                <h3 className="h4">Длительность</h3>
                <p>Большинство спектаклей идут 1 час 40 минут с антрактом</p>
              </div>
            </div>
            <div className="info-strip__item">
              <VisitorIcon name="kitten" />
              <div>
                <h3 className="h4">Детям до трёх лет</h3>
                <p>Вход в театр бесплатный</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

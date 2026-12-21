import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, MapPin, Phone } from 'lucide-react';
import {
  CATS_HERO,
  CATS_NAV,
  CAT_KITTENS,
  CAT_PEOPLE,
  CAT_PROJECT,
  CAT_SHELTER,
  CAT_STORIES,
  CAT_WHY,
} from '../data/cats';
import { usePageMeta } from '../lib/hooks';

export function CatsPage() {
  usePageMeta(
    'Кошки Донбасса',
    'Специальный проект Театра кошек Куклачёва «Кошки Донбасса»: истории фронтовых кошек Вижи, Глуши и Холли, приют «Кошкин дом» и котята, которые ищут дом.',
  );

  return (
    <div className="cats-page">
      <section className="cats-hero" aria-labelledby="cats-title">
        <div className="cats-hero__glow" aria-hidden="true" />
        <div className="container">
          <nav className="crumbs" aria-label="Хлебные крошки">
            <ol>
              <li>
                <Link to="/">Главная</Link>
              </li>
              <li>
                <span>Специальный проект</span>
              </li>
            </ol>
          </nav>
          <div className="cats-hero__grid">
            <div className="cats-hero__copy">
              <span className="badge">{CATS_HERO.label}</span>
              <h1 className="display cats-hero__title" id="cats-title">
                {CATS_HERO.title}
              </h1>
              <p className="lead">{CATS_HERO.lead}</p>
              <div className="cats-hero__actions">
                <a href={CATS_HERO.cta.href} className="btn btn--primary btn--lg">
                  {CATS_HERO.cta.label}
                  <ArrowDown size={18} aria-hidden="true" />
                </a>
                <a href="#stories" className="btn btn--secondary btn--lg">
                  Истории кошек
                </a>
              </div>
            </div>
            <div className="cats-hero__media">
              <img src={CATS_HERO.image} alt={CATS_HERO.imageAlt} width="588" height="640" decoding="async" />
            </div>
          </div>
        </div>
      </section>

      <nav className="cats-subnav" aria-label="Разделы проекта">
        <div className="container cats-subnav__inner">
          {CATS_NAV.map((item) => (
            <a key={item.href} href={item.href} className="chip">
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <section className="section" id="stories" aria-labelledby="cats-stories-title">
        <div className="container">
          <div className="section-head">
            <div className="section-head__text">
              <span className="eyebrow">Три судьбы</span>
              <h2 className="h2" id="cats-stories-title">
                Фронтовые кошки, которые вышли на сцену
              </h2>
            </div>
          </div>
          <div className="cat-stories">
            {CAT_STORIES.map((cat) => (
              <article key={cat.name} className="cat-story card">
                <div className="cat-story__photo">
                  <img src={cat.img} alt={`Кошка ${cat.name}`} width="180" height="220" loading="lazy" decoding="async" />
                </div>
                <div className="cat-story__body">
                  <h3 className="h3">{cat.name}</h3>
                  <p className="cat-story__place">
                    <MapPin size={14} aria-hidden="true" />
                    {cat.place}
                  </p>
                  {cat.paragraphs.map((text) => (
                    <p key={text.slice(0, 24)}>{text}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--canvas section--tight" aria-labelledby="cats-team-title">
        <div className="container">
          <div className="section-head">
            <div className="section-head__text">
              <span className="eyebrow">Участники</span>
              <h2 className="h2" id="cats-team-title">
                Кто помогает проекту
              </h2>
            </div>
          </div>
          <div className="cat-people">
            {CAT_PEOPLE.map((person) => (
              <article key={person.name} className="cat-person card card--pad">
                <div className="cat-person__photo">
                  <img src={person.img} alt={person.name} width="132" height="132" loading="lazy" decoding="async" />
                </div>
                <h3 className="h4">{person.name}</h3>
                <p className="cat-person__role">{person.role}</p>
                <p>{person.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="project" aria-labelledby="cats-project-title">
        <div className="container">
          <div className="cats-split">
            <div className="cats-split__copy">
              <span className="eyebrow">{CAT_PROJECT.label}</span>
              <h2 className="h2" id="cats-project-title">
                {CAT_PROJECT.title}
              </h2>
              {CAT_PROJECT.paragraphs.map((text) => (
                <p key={text.slice(0, 24)}>{text}</p>
              ))}
              <blockquote className="cats-quote">{CAT_PROJECT.quote}</blockquote>
              <p>{CAT_PROJECT.after}</p>
            </div>
            <figure className="cats-split__media">
              <img src="/cats/assets/dmitry-kuklachev.png" alt="Дмитрий Куклачёв с кошкой" loading="lazy" decoding="async" />
            </figure>
          </div>
        </div>
      </section>

      <section className="section cats-why" aria-labelledby="cats-why-title">
        <div className="container">
          <div className="cats-why__head">
            <span className="eyebrow eyebrow--on-dark">{CAT_WHY.label}</span>
            <h2 className="h2" id="cats-why-title">
              {CAT_WHY.title}
            </h2>
          </div>
          <div className="cats-why__grid">
            <div className="cats-why__col">
              {CAT_WHY.paragraphs.map((text) => (
                <p key={text.slice(0, 24)}>{text}</p>
              ))}
            </div>
            <div className="cats-why__col">
              <blockquote className="cats-quote cats-quote--on-dark">{CAT_WHY.quote}</blockquote>
              <p>{CAT_WHY.after}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="shelter" aria-labelledby="cats-shelter-title">
        <div className="container">
          <div className="cats-split cats-split--reverse">
            <figure className="cats-split__media cats-split__media--shelter">
              <img src={CAT_SHELTER.image} alt={CAT_SHELTER.imageAlt} loading="lazy" decoding="async" />
            </figure>
            <div className="cats-split__copy">
              <span className="eyebrow">{CAT_SHELTER.label}</span>
              <h2 className="h2" id="cats-shelter-title">
                {CAT_SHELTER.title}
              </h2>
              {CAT_SHELTER.paragraphs.map((text) => (
                <p key={text.slice(0, 24)}>{text}</p>
              ))}
              <dl className="cat-stats">
                {CAT_SHELTER.stats.map((stat) => (
                  <div key={stat.label} className="cat-stats__item">
                    <dt>{stat.value}</dt>
                    <dd>{stat.label}</dd>
                  </div>
                ))}
              </dl>
              <p className="small muted">{CAT_SHELTER.note}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--canvas" id="kittens" aria-labelledby="cats-kittens-title">
        <div className="container">
          <div className="cats-split">
            <div className="cats-split__copy">
              <span className="eyebrow">{CAT_KITTENS.label}</span>
              <h2 className="h2" id="cats-kittens-title">
                {CAT_KITTENS.title}
              </h2>
              {CAT_KITTENS.paragraphs.map((text) => (
                <p key={text.slice(0, 24)}>{text}</p>
              ))}
              <div className="cats-contact">
                <span className="cats-contact__icon" aria-hidden="true">
                  <Phone size={20} />
                </span>
                <div>
                  <p className="cats-contact__label">{CAT_KITTENS.contactLabel}</p>
                  <a className="cats-contact__phone" href={CAT_KITTENS.phoneHref}>
                    {CAT_KITTENS.phone}
                  </a>
                </div>
              </div>
              <p className="small muted">{CAT_KITTENS.note}</p>
            </div>
            <figure className="cats-split__media cats-split__media--video">
              <video controls preload="metadata" playsInline aria-label="Видео о котятах из Донбасса, которые ищут дом">
                <source src={CAT_KITTENS.video} type="video/mp4" />
                Ваш браузер не поддерживает воспроизведение видео.
              </video>
              <figcaption className="small muted">
                Братья-котята из Донбасса — им 4–5 месяцев, они ищут новый дом.
              </figcaption>
            </figure>
          </div>
          <div className="cats-final">
            <p>
              Помочь проекту можно, забрав котёнка домой или рассказав о нём друзьям. А ещё — подписавшись на{' '}
              <a className="link-underline" href="https://t.me/dkuklachev" target="_blank" rel="noopener noreferrer">
                Telegram-канал театра
              </a>
              , где мы рассказываем о новых историях.
            </p>
            <a href="#stories" className="link-arrow">
              Вернуться к историям
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

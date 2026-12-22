import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Accordion } from '../components/Accordion';
import { CtaBand } from '../components/CtaBand';
import { FAQ } from '../data/faq';
import { SITE } from '../data/site';
import { usePageMeta } from '../lib/hooks';

const ITEMS = FAQ.map((item, i) => ({ id: String(i + 1), q: item.q, aHtml: item.aHtml }));

export function FaqPage() {
  usePageMeta(
    'Часто задаваемые вопросы',
    'Ответы на частые вопросы о Театре кошек Куклачёва: билеты и льготы, длительность спектаклей, экскурсии, кошки-кинозвёзды и посещение театра.',
  );

  return (
    <>
      <PageHero
        eyebrow="Помощь"
        title="Часто задаваемые вопросы"
        lead="Коротко о билетах и льготах, длительности спектаклей, экскурсиях и жизни кошек в театре."
        crumbs={[
          { label: 'Главная', to: '/' },
          { label: 'О театре', to: '/#about' },
          { label: 'Вопросы и ответы' },
        ]}
      />

      <section className="section section--flush-top" aria-label="Вопросы и ответы">
        <div className="container">
          <div className="faq-layout">
            <div className="faq-main">
              <h2 className="sr-only">Вопросы и ответы</h2>
              <Accordion items={ITEMS} defaultOpen="1" />
            </div>
            <aside className="faq-aside card card--pad" aria-labelledby="faq-help-title">
              <span className="eyebrow">Остались вопросы?</span>
              <h2 className="h3" id="faq-help-title">
                Мы на связи каждый день
              </h2>
              <p className="muted">
                Касса и отдел бронирования работают ежедневно. Напишите нам — ответим на указанный e-mail.
              </p>
              <div className="faq-aside__actions">
                <Link to="/feedback" className="btn btn--primary">
                  <MessageCircle size={17} aria-hidden="true" />
                  Написать нам
                </Link>
                <a href={SITE.phoneHref} className="btn btn--secondary">
                  <Phone size={17} aria-hidden="true" />
                  {SITE.phone}
                </a>
                <Link to="/contacts" className="link-arrow">
                  Все контакты
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

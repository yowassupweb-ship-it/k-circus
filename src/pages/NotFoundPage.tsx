import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePageMeta } from '../lib/hooks';

export function NotFoundPage() {
  usePageMeta('Страница не найдена');

  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <div className="container container--narrow not-found__inner">
        <span className="eyebrow">Ошибка 404</span>
        <p className="not-found__code display" aria-hidden="true">
          404
        </p>
        <h1 className="h1" id="not-found-title">
          Страница не найдена
        </h1>
        <p className="lead">
          Возможно, спектакль уже отыграли или ссылка устарела. Загляните в афишу — там всегда есть что посмотреть.
        </p>
        <div className="not-found__actions">
          <Link to="/afisha" className="btn btn--primary btn--lg">
            Открыть афишу
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link to="/" className="btn btn--secondary btn--lg">
            На главную
          </Link>
        </div>
        <div className="chip-row not-found__links">
          <Link to="/shows" className="chip">
            Спектакли
          </Link>
          <Link to="/events" className="chip">
            События
          </Link>
          <Link to="/contacts" className="chip">
            Контакты
          </Link>
          <Link to="/faq" className="chip">
            Вопросы и ответы
          </Link>
        </div>
      </div>
    </section>
  );
}

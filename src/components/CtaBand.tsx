import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { SITE } from '../data/site';

interface CtaBandProps {
  title?: string;
  text?: string;
}

export function CtaBand({
  title = 'Пора в театр',
  text = 'Ближайшие спектакли уже в афише. Выберите удобную дату и приходите за праздником — он начинается с первого ряда.',
}: CtaBandProps) {
  return (
    <section className="section section--tight">
      <div className="container">
        <div className="cta-band">
          <div className="cta-band__glow" aria-hidden="true" />
          <div className="cta-band__text">
            <span className="eyebrow eyebrow--on-dark">Билеты</span>
            <h2 className="h2">{title}</h2>
            <p>{text}</p>
          </div>
          <div className="cta-band__actions">
            <Link to="/afisha" className="btn btn--light btn--lg">
              Выбрать спектакль
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href={SITE.phoneHref} className="btn btn--on-dark btn--lg">
              <Phone size={17} aria-hidden="true" />
              {SITE.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

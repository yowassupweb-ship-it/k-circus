import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Eye, Mail, MapPin, QrCode, Send } from 'lucide-react';
import { Logo } from './Logo';
import { SITE } from '../data/site';
import { useAccessibility } from '../context/AccessibilityContext';

const COLUMNS: { title: string; links: { to: string; label: string }[] }[] = [
  {
    title: 'Афиша',
    links: [
      { to: '/afisha', label: 'Афиша' },
      { to: '/shows', label: 'Спектакли' },
      { to: '/gastroli', label: 'Гастроли' },
      { to: '/shop', label: 'Магазин книг' },
    ],
  },
  {
    title: 'О театре',
    links: [
      { to: '/history', label: 'История' },
      { to: '/troupe', label: 'Труппа' },
      { to: '/hall', label: 'Схема зала' },
      { to: '/documents', label: 'Документация' },
      { to: '/faq', label: 'Вопросы и ответы' },
    ],
  },
  {
    title: 'Ещё',
    links: [
      { to: '/events', label: 'События' },
      { to: '/press', label: 'Пресса' },
      { to: '/cats', label: 'Кошки Донбасса' },
      { to: '/feedback', label: 'Обратная связь' },
      { to: '/contacts', label: 'Контакты' },
    ],
  },
];

export function Footer() {
  const { settings, panelOpen, enable, openPanel, closePanel } = useAccessibility();

  const handleOvz = () => {
    if (settings.enabled) {
      if (panelOpen) closePanel();
      else openPanel();
    } else {
      enable();
    }
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Logo onDark />
            <p className="site-footer__tagline">
              Единственный в мире театр кошек. На сцене — сказки, трюки и пушистые артисты, а в зале — энергия
              добра и любви.
            </p>
            <div className="site-footer__socials">
              <a
                href={SITE.telegram}
                className="footer-social"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram-канал театра"
              >
                <Send size={18} aria-hidden="true" />
              </a>
              <a
                href={SITE.vk}
                className="footer-social footer-social--text"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VK — группа театра ВКонтакте"
              >
                VK
              </a>
            </div>
          </div>

          <nav className="site-footer__cols" aria-label="Навигация в подвале">
            {COLUMNS.map((col) => (
              <div key={col.title} className="site-footer__col">
                <h2 className="site-footer__heading">{col.title}</h2>
                <ul>
                  {col.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className="site-footer__link">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="site-footer__contacts">
            <h2 className="site-footer__heading">Контакты</h2>
            <a href={SITE.phoneHref} className="site-footer__phone">
              {SITE.phone}
            </a>
            <p className="site-footer__note">Справки и заказ билетов</p>
            <ul className="site-footer__contact-list">
              <li>
                <Mail size={16} aria-hidden="true" />
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              <li>
                <MapPin size={16} aria-hidden="true" />
                <span>{SITE.addressShort}</span>
              </li>
              <li>
                <Clock size={16} aria-hidden="true" />
                <span>Касса ежедневно, 11:00–19:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__refund">
          <div className="site-footer__refund-qr">
            <img src={SITE.refundQr} width="88" height="88" alt="QR-код для возврата билета Мосбилета" loading="lazy" />
          </div>
          <div className="site-footer__refund-text">
            <p className="site-footer__refund-title">
              <QrCode size={18} aria-hidden="true" />
              Возврат билетов Мосбилета
            </p>
            <p>Для возврата билета перейдите по QR-коду или откройте форму возврата.</p>
          </div>
          <a
            href={SITE.refundUrl}
            className="btn btn--on-dark btn--sm"
            target="_blank"
            rel="noopener noreferrer"
          >
            Форма возврата
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="site-footer__bottom">
          <p>
            © 2026 {SITE.legalName}. {SITE.addressFull}.
          </p>
          <div className="site-footer__legal">
            <a href={SITE.culture} target="_blank" rel="noopener noreferrer">
              Департамент культуры города Москвы
            </a>
            <button type="button" className="site-footer__linkbtn" onClick={handleOvz}>
              <Eye size={15} aria-hidden="true" />
              Версия для слабовидящих
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Phone } from 'lucide-react';
import { HeaderSymbol } from './HeaderSymbol';
import { BuyTicketLink } from './TheatreLinks';
import { TelegramMark } from './SocialMarks';
import { Logo } from './Logo';
import { SITE } from '../data/site';
import { useAccessibility } from '../context/AccessibilityContext';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { PLURAL_ITEMS, plural } from '../lib/format';

const ABOUT_PATHS = ['/history', '/troupe', '/hall', '/documents', '/faq', '/events', '/press', '/shop', '/feedback', '/cart'];

const ABOUT_COLUMNS: {
  title: string;
  links: { to?: string; href?: string; label: string }[];
}[] = [
  {
    title: 'Театр',
    links: [
      { to: '/history', label: 'История' },
      { to: '/troupe', label: 'Труппа' },
      { to: '/hall', label: 'Схема зала' },
      { to: '/documents', label: 'Официальная документация' },
      { to: '/faq', label: 'Часто задаваемые вопросы' },
    ],
  },
  {
    title: 'Ещё',
    links: [
      { to: '/events', label: 'События' },
      { to: '/press', label: 'Пресса' },
      { to: '/shop', label: 'Магазин книг' },
      { to: '/feedback', label: 'Обратная связь' },
      { href: SITE.busGov, label: 'Оценить театр' },
      { href: SITE.cultureContacts, label: 'Учредители' },
    ],
  },
];

const MOBILE_GROUPS: { title: string; links: { to: string; label: string }[] }[] = [
  {
    title: 'Театр',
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
      { to: '/shop', label: 'Магазин книг' },
      { to: '/feedback', label: 'Обратная связь' },
    ],
  },
];

export function Header() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const aboutButtonRef = useRef<HTMLButtonElement>(null);
  const { count } = useCart();
  const { settings, panelOpen, enable, openPanel, closePanel } = useAccessibility();
  const { theme, toggleTheme } = useTheme();

  const closeAll = useCallback(() => {
    setMobileOpen(false);
    setAboutOpen(false);
  }, []);

  // Close menus on navigation
  useEffect(() => {
    setMobileOpen(false);
    setAboutOpen(false);
  }, [location.pathname, location.hash]);

  // Close dropdown on outside click / Escape
  useEffect(() => {
    if (!aboutOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setAboutOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setAboutOpen(false);
        aboutButtonRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [aboutOpen]);

  useEffect(() => {
    if (!mobileOpen || settings.enabled) return;
    const wide = window.matchMedia('(min-width: 1151px)');
    const onResize = () => { if (wide.matches) setMobileOpen(false); };
    wide.addEventListener('change', onResize);
    return () => wide.removeEventListener('change', onResize);
  }, [mobileOpen, settings.enabled]);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleOvz = () => {
    setMobileOpen(false);
    if (settings.enabled) {
      if (panelOpen) closePanel();
      else openPanel();
    } else {
      enable();
    }
  };

  const tools = (
    <div className="header-tools">
      <button type="button" className="site-header__theme" onClick={toggleTheme}>
        <HeaderSymbol name={theme === 'dark' ? 'sun' : 'moon'} />
        {theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
      </button>
      <button type="button" className="site-header__eye" onClick={handleOvz}
        aria-label="Версия для слабовидящих" aria-pressed={settings.enabled}>
        <HeaderSymbol name="glasses" />
        Для слабовидящих
      </button>
      <Link to="/cart" className="site-header__cart" onClick={closeAll}
        aria-label={`Корзина: ${count} ${plural(count, PLURAL_ITEMS)}`}>
        <HeaderSymbol name="basket" />
        Корзина
        {count > 0 && <span className="cart-badge" aria-hidden="true">{count > 99 ? '99+' : count}</span>}
      </Link>
    </div>
  );

  const aboutActive = ABOUT_PATHS.some((p) => location.pathname === p || location.pathname.startsWith(`${p}/`));

  const navClass = ({ isActive }: { isActive: boolean }) => `main-nav__link${isActive ? ' is-active' : ''}`;

  return (
    <>
      <nav className="service-bar" aria-label="Касса и настройки сайта">
        <div className="container service-bar__inner">
          <a className="service-bar__phone" href={SITE.phoneCashierHref}>Касса театра <b>{SITE.phoneCashier}</b></a>
          {tools}
        </div>
      </nav>
      <header className="site-header">
        <div className="container site-header__inner">
          <Logo onClick={closeAll} />

          <nav className="main-nav" aria-label="Основная навигация">
            <NavLink to="/afisha" className={navClass}>
              Афиша
            </NavLink>
            <NavLink to="/shows" className={navClass}>
              Спектакли
            </NavLink>
            <NavLink to="/gastroli" className={navClass}>
              Гастроли
            </NavLink>
            <div
              className="nav-dropdown"
              ref={dropdownRef}
              onBlur={(event) => {
                if (!dropdownRef.current?.contains(event.relatedTarget as Node | null)) setAboutOpen(false);
              }}
            >
              <button
                type="button"
                ref={aboutButtonRef}
                className={`main-nav__link nav-dropdown__toggle${aboutActive ? ' is-active' : ''}`}
                aria-expanded={aboutOpen}
                aria-controls="about-menu"
                onClick={() => setAboutOpen((v) => !v)}
              >
                О театре
                <ChevronDown size={15} aria-hidden="true" className={aboutOpen ? 'is-rotated' : undefined} />
              </button>
              {aboutOpen && (
                <div id="about-menu" className="nav-dropdown__panel">
                  <div className="nav-dropdown__grid">
                    {ABOUT_COLUMNS.map((col) => (
                      <div key={col.title} className="nav-dropdown__col">
                        <p className="nav-dropdown__label">{col.title}</p>
                        <ul>
                          {col.links.map((link) =>
                            link.to ? (
                              <li key={link.label}>
                                <Link to={link.to} className="nav-dropdown__link">
                                  {link.label}
                                </Link>
                              </li>
                            ) : (
                              <li key={link.label}>
                                <a
                                  href={link.href}
                                  className="nav-dropdown__link"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  {link.label}
                                  <ArrowUpRight size={14} aria-hidden="true" />
                                </a>
                              </li>
                            ),
                          )}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="nav-dropdown__foot">
                    <span>Справки и заказ билетов</span>
                    <a href={SITE.phoneHref} className="nav-dropdown__phone">
                      {SITE.phone}
                    </a>
                  </div>
                </div>
              )}
            </div>
            <NavLink to="/cats" className={navClass}>
              Кошки Донбасса
            </NavLink>
            <NavLink to="/contacts" className={navClass}>
              Контакты
            </NavLink>
          </nav>

          <div className="site-header__actions">
            <BuyTicketLink />
            <button
              type="button"
              className="site-header__burger"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Закрыть меню' : 'Меню'}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <HeaderSymbol name={mobileOpen ? 'close' : 'menu'} />
              {mobileOpen ? 'Закрыть' : 'Меню'}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div id="mobile-menu" className="mobile-menu">
            <div className="container mobile-menu__inner">
              {tools}
              <nav className="mobile-menu__nav" aria-label="Мобильная навигация">
                <NavLink to="/afisha" className="mobile-menu__primary" onClick={closeAll}>
                  Афиша
                </NavLink>
                <NavLink to="/shows" className="mobile-menu__primary" onClick={closeAll}>
                  Спектакли
                </NavLink>
                <NavLink to="/gastroli" className="mobile-menu__primary" onClick={closeAll}>
                  Гастроли
                </NavLink>
                <NavLink to="/cats" className="mobile-menu__primary" onClick={closeAll}>
                  Кошки Донбасса
                </NavLink>
                <NavLink to="/contacts" className="mobile-menu__primary" onClick={closeAll}>
                  Контакты
                </NavLink>
                <div className="mobile-menu__groups">
                  {MOBILE_GROUPS.map((group) => (
                    <div key={group.title}>
                      <p className="mobile-menu__label">{group.title}</p>
                      <ul className="mobile-menu__list">
                        {group.links.map((link) => (
                          <li key={link.to}>
                            <Link to={link.to} onClick={closeAll}>
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </nav>
              <div className="mobile-menu__actions">
                <Link to="/afisha" className="btn btn--primary btn--lg btn--block" onClick={closeAll}>
                  Купить билет
                </Link>
                <div className="mobile-menu__row">
                  <a href={SITE.phoneHref} className="btn btn--secondary">
                    <Phone size={17} aria-hidden="true" />
                    {SITE.phone}
                  </a>
                  <a
                    href={SITE.telegram}
                    className="btn btn--secondary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <TelegramMark />
                    Telegram
                  </a>
                </div>
              </div>
            </div>
        </div>
      )}
    </>
  );
}

import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Eye,
  Menu,
  Moon,
  Phone,
  Send,
  ShoppingBag,
  Sun,
  X,
} from 'lucide-react';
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

  const aboutActive = ABOUT_PATHS.some((p) => location.pathname === p || location.pathname.startsWith(`${p}/`));

  const navClass = ({ isActive }: { isActive: boolean }) => `main-nav__link${isActive ? ' is-active' : ''}`;

  return (
    <>
      <aside className="topbar" aria-label="Анонс спектакля">
        <div className="container topbar__inner">
          <p className="topbar__text">
            <span className="topbar__dot" aria-hidden="true" />
            <span className="topbar__long">Бенефис «Самый добрый клоун» — 27 и 28 февраля в Театре Эстрады</span>
            <span className="topbar__short">Бенефис «Самый добрый клоун» · 27–28 февраля</span>
          </p>
          <Link to="/shows/benefis-moskva" className="topbar__link">
            Билеты
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </aside>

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
            <button
              type="button"
              className="icon-btn site-header__theme"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
              title={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
            >
              {theme === 'dark' ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
            </button>
            <button
              type="button"
              className="icon-btn site-header__eye"
              onClick={handleOvz}
              aria-label="Версия для слабовидящих"
              aria-pressed={settings.enabled}
              title="Версия для слабовидящих"
            >
              <Eye size={20} aria-hidden="true" />
            </button>
            <Link
              to="/cart"
              className="icon-btn site-header__cart"
              aria-label={`Корзина: ${count} ${plural(count, PLURAL_ITEMS)}`}
              title="Корзина"
            >
              <ShoppingBag size={20} aria-hidden="true" />
              {count > 0 && (
                <span className="cart-badge" aria-hidden="true">
                  {count > 99 ? '99+' : count}
                </span>
              )}
            </Link>
            <Link to="/afisha" className="btn btn--primary btn--sm site-header__cta">
              Купить билет
            </Link>
            <button
              type="button"
              className="icon-btn site-header__burger"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div id="mobile-menu" className="mobile-menu">
            <div className="container mobile-menu__inner">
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
                    <Send size={17} aria-hidden="true" />
                    Telegram
                  </a>
                </div>
                <button type="button" className="btn btn--ghost btn--block" onClick={handleOvz}>
                  <Eye size={18} aria-hidden="true" />
                  Версия для слабовидящих
                </button>
                <button type="button" className="btn btn--ghost btn--block" onClick={toggleTheme}>
                  {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
                  {theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
                </button>
              </div>
            </div>
        </div>
      )}
    </>
  );
}

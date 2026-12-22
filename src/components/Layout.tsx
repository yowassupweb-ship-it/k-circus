import { ViewTransition } from 'react';
import type { MouseEvent } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Eye } from 'lucide-react';
import { Header } from './Header';
import { Footer } from './Footer';
import { AccessibilityPanel } from './AccessibilityPanel';
import { Toast } from './Toast';
import { useMediaQuery, useScrollRestoration } from '../lib/hooks';
import { useAccessibility } from '../context/AccessibilityContext';

// A show may have several sessions on one page. Only the chosen poster should travel.
function selectCover(event: MouseEvent<HTMLElement>) {
  if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = (event.target as Element).closest('a');
  if (!link || link.target || link.origin !== location.origin) return;
  event.currentTarget.querySelector('[data-opening]')?.removeAttribute('data-opening');
  const card = link.closest('.play, .event-row, .show-card, .news-card, .archive-item, .product-card');
  card?.querySelector('img')?.setAttribute('data-opening', '');
}

export function Layout() {
  useScrollRestoration();
  const { settings, openPanel, disable } = useAccessibility();
  const { pathname } = useLocation();
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const motion = !reduced && !settings.enabled;
  const content = (
    <main id="main" tabIndex={-1} onClickCapture={motion ? selectCover : undefined}>
      <Outlet />
    </main>
  );

  return (
    <>
      <a className="skip-link" href="#main">
        Перейти к содержимому
      </a>
      <Header />
      {settings.enabled && (
        <div className="ovz-ribbon">
          <div className="container ovz-ribbon__inner">
            <span className="ovz-ribbon__label">
              <Eye size={16} aria-hidden="true" />
              Версия для слабовидящих включена
            </span>
            <div className="ovz-ribbon__actions">
              <button type="button" className="ovz-ribbon__btn" onClick={openPanel}>
                Настройки отображения
              </button>
              <button type="button" className="ovz-ribbon__btn" onClick={disable}>
                Выключить
              </button>
            </div>
          </div>
        </div>
      )}
      <ViewTransition key={pathname} enter={motion ? 'incoming' : 'none'} exit={motion ? 'outgoing' : 'none'} update="none">
        {content}
      </ViewTransition>
      <Footer />
      <AccessibilityPanel />
      <Toast />
    </>
  );
}

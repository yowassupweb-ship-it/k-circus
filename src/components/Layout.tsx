import { Outlet } from 'react-router-dom';
import { Eye } from 'lucide-react';
import { Header } from './Header';
import { Footer } from './Footer';
import { AccessibilityPanel } from './AccessibilityPanel';
import { Toast } from './Toast';
import { useScrollRestoration } from '../lib/hooks';
import { useAccessibility } from '../context/AccessibilityContext';

export function Layout() {
  useScrollRestoration();
  const { settings, openPanel } = useAccessibility();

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
            <button type="button" className="ovz-ribbon__btn" onClick={openPanel}>
              Настройки отображения
            </button>
          </div>
        </div>
      )}
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <AccessibilityPanel />
      <Toast />
    </>
  );
}

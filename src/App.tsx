import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AfishaPage } from './pages/AfishaPage';
import { ShowsPage } from './pages/ShowsPage';
import { ShowPage } from './pages/ShowPage';
import { GastroliPage } from './pages/GastroliPage';
import { HistoryPage } from './pages/HistoryPage';
import { TroupePage } from './pages/TroupePage';
import { HallPage } from './pages/HallPage';
import { DocumentsPage } from './pages/DocumentsPage';
import { FaqPage } from './pages/FaqPage';
import { ContactsPage } from './pages/ContactsPage';
import { FeedbackPage } from './pages/FeedbackPage';
import { CatsPage } from './pages/CatsPage';
import { ShopPage } from './pages/ShopPage';
import { ProductPage } from './pages/ProductPage';
import { CartPage } from './pages/CartPage';
import { EventsPage } from './pages/EventsPage';
import { PressPage } from './pages/PressPage';
import { ArticlePage } from './pages/ArticlePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { EVENTS, PRESS } from './data/news';
import { PRODUCTIONS } from './data/productions';

function ShowLegacyRedirect() {
  const { id } = useParams();
  const production = PRODUCTIONS.find((p) => p.sourceIds.includes(id ?? ''));
  return <Navigate to={production ? `/shows/${production.slug}` : '/shows'} replace />;
}

function ArticleLegacyRedirect() {
  const { id } = useParams();
  if (PRESS.some((p) => p.id === id)) return <Navigate to={`/press/${id}`} replace />;
  if (EVENTS.some((p) => p.id === id)) return <Navigate to={`/events/${id}`} replace />;
  return <Navigate to="/events" replace />;
}

function EventsPageRedirect() {
  const { page } = useParams();
  const n = Math.max(1, Number(page) || 1);
  return <Navigate to={n === 1 ? '/events' : `/events?page=${n}`} replace />;
}

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="afisha" element={<AfishaPage />} />
        <Route path="shows" element={<ShowsPage />} />
        <Route path="shows/:slug" element={<ShowPage />} />
        <Route path="gastroli" element={<GastroliPage />} />
        <Route path="history" element={<HistoryPage />} />
        <Route path="troupe" element={<TroupePage />} />
        <Route path="hall" element={<HallPage />} />
        <Route path="documents" element={<DocumentsPage />} />
        <Route path="faq" element={<FaqPage />} />
        <Route path="contacts" element={<ContactsPage />} />
        <Route path="feedback" element={<FeedbackPage />} />
        <Route path="cats" element={<CatsPage />} />
        <Route path="shop" element={<ShopPage />} />
        <Route path="shop/:id" element={<ProductPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="events" element={<EventsPage />} />
        <Route path="events/:id" element={<ArticlePage kind="events" />} />
        <Route path="press" element={<PressPage />} />
        <Route path="press/:id" element={<ArticlePage kind="press" />} />

        {/* Redirects from the original site's URLs */}
        <Route path="shows/view/:id" element={<ShowLegacyRedirect />} />
        <Route path="content/articles_view/:id" element={<ArticleLegacyRedirect />} />
        <Route path="content/article/7-sobytiya" element={<Navigate to="/events" replace />} />
        <Route path="content/article/7-sobytiya/:page" element={<EventsPageRedirect />} />
        <Route path="content/article/8-pressa" element={<Navigate to="/press" replace />} />
        <Route path="content/page/6-istoriya" element={<Navigate to="/history" replace />} />
        <Route path="content/page/17-truppa" element={<Navigate to="/troupe" replace />} />
        <Route path="content/page/13-shema-zala" element={<Navigate to="/hall" replace />} />
        <Route path="content/page/18-oficialnaya-dokumentaciya" element={<Navigate to="/documents" replace />} />
        <Route path="content/module/25-chasto-zadavaemye-voprosy" element={<Navigate to="/faq" replace />} />
        <Route path="content/page/14-kontakty" element={<Navigate to="/contacts" replace />} />
        <Route path="content/page/3-gastroli" element={<Navigate to="/gastroli" replace />} />
        <Route path="content/module/4-spektakli" element={<Navigate to="/shows" replace />} />
        <Route path="contacts" element={<Navigate to="/contacts" replace />} />
        <Route path="shop/cart" element={<Navigate to="/cart" replace />} />
        <Route path="welcome/index/:n" element={<Navigate to="/" replace />} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

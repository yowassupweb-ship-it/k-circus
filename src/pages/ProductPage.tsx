import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ShoppingBag } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { NotFoundPage } from './NotFoundPage';
import { PRODUCTS, SHOP_REQUISITES } from '../data/shop';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../lib/format';
import { usePageMeta } from '../lib/hooks';

export function ProductPage() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id);
  const { add, items, count } = useCart();

  usePageMeta(
    product ? product.title : 'Товар не найден',
    product ? `${product.title} — купить в книжном магазине Театра кошек Куклачёва за ${formatPrice(product.price)}.` : undefined,
  );

  if (!product) return <NotFoundPage />;

  const inCart = items.find((item) => item.id === product.id)?.qty ?? 0;
  const others = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <>
      <section className="section section--tight product-page">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Главная', to: '/' },
              { label: 'Магазин', to: '/shop' },
              { label: product.title },
            ]}
          />

          <div className="product-detail">
            <div className="product-detail__media card">
              <img src={product.imageFull} alt={`Обложка книги «${product.title}»`} decoding="async" />
            </div>

            <div className="product-detail__info">
              <span className="eyebrow">Книга с автографом</span>
              <h1 className="h1 product-detail__title">{product.title}</h1>
              <p className="lead">{product.short}</p>
              <p className="product-detail__price">{formatPrice(product.price)}</p>

              <div className="product-detail__actions">
                <button type="button" className="btn btn--primary btn--lg" onClick={() => add(product.id)}>
                  <ShoppingBag size={18} aria-hidden="true" />
                  {inCart > 0 ? `Добавить ещё (в корзине: ${inCart})` : 'Добавить в корзину'}
                </button>
                {count > 0 && (
                  <Link to="/cart" className="btn btn--secondary btn--lg">
                    Перейти в корзину ({count})
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                )}
              </div>

              <ul className="product-detail__perks">
                <li>
                  <Check size={16} aria-hidden="true" />
                  После оформления заказа с вами свяжется менеджер театра
                </li>
                <li>
                  <Check size={16} aria-hidden="true" />
                  Вопросы по заказу — +7 (499) 243-40-05
                </li>
              </ul>

              {product.descriptionHtml && (
                <div className="prose product-detail__desc" dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} />
              )}
            </div>
          </div>

          <p className="small muted shop-requisites">
            <strong>Реализация интернет-магазина:</strong> {SHOP_REQUISITES}
          </p>
        </div>
      </section>

      <section className="section section--canvas section--tight" aria-labelledby="product-others-title">
        <div className="container">
          <div className="section-head">
            <div className="section-head__text">
              <span className="eyebrow">Ещё в магазине</span>
              <h2 className="h2" id="product-others-title">
                Другие книги
              </h2>
            </div>
            <div className="section-head__link">
              <Link to="/shop" className="link-arrow">
                <ArrowLeft size={16} aria-hidden="true" />
                Весь магазин
              </Link>
            </div>
          </div>
          <div className="products-grid products-grid--four">
            {others.map((p) => (
              <article key={p.id} className="product-card card product-card--small">
                <Link to={`/shop/${p.id}`} className="product-card__media" tabIndex={-1} aria-hidden="true">
                  <img src={p.image} alt="" loading="lazy" decoding="async" />
                </Link>
                <div className="product-card__body">
                  <h3 className="product-card__title">
                    <Link to={`/shop/${p.id}`}>{p.title}</Link>
                  </h3>
                  <div className="product-card__foot">
                    <span className="product-card__price">{formatPrice(p.price)}</span>
                    <button
                      type="button"
                      className="btn btn--secondary btn--sm"
                      onClick={() => add(p.id)}
                      aria-label={`Добавить «${p.title}» в корзину`}
                    >
                      <ShoppingBag size={15} aria-hidden="true" />
                      В корзину
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

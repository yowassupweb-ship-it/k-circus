import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PRODUCTS, SHOP_BANNER, SHOP_REQUISITES } from '../data/shop';
import { useCart } from '../context/CartContext';
import { formatPrice, PLURAL_ITEMS, pluralize } from '../lib/format';
import { usePageMeta } from '../lib/hooks';

export function ShopPage() {
  usePageMeta(
    'Книжный магазин',
    'Книжный магазин Театра кошек Куклачёва: книги Юрия и Дмитрия Куклачёвых «Уроки доброты» с автографом, «Азбука», «Пушистый буклет» и другие издания.',
  );

  const { add, items } = useCart();
  const inCart = (id: string) => items.find((item) => item.id === id)?.qty ?? 0;

  return (
    <>
      <PageHero
        eyebrow="Магазин"
        title="Книжный магазин театра"
        lead="Книги Юрия и Дмитрия Куклачёвых с автографом — про доброту, кошек и внимание к жизни. Выберите издание и оформите заказ прямо на сайте."
        crumbs={[
          { label: 'Главная', to: '/' },
          { label: 'Магазин' },
        ]}
      >
        <p className="page-hero__note">
          {pluralize(PRODUCTS.length, PLURAL_ITEMS)} · доставка по согласованию с менеджером
        </p>
      </PageHero>

      <section className="section section--flush-top" aria-labelledby="shop-list-title">
        <div className="container">
          <h2 id="shop-list-title" className="sr-only">
            Книги в продаже
          </h2>
          <Link to="/shop/22" className="shop-banner" aria-label="Открыть книгу «Уроки доброты. Чистота — залог здоровья»">
            <img src={SHOP_BANNER} alt="Уроки доброты — книги Юрия Куклачёва" decoding="async" />
          </Link>

          <div className="products-grid">
            {PRODUCTS.map((product) => {
              const qty = inCart(product.id);
              return (
                <article key={product.id} className="product-card card">
                  <Link to={`/shop/${product.id}`} className="product-card__media" tabIndex={-1} aria-hidden="true">
                    <img src={product.image} alt="" loading="lazy" decoding="async" />
                  </Link>
                  <div className="product-card__body">
                    <h3 className="product-card__title">
                      <Link to={`/shop/${product.id}`}>{product.title}</Link>
                    </h3>
                    <p className="product-card__short">{product.short}</p>
                    <div className="product-card__foot">
                      <span className="product-card__price">{formatPrice(product.price)}</span>
                      <button
                        type="button"
                        className="btn btn--primary btn--sm"
                        onClick={() => add(product.id)}
                      >
                        <ShoppingBag size={16} aria-hidden="true" />
                        {qty > 0 ? `В корзине: ${qty}` : 'В корзину'}
                        <span className="sr-only">: «{product.title}»</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="shop-requisites">
            <p className="small muted">
              <strong>Реализация интернет-магазина:</strong> {SHOP_REQUISITES}
            </p>
            <p className="small muted">
              Вопросы по заказу — по телефону{' '}
              <a className="link-underline" href="tel:+74992434005">
                +7 (499) 243-40-05
              </a>{' '}
              или на{' '}
              <a className="link-underline" href="mailto:teatrkuklacheva@mail.ru">
                teatrkuklacheva@mail.ru
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { EmptyState } from '../components/States';
import { SHOP_REQUISITES } from '../data/shop';
import { useCart, type CartItem } from '../context/CartContext';
import { formatPrice, pluralize, PLURAL_ITEMS } from '../lib/format';
import { usePageMeta } from '../lib/hooks';

interface OrderSnapshot {
  fio: string;
  phone: string;
  items: CartItem[];
  total: number;
}

type Errors = Partial<Record<'fio' | 'phone', string>>;
type Status = 'idle' | 'sending' | 'done';

export function CartPage() {
  usePageMeta('Корзина', 'Корзина книжного магазина Театра кошек Куклачёва: проверьте заказ и оформите покупку.');
  const { items, count, total, setQty, remove, clear } = useCart();
  const [fio, setFio] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [order, setOrder] = useState<OrderSnapshot | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Errors = {};
    if (fio.trim().length < 2) next.fio = 'Укажите имя и фамилию — так менеджеру будет проще с вами связаться.';
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) next.phone = 'Укажите телефон в формате +7 (999) 123-45-67.';
    setErrors(next);
    if (next.fio) {
      document.getElementById('cart-fio')?.focus();
      return;
    }
    if (next.phone) {
      document.getElementById('cart-phone')?.focus();
      return;
    }
    setStatus('sending');
    timerRef.current = window.setTimeout(() => {
      setOrder({ fio: fio.trim(), phone: phone.trim(), items, total });
      clear();
      setStatus('done');
    }, 750);
  };

  if (status === 'done' && order) {
    return (
      <>
        <PageHero
          eyebrow="Магазин"
          title="Корзина"
          crumbs={[
            { label: 'Главная', to: '/' },
            { label: 'Магазин', to: '/shop' },
            { label: 'Корзина' },
          ]}
        />
        <section className="section section--flush-top" aria-label="Заказ оформлен">
          <div className="container container--narrow">
            <div className="card card--pad cart-success" role="status">
              <span className="cart-success__icon" aria-hidden="true">
                <CheckCircle2 size={32} />
              </span>
              <h2 className="h2">Заказ оформлен</h2>
              <p className="lead">
                {order.fio}, спасибо! В ближайшее время с вами свяжется наш менеджер для уточнения деталей заказа.
              </p>
              <ul className="cart-success__list">
                {order.items.map((item) => (
                  <li key={item.id}>
                    <span>
                      {item.title} <span className="muted">× {item.qty}</span>
                    </span>
                    <span className="tabular">{formatPrice(item.lineTotal)}</span>
                  </li>
                ))}
              </ul>
              <div className="cart-success__total">
                <span>Итого</span>
                <strong className="tabular">{formatPrice(order.total)}</strong>
              </div>
              <div className="row row-wrap">
                <Link to="/shop" className="btn btn--primary">
                  Вернуться в магазин
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link to="/" className="btn btn--secondary">
                  На главную
                </Link>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Магазин"
        title="Корзина"
        lead={
          count > 0
            ? 'Проверьте состав заказа и оставьте контакты — менеджер театра свяжется с вами для уточнения деталей.'
            : undefined
        }
        crumbs={[
          { label: 'Главная', to: '/' },
          { label: 'Магазин', to: '/shop' },
          { label: 'Корзина' },
        ]}
      />

      <section className="section section--flush-top" aria-label="Содержимое корзины">
        <div className="container">
          {items.length === 0 ? (
            <div className="card card--flat">
              <EmptyState
                icon={<ShoppingBag size={28} />}
                title="Корзина пустая"
                text="Загляните в книжный магазин театра — там книги Юрия и Дмитрия Куклачёвых с автографом."
                action={
                  <Link to="/shop" className="btn btn--primary">
                    Перейти в магазин
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                }
              />
            </div>
          ) : (
            <div className="cart-layout">
              <div className="cart-main">
                <div className="cart-head">
                  <p className="muted">
                    {pluralize(count, PLURAL_ITEMS)} в корзине
                  </p>
                  <button type="button" className="btn btn--ghost btn--sm" onClick={clear}>
                    <Trash2 size={15} aria-hidden="true" />
                    Очистить корзину
                  </button>
                </div>
                <ul className="cart-list card">
                  {items.map((item) => (
                    <li key={item.id} className="cart-item">
                      <Link to={`/shop/${item.id}`} className="cart-item__media" tabIndex={-1} aria-hidden="true">
                        <img src={item.image} alt="" loading="lazy" decoding="async" />
                      </Link>
                      <div className="cart-item__info">
                        <h2 className="cart-item__title">
                          <Link to={`/shop/${item.id}`}>{item.title}</Link>
                        </h2>
                        <p className="cart-item__price small muted">{formatPrice(item.price)} за шт.</p>
                        <div className="cart-item__controls">
                          <div className="qty" role="group" aria-label={`Количество: ${item.title}`}>
                            <button
                              type="button"
                              className="qty__btn"
                              onClick={() => setQty(item.id, item.qty - 1)}
                              disabled={item.qty <= 1}
                              aria-label={`Уменьшить количество: ${item.title}`}
                            >
                              <Minus size={15} aria-hidden="true" />
                            </button>
                            <output className="qty__value tabular" aria-label="Количество">
                              {item.qty}
                            </output>
                            <button
                              type="button"
                              className="qty__btn"
                              onClick={() => setQty(item.id, item.qty + 1)}
                              disabled={item.qty >= 99}
                              aria-label={`Увеличить количество: ${item.title}`}
                            >
                              <Plus size={15} aria-hidden="true" />
                            </button>
                          </div>
                          <button
                            type="button"
                            className="btn btn--ghost btn--sm cart-item__remove"
                            onClick={() => remove(item.id)}
                            aria-label={`Удалить «${item.title}» из корзины`}
                          >
                            <Trash2 size={15} aria-hidden="true" />
                            Удалить
                          </button>
                        </div>
                      </div>
                      <div className="cart-item__total tabular">{formatPrice(item.lineTotal)}</div>
                    </li>
                  ))}
                </ul>
                <Link to="/shop" className="link-arrow cart-back">
                  <ArrowLeft size={16} aria-hidden="true" />
                  Продолжить покупки
                </Link>
              </div>

              <aside className="cart-summary card card--pad" aria-labelledby="cart-summary-title">
                <h2 className="h3" id="cart-summary-title">
                  Оформление заказа
                </h2>
                <dl className="cart-summary__totals">
                  <div>
                    <dt>
                      {pluralize(count, PLURAL_ITEMS)}
                    </dt>
                    <dd className="tabular">{formatPrice(total)}</dd>
                  </div>
                  <div className="cart-summary__grand">
                    <dt>Итого</dt>
                    <dd className="tabular">{formatPrice(total)}</dd>
                  </div>
                </dl>

                <form className="form-stack" onSubmit={handleSubmit} noValidate>
                  <div className="field">
                    <label htmlFor="cart-fio" className="field__label">
                      Имя и фамилия
                      <span className="field__req" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id="cart-fio"
                      name="fio"
                      type="text"
                      className="field__control"
                      placeholder="Анна Иванова"
                      value={fio}
                      onChange={(event) => {
                        setFio(event.target.value);
                        setErrors((prev) => ({ ...prev, fio: undefined }));
                      }}
                      aria-invalid={errors.fio ? 'true' : undefined}
                      aria-describedby={errors.fio ? 'cart-fio-error' : undefined}
                      autoComplete="name"
                      required
                    />
                    {errors.fio && (
                      <p className="field__error" id="cart-fio-error">
                        <AlertCircle size={15} aria-hidden="true" />
                        {errors.fio}
                      </p>
                    )}
                  </div>
                  <div className="field">
                    <label htmlFor="cart-phone" className="field__label">
                      Телефон
                      <span className="field__req" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id="cart-phone"
                      name="phone"
                      type="tel"
                      className="field__control"
                      placeholder="+7 (999) 123-45-67"
                      value={phone}
                      onChange={(event) => {
                        setPhone(event.target.value);
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      aria-invalid={errors.phone ? 'true' : undefined}
                      aria-describedby={errors.phone ? 'cart-phone-error' : undefined}
                      autoComplete="tel"
                      required
                    />
                    {errors.phone && (
                      <p className="field__error" id="cart-phone-error">
                        <AlertCircle size={15} aria-hidden="true" />
                        {errors.phone}
                      </p>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="btn btn--primary btn--lg btn--block"
                    aria-busy={status === 'sending'}
                    disabled={status === 'sending'}
                  >
                    {status === 'sending' ? (
                      <>
                        <span className="btn__spinner" aria-hidden="true" />
                        Оформляем…
                      </>
                    ) : (
                      <>
                        Оформить заказ
                        <ArrowRight size={17} aria-hidden="true" />
                      </>
                    )}
                  </button>
                  <p className="small muted">
                    Оплата и получение книг — по согласованию с менеджером после оформления заказа.
                  </p>
                </form>
              </aside>
            </div>
          )}

          <p className="small muted shop-requisites">
            <strong>Реализация интернет-магазина:</strong> {SHOP_REQUISITES}
          </p>
        </div>
      </section>
    </>
  );
}

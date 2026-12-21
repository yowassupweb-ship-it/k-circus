import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SITE } from '../data/site';
import { usePageMeta } from '../lib/hooks';

interface FormState {
  name: string;
  email: string;
  message: string;
}

type FormErrors = Partial<Record<'email' | 'message', string>>;
type Status = 'idle' | 'sending' | 'sent';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function FeedbackPage() {
  usePageMeta(
    'Обратная связь',
    'Обратная связь Театра кошек Куклачёва: напишите нам — ответ придёт на указанный e-mail.',
  );

  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const update = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === 'email' || field === 'message') {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.email.trim()) next.email = 'Укажите e-mail, чтобы мы могли ответить.';
    else if (!EMAIL_RE.test(form.email.trim())) next.email = 'Проверьте адрес: похоже, в нём опечатка.';
    if (!form.message.trim()) next.message = 'Напишите сообщение — без него мы не поймём, чем помочь.';
    else if (form.message.trim().length < 10) next.message = 'Расскажите чуть подробнее: хотя бы 10 символов.';
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    const firstError = next.email ? 'fb-email' : next.message ? 'fb-message' : null;
    if (firstError) {
      document.getElementById(firstError)?.focus();
      return;
    }
    setStatus('sending');
    timerRef.current = window.setTimeout(() => {
      const subject = encodeURIComponent(`Сообщение с сайта от ${form.name.trim() || form.email.trim()}`);
      const body = encodeURIComponent(
        `${form.message.trim()}\n\n—\n${form.name.trim() ? `Имя: ${form.name.trim()}\n` : ''}E-mail для ответа: ${form.email.trim()}`,
      );
      window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
      setStatus('sent');
    }, 650);
  };

  const resetForm = () => {
    setForm({ name: '', email: '', message: '' });
    setErrors({});
    setStatus('idle');
  };

  return (
    <>
      <PageHero
        eyebrow="Обратная связь"
        title="Напишите нам"
        lead="Вопрос о билетах, идея сотрудничества или отзыв о спектакле — мы читаем каждое сообщение и отвечаем на указанный e-mail."
        crumbs={[
          { label: 'Главная', to: '/' },
          { label: 'Обратная связь' },
        ]}
      />

      <section className="section section--flush-top" aria-label="Форма обратной связи">
        <div className="container">
          <div className="feedback-layout">
            <div className="feedback-main">
              {status === 'sent' ? (
                <div className="card card--pad feedback-success" role="status">
                  <span className="feedback-success__icon" aria-hidden="true">
                    <CheckCircle2 size={30} />
                  </span>
                  <h2 className="h3">Письмо готово к отправке</h2>
                  <p>
                    Мы открыли ваш почтовый клиент с готовым письмом на{' '}
                    <a className="link-underline" href={`mailto:${SITE.email}`}>
                      {SITE.email}
                    </a>
                    . Если окно не появилось — напишите нам напрямую или позвоните по телефону{' '}
                    <a className="link-underline" href={SITE.phoneHref}>
                      {SITE.phone}
                    </a>
                    .
                  </p>
                  <div className="row row-wrap">
                    <button type="button" className="btn btn--primary" onClick={resetForm}>
                      Написать ещё раз
                    </button>
                    <Link to="/faq" className="btn btn--secondary">
                      Частые вопросы
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ) : (
                <form className="card card--pad feedback-form" onSubmit={handleSubmit} noValidate>
                  <div className="field">
                    <label htmlFor="fb-name" className="field__label">
                      Имя
                    </label>
                    <input
                      id="fb-name"
                      name="name"
                      type="text"
                      className="field__control"
                      placeholder="Как к вам обращаться"
                      value={form.name}
                      onChange={(event) => update('name', event.target.value)}
                      autoComplete="name"
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="fb-email" className="field__label">
                      E-mail
                      <span className="field__req" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id="fb-email"
                      name="email"
                      type="email"
                      className="field__control"
                      placeholder="name@example.ru"
                      value={form.email}
                      onChange={(event) => update('email', event.target.value)}
                      aria-invalid={errors.email ? 'true' : undefined}
                      aria-describedby={errors.email ? 'fb-email-error' : undefined}
                      autoComplete="email"
                      required
                    />
                    {errors.email && (
                      <p className="field__error" id="fb-email-error">
                        <AlertCircle size={15} aria-hidden="true" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="fb-message" className="field__label">
                      Сообщение
                      <span className="field__req" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <textarea
                      id="fb-message"
                      name="message"
                      className="field__control"
                      placeholder="Ваш вопрос или отзыв"
                      value={form.message}
                      onChange={(event) => update('message', event.target.value)}
                      aria-invalid={errors.message ? 'true' : undefined}
                      aria-describedby={errors.message ? 'fb-message-error' : undefined}
                      rows={6}
                      required
                    />
                    {errors.message && (
                      <p className="field__error" id="fb-message-error">
                        <AlertCircle size={15} aria-hidden="true" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="feedback-form__foot">
                    <button
                      type="submit"
                      className="btn btn--primary btn--lg"
                      aria-busy={status === 'sending'}
                      disabled={status === 'sending'}
                    >
                      {status === 'sending' ? (
                        <>
                          <span className="btn__spinner" aria-hidden="true" />
                          Отправляем…
                        </>
                      ) : (
                        <>
                          Отправить
                          <Send size={17} aria-hidden="true" />
                        </>
                      )}
                    </button>
                    <p className="small muted">Ответ придёт на указанный e-mail.</p>
                  </div>
                </form>
              )}
            </div>

            <aside className="feedback-aside card card--pad" aria-labelledby="feedback-contacts-title">
              <span className="eyebrow">Другие способы связи</span>
              <h2 className="h3" id="feedback-contacts-title">
                Позвонить или зайти
              </h2>
              <ul className="feedback-contacts">
                <li>
                  <Phone size={18} aria-hidden="true" />
                  <div>
                    <span>Справки и заказ билетов</span>
                    <a href={SITE.phoneHref}>{SITE.phone}</a>
                  </div>
                </li>
                <li>
                  <Mail size={18} aria-hidden="true" />
                  <div>
                    <span>Стол заказа билетов</span>
                    <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                  </div>
                </li>
                <li>
                  <MapPin size={18} aria-hidden="true" />
                  <div>
                    <span>Адрес</span>
                    <p>{SITE.addressShort}</p>
                  </div>
                </li>
                <li>
                  <Clock size={18} aria-hidden="true" />
                  <div>
                    <span>Касса театра</span>
                    <p>Ежедневно с 11:00 до 19:00</p>
                  </div>
                </li>
              </ul>
              <Link to="/contacts" className="link-arrow">
                Все контакты и схема проезда
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

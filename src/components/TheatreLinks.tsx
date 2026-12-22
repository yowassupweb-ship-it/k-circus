import { Link } from 'react-router-dom';

export function BuyTicketLink() {
  return (
    <Link className="btn btn--primary site-header__cta" to="/afisha">
      <svg viewBox="0 0 26 24" width="22" height="21" aria-hidden="true" fill="none" stroke="currentColor"
        strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <g transform="rotate(-13 13 12)">
          <path d="M3 5H23V9.4C19.5 9.4 19.5 14.6 23 14.6V19H3V14.6C6.5 14.6 6.5 9.4 3 9.4Z" />
          <path d="M16 5.5V7M16 11V13M16 17V18.5" />
        </g>
      </svg>
      <span className="site-header__cta-long">Купить билет</span><span className="site-header__cta-short">Билеты</span>
    </Link>
  );
}

export function TicketLink() {
  return <Link className="btn btn--primary ticket-link" to="/afisha">Выбрать спектакль</Link>;
}

export function HistoryLink() {
  return (
    <Link className="theatre-link" to="/history">
      <span>О театре
        <svg aria-hidden="true" viewBox="0 0 110 10" className="theatre-link__stroke">
          <path d="M1 7Q44 -4 105 3Q114 6 104 6Q66 3 6 10Q0 10 1 7ZM55 9Q86 5 100 8Z" fill="currentColor" />
        </svg>
      </span>
    </Link>
  );
}

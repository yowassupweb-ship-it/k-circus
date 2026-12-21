import { Link } from 'react-router-dom';
import { Cat } from 'lucide-react';

interface LogoProps {
  onDark?: boolean;
  onClick?: () => void;
}

export function Logo({ onDark = false, onClick }: LogoProps) {
  return (
    <Link
      to="/"
      className={`brand${onDark ? ' brand--dark' : ''}`}
      aria-label="Театр кошек Куклачёва — на главную"
      onClick={onClick}
    >
      <span className="brand__mark" aria-hidden="true">
        <Cat size={22} strokeWidth={1.9} />
      </span>
      <span className="brand__text">
        <span className="brand__over">Театр кошек</span>{' '}
        <span className="brand__name">Куклачёва</span>
      </span>
    </Link>
  );
}

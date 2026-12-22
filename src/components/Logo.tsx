import { Link } from 'react-router-dom';

import { useTheme } from '../context/ThemeContext';
import { useAccessibility } from '../context/AccessibilityContext';

interface LogoProps {
  onDark?: boolean;
  onClick?: () => void;
}

export function Logo({ onDark = false, onClick }: LogoProps) {
  const { theme } = useTheme();
  const { settings } = useAccessibility();
  const dark = settings.enabled ? settings.theme !== 'white' : theme === 'dark';
  const mark = dark ? 'kuklachev-wide-dark' : 'kuklachev-wide';
  return (
    <Link
      to="/"
      className={`brand${onDark ? ' brand--dark' : ''}`}
      aria-label="Театр кошек Куклачёва — на главную"
      onClick={onClick}
    >
      {onDark ? (
        <img className="brand__mark" src="/art/kuklachev.svg" alt="" width="137" height="121" />
      ) : (
        <img className="brand__mark" src={`/art/${mark}.svg`} alt="" width="670" height="266" />
      )}
    </Link>
  );
}

import { useEffect, useRef, useState } from 'react';
import './peeking-cats.css';

function Peek({ coat }: { coat: 'ginger' | 'ink' | 'cream' }) {
  const dark = coat === 'ink';
  return (
    <svg aria-hidden="true" className={`peek peek--${coat}`} viewBox="0 0 100 76" fill="none"
      strokeLinecap="round" strokeLinejoin="round">
      <g className="peek__motion">
        <g className="peek__head">
          <path fill="var(--coat)" stroke="var(--outline)" strokeWidth="2"
            d="M17 37Q13 23 14 9Q14 5 18 7L37 19Q43 17 51 18L49 15Q56 16 60 19L80 7Q85 4 85 10L83 36Q92 52 83 63L85 72H16L18 61Q10 51 17 37Z" />
          <path fill="#f69780" d="M19 14L31 23L20 30ZM80 14L68 23L79 30Z" />
          {coat === 'ginger' && (
            <path d="M47 19Q47 31 51 32Q55 29 55 19M37 20Q38 28 43 29L42 19M60 20L59 29Q64 27 65 21M15 42Q22 42 23 46L15 48M84 42Q78 42 76 46L85 48" fill="#c85422" />
          )}
          {coat === 'cream' && <path d="M83 11L82 34Q70 30 63 20L80 9Z" fill="#bb682e" />}
          {coat === 'cream' && <path d="M80 14L68 23L79 30Z" fill="#ffa18c" />}
          <path d="M27 60Q28 52 39 51Q45 50 47 44Q50 40 53 44Q55 50 61 51Q72 52 73 60Z" fill="#fff9e8" />
          {[35,65].map(x => (
            <g key={x} transform={`translate(${x} 41)`}>
              <g className="peek__eyes">
                <ellipse rx="9" ry="10" fill={dark ? '#ffdc77' : '#fffbe9'} />
                <ellipse cx="0.5" cy="0.5" rx="6.1" ry="8" fill="#18223b" />
                <circle cx="-1" cy="-3" r="2.3" fill="white" />
              </g>
              <path d="M-5 0Q0 3 5 0" opacity="0" className="peek__blink" stroke={dark ? '#fff1be' : '#33263b'} strokeWidth="2.6" />
            </g>
          ))}
          <path d="M50 54Q40 48 50 48T50 54Z" fill="#ea705e" stroke="#712c30" strokeWidth="1.25" />
          <path d="M23 51L4 47M22 56L3 57M77 51L96 47M78 56L97 57" stroke="var(--ink)" strokeWidth="1.9" />
        </g>
      </g>
      <path d="M0 56H100V76H0Z" fill="var(--band-bg)" />
      {[25, 75].map(x => (
        <g key={x} transform={`translate(${x} 57)`} strokeWidth="1.6">
          <path d="M-10 1C-11 -11 9 -10 10 0Q10 9 0 9T-10 1Z" fill="#fff8e4" stroke="#ad714c" />
          <path d="M-3 8V4M3 8V4" stroke="#d69470" />
        </g>
      ))}
    </svg>
  );
}

export function PeekingCats() {
  const root = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!root.current || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="peeking-cats" ref={root} data-visible={visible || undefined} aria-hidden="true">
      <Peek coat="ginger" />
      <Peek coat="ink" />
      <Peek coat="cream" />
    </div>
  );
}

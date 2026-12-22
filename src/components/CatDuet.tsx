import { useEffect, useId, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { useMediaQuery } from '../lib/hooks';
import '../styles/cat-duet.css';

// The cats face each other. Each half uses the same local coordinates,
// with the rim at y=90 and the inside paw reaching towards the other cat.
function Kitten({ ginger = false }: { ginger?: boolean }) {
  const fur = ginger ? '#ffae45' : '#26355a';
  return (
    <g className="duet-cat">
      <path d="M-31 99Q-29 63 -7 63H8Q30 65 31 99Z" fill={fur} stroke="#fff1cf" strokeWidth="3" />
      <path d="M-15 93Q-18 72 0 72T16 94" fill="#fff9e9" />
      <g className="duet-head">
        <g transform="translate(0 53)">
          <path
            d="M-38 -9Q-41 -21 -38 -39Q-37 -45 -31 -42Q-19 -37 -11 -29Q-4 -31 2 -30L0 -34Q6 -33 10 -29Q20 -39 31 -43Q36 -45 37 -40Q41 -23 38 -9Q43 -1 42 5L46 4Q45 11 39 15L42 16C34 28 16 31 0 31S-32 28 -41 18L-38 17Q-44 13 -46 7L-42 8Q-43 0 -38 -9Z"
            stroke="#ffedc5" strokeWidth="3.1" fill={fur}
          />
          <path d="M-33 -34Q-26 -32 -19 -25L-33 -15Q-35 -22 -33 -34ZM32 -35Q35 -23 33 -16L19 -25Q25 -32 32 -35Z" fill="#ff9186" />
          <path d="M-32 -30L-30 -18L-26 -21ZM31 -31L29 -19L25 -22Z" fill="#d76163" />
          {ginger ? (
            <>
              <path d="M-19 -25Q-10 -23 -12 -15Q-18 -16 -22 -23ZM-5 -29Q-5 -16 0 -13Q5 -16 5 -29ZM20 -24Q10 -23 12 -15Q19 -17 23 -22Z" fill="#da571f" />
              <path d="M-41 -5Q-35 -6 -29 -1Q-32 1 -42 1ZM41 -5Q35 -6 29 -1Q32 1 42 1Z" fill="#d95627" />
              <path d="M-39 16Q-36 11 -23 10Q-9 10 -5 0Q0 -13 5 0Q9 11 23 10Q37 11 39 15C31 26 16 31 0 31S-30 27 -39 16Z" fill="#fff9e9" />
            </>
          ) : (
            <>
              <path d="M-29 -14Q-19 -26 -3 -25Q-16 -23 -29 -14Z" fill="#516289" />
              <path d="M-28 22Q-27 12 -16 10Q-8 9 -5 1Q0 -9 5 1Q8 9 16 10Q27 12 28 22Q19 30 0 31Q-18 31 -28 22Z" fill="#fff9e9" />
            </>
          )}
          <g className="duet-look">
            {[-16, 16].map((x) => (
              <g key={x} transform={`translate(${x} -1)`}>
                <g className="duet-eyes">
                  <ellipse rx="10.2" ry="11.6" fill="#fff9e9" />
                  <ellipse cx="0.9" cy="0.3" rx="8.5" ry="10" fill={ginger ? '#568fb2' : '#80c6a0'} />
                  <ellipse cx="1" cy="-1" rx="6.8" ry="8.7" fill="#101a34" />
                  <circle cx="-1.7" cy="-4.8" r="3" fill="white" />
                  <circle cx="4.3" cy="1.7" r="1.35" fill="white" />
                </g>
                <path className="duet-squint" d="M-7 1Q0 -7 7 1" stroke={ginger ? '#2b2034' : '#fff4d6'} strokeWidth="3.6" fill="none" />
              </g>
            ))}
            <path d="M-5 17Q0 15 5 17Q4 24 0 24T-5 17" fill="#ed6e76" stroke="#432339" strokeWidth="1.5" />
            <path d="M-10 14Q-7 21 0 14Q6 21 10 14" stroke="#30243a" strokeWidth="2.4" fill="none" />
            <path d="M0 14C-1 14 -11 6 0 6S1 14 0 14Z" fill="#de5463" stroke="#652f39" strokeWidth="1" />
            <g fill="#f8857b">
              <ellipse cx="-27" cy="10" rx="5.6" ry="3" />
              <ellipse cx="27" cy="10" rx="5.6" ry="3" />
            </g>
          </g>
          <path d="M-36 8L-54 4M-34 13L-52 17M34 8L52 3M35 13L51 17" fill="none" stroke="var(--duet-whisker)" strokeWidth="2" />
        </g>
      </g>
      <g className="duet-arm">
        <path d="M14 92Q24 77 17 51H35Q40 77 34 94" fill={fur} stroke="#fff1d2" strokeWidth="3" />
        <path d="M18 57C17 51 9 48 13 41Q14 39 17 39C15 32 22 29 26 33C30 28 38 32 36 38C45 38 42 49 36 53L34 57Q27 61 18 57Z" fill="#fff8e7" stroke="#eab78a" strokeWidth="1.5" />
        <g fill="#ef8e8c">
          <circle cx="18" cy="43" r="2.4" />
          <circle cx="24" cy="38" r="2.6" />
          <circle cx="31" cy="38" r="2.6" />
          <circle cx="36" cy="43" r="2.4" />
          <path d="M21 51C17 48 25 42 27 43S38 50 32 52Q28 51 21 51Z" />
        </g>
      </g>
    </g>
  );
}

function Mittens() {
  return (
    <g className="duet-mittens">
      {[-25, 25].map((x) => (
        <g key={x} transform={`translate(${x} 89)`}>
          <g className={x > 0 ? 'duet-lift' : undefined}>
            <path d="M-11 0C-11 -13 10 -13 11 -1C13 13 -11 14 -11 0Z" stroke="#713b38" strokeWidth="1.5" fill="#fffae9" />
            <path d="M-4 8L-4 3M3 9L3 4" stroke="#e7ae89" strokeWidth="1.7" />
          </g>
        </g>
      ))}
    </g>
  );
}

function Candy() {
  return (
    <g transform="scale(0.94 1)">
      {[-1, 1].map((sign) => (
        <g key={sign} transform={`scale(${sign} 1)`}>
          <path d="M-42 108L-72 88Q-77 85 -75 92L-73 102L-78 111L-71 117L-72 129Q-72 133 -67 130L-42 116Z" fill="#ffba32" stroke="#ffe1a0" strokeWidth="2.5" />
          <path d="M-71 92L-69 101L-45 110ZM-74 111L-66 116L-46 113ZM-68 127L-51 118L-68 122Z" fill="#d83c29" />
          <path d="M-63 106L-72 102L-75 108Z" fill="#fffae9" />
        </g>
      ))}
      <rect x="-49" y="87" width="98" height="46" rx="13" fill="#f4a31e" stroke="#ffedc5" strokeWidth="2.6" />
      <path d="M-47 99Q-43 86 -26 89L-48 114ZM-45 125L-15 90H-2L-36 131ZM33 89L-3 131H10L44 94ZM48 103L24 131H36L48 117Z" fill="#fff3ca" />
      <path d="M-32 96Q0 90 32 96Q27 109 33 125Q0 121 -33 125Q-28 110 -32 96Z" fill="#d62e22" />
      <text x="0" y="116" fill="#fff4d2" fontSize="18" fontFamily="var(--font-script)" textAnchor="middle">Кис-Кис</text>
    </g>
  );
}

function Saucepan() {
  return (
    <g>
      <path d="M-45 95C-66 89 -64 111 -45 108M45 95C66 89 64 111 45 108" fill="none" stroke="#ffdfa1" strokeWidth="6" />
      <path d="M-48 89Q-47 118 -41 125C-33 136 33 136 41 125Q47 118 48 89Z" fill="#e83927" stroke="#ffedc5" strokeWidth="2.6" />
      <path d="M-44 97Q-40 129 -14 129Q36 130 44 108Q44 132 11 131H-11Q-44 130 -44 97Z" fill="#b82320" />
      <path d="M-49 90Q0 92 49 90" fill="none" stroke="#822435" strokeWidth="8" />
      <path d="M-50 89Q0 90 50 89" fill="none" stroke="#ffe5ae" strokeWidth="5.5" />
      <g fill="#ffe5af">
        {[-34, -12, 12, 34].map((x) => <circle key={x} cx={x} cy="104" r="4.2" />)}
        {[-23, 0, 23].map((x) => <circle key={x} cx={x} cy="119" r="4.2" />)}
      </g>
    </g>
  );
}

function Sparks() {
  return (
    <g fill="#ffc852">
      <g className="duet-sparks">
        <path d="M22 18Q23 31 33 32Q23 33 22 46Q21 33 11 32Q21 31 22 18ZM281 32Q282 46 292 47Q282 48 281 62Q280 48 270 47Q280 46 281 32Z" />
        <path d="M9 61Q10 67 15 68Q10 69 9 76Q8 69 3 68Q8 67 9 61ZM273 9Q274 15 279 16Q274 17 273 23Q272 17 267 16Q272 15 273 9Z" />
      </g>
      <g className="duet-heart">
        <path d="M151 36C147 34 134 26 134 17C134 7 146 5 151 14C157 5 169 8 168 18C167 26 156 33 151 36Z" fill="#ed4334" stroke="#ffdda6" strokeWidth="2" />
        <path d="M139 18Q139 14 143 14" stroke="#fff4dd" strokeWidth="2.7" fill="none" />
      </g>
      <g className="duet-flash" fill="none" stroke="#ffca4b" strokeWidth="3.5">
        <path d="M132 45L124 39M170 45L178 39M150 80L150 90M135 75L127 82M165 75L173 82" />
      </g>
    </g>
  );
}

const description = 'Кутька выглядывает из конфеты «Кис-Кис», Стрелка — из кастрюли. Котята дают друг другу пять.';

function followPointer({ currentTarget, clientX, clientY, pointerType }: PointerEvent<HTMLButtonElement>) {
  if (pointerType === 'touch') return;
  const box = currentTarget.getBoundingClientRect();
  const x = (clientX - box.left) / box.width - 0.5;
  const y = (clientY - box.top) / box.height - 0.5;
  currentTarget.style.setProperty('--look-x', `${x * 9}px`);
  currentTarget.style.setProperty('--look-y', `${y * 7}px`);
}

export function CatDuet() {
  const rim = useId();
  const button = useRef<HTMLButtonElement>(null);
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [take, setTake] = useState(0);

  useEffect(() => {
    if (reduced || take || !button.current || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= 0.65) setTake(1);
    }, { threshold: 0.65 });
    observer.observe(button.current);
    return () => observer.disconnect();
  }, [reduced, take]);

  const scene = (
    <svg key={take} viewBox="0 0 300 140" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <clipPath id={rim}>
          <rect x="-65" y="-10" width="144" height="111" />
        </clipPath>
      </defs>
      <g transform="translate(83 0)" className="duet-sweet">
        <g clipPath={`url(#${rim})`}><Kitten /></g>
        <Candy />
        <Mittens />
      </g>
      <g transform="translate(219 0) scale(-1 1)" className="duet-cook">
        <g clipPath={`url(#${rim})`}><Kitten ginger /></g>
        <Saucepan />
        <Mittens />
      </g>
      <Sparks />
    </svg>
  );

  if (reduced) return <div className="cat-duet" role="img" aria-label={description}>{scene}</div>;
  return (
    <button
      type="button"
      className="cat-duet"
      ref={button}
      data-playing={take > 0 || undefined}
      aria-label="Кис-Кис! Повторить номер Кутьки и Стрелки"
      aria-description={description}
      title="Кис-Кис! Сыграть ещё раз"
      onPointerMove={followPointer}
      onClick={() => setTake(n => n + 1)}
    >
      {scene}
    </button>
  );
}

const ink = '#1c3052';
const gold = '#ffc24a';
const red = '#df3b2b';
const paper = '#fff6db';

function Route() {
  return (
    <>
      <path d="M5 26L22 20L40 26L57 21L60 51L42 57L23 51L4 57Z" fill={paper} />
      <path d="M23 23L38 28L40 54L24 49Z" fill="#ffda82" stroke="none" />
      <path d="M14 48Q9 35 23 38T43 45" fill="none" strokeDasharray="2 5" />
      <path fill={red} d="M42 43C39 39 27 26 27 19A15 15 0 1 1 57 19Q57 26 42 43Z" />
      <circle cx="42" cy="19" r="6.8" fill={paper} />
      <path d="M10 19L16 10M17 20L22 16" stroke="#dc7c19" strokeWidth="3.6" />
    </>
  );
}

function BoxOffice() {
  return (
    <>
      <rect x="11" y="12" width="42" height="44" rx="3" fill={gold} />
      <path d="M19 48V31C19 16 45 16 45 31V48Z" fill={ink} />
      <path d="M10 8H54L60 20H4Z" fill={paper} />
      {[0, 1, 2, 3, 4].map(i => {
        const x = 4 + 11.2 * i;
        return (
          <path key={i} d={`M${10 + i * 8.8} 8H${10 + (i+1) * 8.8}L${x+11.2} 20Q${x+5.6} 29 ${x} 20Z`}
            fill={i % 2 ? paper : red} strokeWidth="1.7" />
        );
      })}
      <path transform="rotate(-16 32 39)" fill={paper} d="M21 33H43V37Q38 40 43 43V46H21V43Q26 40 21 37Z" strokeWidth="1.5" />
      <path fill={red} stroke="none" d="M32 34L34 37L38 37L35 40L36 44L32 42L29 44L29 40L26 37L30 37Z" />
      <rect x="7" y="47" width="50" height="6" rx="2" fill={red} />
    </>
  );
}

function Watch() {
  return (
    <g transform="rotate(-12 32 34)">
      <path d="M32 15V7M24 7H40" strokeWidth="5" />
      <path d="M47 19L53 14" strokeWidth="5" />
      <circle cx="32" cy="36" r="24" fill={gold} />
      <circle cx="32" cy="36" r="18.8" fill={paper} strokeWidth="1.7" />
      <path d="M32 36V17Q46 18 50 31Z" fill="#fdaf8e" stroke="none" />
      <path d="M32 22V36L44 32" strokeWidth="3.2" fill="none" />
      <path d="M17 36H19M32 49V51M47 36H45" />
      <circle cx="32" cy="36" r="3" fill={red} strokeWidth="1.7" />
    </g>
  );
}

function Kitten() {
  return (
    <>
      <path d="M11 28L10 15L23 22Q32 20 41 22L54 15L53 29Q65 52 33 53Q-1 52 11 28Z" fill={gold} />
      <path d="M14 43Q29 39 32 35Q38 42 50 42Q37 60 14 43Z" fill={paper} stroke="none" />
      <path d="M18 35Q22 30 26 35M38 35Q42 30 46 35M31 40H33M28 42Q32 47 36 42M14 39L4 37M50 39L60 37M14 43L5 46M50 43L59 46" fill="none" />
      <path d="M20 24L28 6L41 22Z" fill={red} />
      <path d="M25 15L33 13M23 20L37 18" stroke={paper} strokeWidth="2" />
      <circle cx="28" cy="6" r="4" fill={gold} />
      <path d="M32 54Q19 45 21 56Q21 64 32 57Q45 64 43 55Q43 48 32 54Z" fill={red} />
    </>
  );
}

const pictures = { route: Route, office: BoxOffice, watch: Watch, kitten: Kitten };

export function VisitorIcon({ name }: { name: keyof typeof pictures }) {
  const Drawing = pictures[name];
  return (
    <svg aria-hidden="true" className="info-strip__icon" viewBox="0 0 64 64" stroke={ink}
      strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <Drawing />
    </svg>
  );
}

const symbols = {
  moon: <>
    <path d="M10.5 3.5A11 11 0 1 0 24.5 17.5A10.3 10.3 0 0 1 10.5 3.5Z" fill="#ffce69" />
    <path d="M20 2.5Q20.8 7.2 25.5 8Q20.8 8.8 20 13.5Q19.2 8.8 14.5 8Q19.2 7.2 20 2.5Z" fill="#f3a322" stroke="none" />
  </>,
  sun: <>
    <circle cx="14" cy="14" r="6.8" fill="#efab28" />
    <path d="M14 1V4M14 24V27M1 14H4M24 14H27M5 5L7 7M21 21L23 23M5 23L7 21M21 7L23 5" />
  </>,
  glasses: <>
    <path d="M2 14L6 5Q7 3 9 5M26 14L22 5Q21 3 19 5M11 15Q14 12 17 15" />
    <circle cx="7" cy="17" r="5.6" />
    <circle cx="21" cy="17" r="5.6" />
    <path d="M4.6 17L6 15.4M18.5 17L20 15.5" stroke="var(--gold)" />
  </>,
  basket: <>
    <path d="M4 13L7 24H21L24 13M8 11L12 4M20 11L16 4M10 16L11 21M18 16L17 21" />
    <rect x="2" y="10" width="24" height="4" rx="1.8" fill="var(--gold)" />
  </>,
  menu: <path d="M2 6Q14 5 26 6M2 14H25M2 22Q14 21 26 22" strokeWidth="2.6" />,
  close: <path d="M5 5L23 23M5 23L23 5" strokeWidth="2.6" />,
};

export function HeaderSymbol({ name }: { name: keyof typeof symbols }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 28 28" width="25" height="25" fill="none" stroke="currentColor"
      strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      {symbols[name]}
    </svg>
  );
}

// Paper stars and a disappearing trail of paw prints in the margins.
export function StageTrim() {
  return (
    <div className="trim" aria-hidden="true">
      <svg viewBox="0 0 56 160" className="trim__star trim__star--left">
        <path stroke="currentColor" d="M25 0Q24 62 27 103" fill="none" strokeWidth="1.5" />
        <path fill="currentColor" d="M27 99 36 118 55 119 40 133 44 154 26 144 7 155 12 134 0 122 19 119Z" />
        <path fill="var(--paper)" opacity=".6" d="M27 103 29 128 5 124 22 121Z" />
      </svg>
      <svg viewBox="0 0 160 204" className="trim__star trim__star--right">
        <g fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M26 -4Q24 43 27 96M119 -3Q116 76 121 142" />
        </g>
        <path fill="currentColor" d="M27 94 32 108 49 109 36 119 40 135 26 126 11 133 16 117 4 106 21 107ZM121 134 132 155 157 158 137 174 141 199 119 186 96 197 102 172 85 155 111 154Z" />
        <path fill="var(--paper)" opacity=".6" d="m120 140-1 27-26-9 20-2zM27 97 25 114 10 108 22 109Z" />
      </svg>
      <svg className="trim__prints" viewBox="0 0 132 220">
        <defs>
          <g id="paw-print" fill="currentColor">
            <path d="M2 9Q4 5 6 3C10-3 15-1 17 2L22 11Q23 19 14 16C8 14 7 18 2 15Q-1 13 2 9Z" />
            <ellipse cx="-1" cy="0" rx="3.5" ry="5" transform="rotate(-28 -1 0)" />
            <ellipse cx="22" cy="-1" rx="3.6" ry="5" transform="rotate(24 22 -1)" />
            <ellipse cx="6" cy="-8" rx="3.5" ry="5.6" transform="rotate(-9 6 -8)" />
            <ellipse cx="15" cy="-8" rx="3.6" ry="5.3" transform="rotate(13 15 -8)" />
          </g>
        </defs>
        <use href="#paw-print" transform="translate(2 191) rotate(25)" />
        <use href="#paw-print" transform="translate(65 159) rotate(35)" />
        <use href="#paw-print" transform="translate(64 83) rotate(9)" />
        <use href="#paw-print" transform="translate(102 29) rotate(15) scale(.8)" />
      </svg>
      <svg className="trim__sparkles" viewBox="0 0 1440 560" preserveAspectRatio="none">
        <path fill="currentColor" d="M654 44Q659 64 674 63Q656 69 656 87Q654 69 634 67Q652 63 654 44ZM602 330Q608 353 622 352Q607 357 606 375Q602 353 585 355Q605 348 602 330ZM53 223Q56 238 69 240Q57 242 55 259Q50 244 39 243Q51 241 53 223Z" />
        <g fill="var(--vermilion)">
          <path d="m734 73 4-5 12 11-2 4zM928 54l5 1-3 13-6-2z" />
          <circle cx="643" cy="380" r="3" />
        </g>
        <g fill="var(--ink)">
          <path d="m819 38 6 5-10 14-4-3zM1234 53l11-12 5 3-9 13z" />
        </g>
        <g fill="currentColor">
          <circle cx="647" cy="325" r="4" />
          <circle cx="782" cy="86" r="4" />
          <circle cx="990" cy="79" r="3" />
        </g>
      </svg>
    </div>
  );
}

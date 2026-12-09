import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

export function ArrowRight(props: P) {
  return (
    <svg viewBox="0 0 16 16" width={16} height={16} fill="currentColor" aria-hidden {...props}>
      <path d="M9.6 14.3c-.21 0-.42-.09-.57-.24a.83.83 0 0 1 0-1.18l4.24-4.41H.8A.8.8 0 0 1 0 7.67c0-.46.36-.83.8-.83h12.47L9.03 2.42a.83.83 0 0 1 0-1.18.78.78 0 0 1 1.14 0l5.6 5.83c.05.05.1.12.14.18.12.28.07.62-.14.85l-5.6 5.84a.79.79 0 0 1-.57.24Z" />
    </svg>
  );
}

export function Bracket({ flip, ...props }: P & { flip?: boolean }) {
  return (
    <svg viewBox="0 0 6 14" width={6} height={14} fill="currentColor" aria-hidden {...props}>
      <path
        d="M0 14V0h3.7v1.073H1.399v11.856H3.7V14Z"
        transform={flip ? "translate(1.15 0) rotate(180 1.85 7)" : "translate(1.15 0)"}
      />
    </svg>
  );
}

export function Chevron(props: P) {
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function Plus(props: P) {
  return (
    <svg viewBox="0 0 24 24" width={32} height={32} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden {...props}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

/** FAQ "open" icon: the plus is swapped for an X (Framer mask, 12px diagonals from 6,6 to 18,18). */
export function Cross(props: P) {
  return (
    <svg viewBox="0 0 24 24" width={32} height={32} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden {...props}>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export function Star(props: P) {
  return (
    <svg viewBox="0 0 16 16" width={16} height={16} fill="currentColor" aria-hidden {...props}>
      <path d="M7.34 1.28c.21-.46.31-.7.46-.77a.46.46 0 0 1 .4 0c.15.07.25.3.46.77l1.67 3.7c.06.13.1.2.14.25.04.05.1.08.15.11.07.03.14.04.3.05l4.07.43c.51.05.77.08.88.2.1.1.15.24.13.37-.03.16-.22.33-.6.67l-3.05 2.71c-.11.1-.17.15-.2.21a.37.37 0 0 0-.06.18c0 .07.01.14.04.29l.85 3.96c.1.5.16.74.08.89a.43.43 0 0 1-.32.23c-.16.03-.38-.1-.83-.35l-3.55-2.02c-.13-.08-.2-.11-.27-.13a.4.4 0 0 0-.19 0c-.07.02-.13.05-.27.13l-3.55 2.02c-.45.25-.67.38-.83.35a.43.43 0 0 1-.32-.23c-.08-.14-.02-.39.08-.89l.85-3.96c.03-.15.05-.22.04-.29a.37.37 0 0 0-.06-.18c-.03-.06-.09-.11-.2-.21L.6 7.06c-.38-.34-.57-.51-.6-.67a.43.43 0 0 1 .13-.38c.11-.11.37-.14.88-.19l4.08-.43c.15-.01.22-.02.29-.05a.46.46 0 0 0 .15-.11c.05-.05.08-.12.14-.25Z" />
    </svg>
  );
}

export function Phone(props: P) {
  return (
    <svg viewBox="0 0 18 18" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={1.78} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <g transform="translate(1 1)">
        <path d="M8.889 0c3.927 0 7.111 3.184 7.111 7.111M9.333 3.111c1.964 0 3.556 1.592 3.556 3.556" />
        <path d="M5.474 2.411 5.116 1.605C4.882 1.079 4.766.815 4.59.614A2.22 2.22 0 0 0 3.765.078C3.509 0 3.221 0 2.645 0 1.803 0 1.381 0 1.028.162.61.352.233.767.084 1.201c-.127.367-.091.746-.018 1.501.777 8.045 5.187 12.457 13.232 13.232.756.073 1.134.109 1.501-.018.433-.151.848-.526 1.039-.944.162-.353.162-.775.162-1.617 0-.576 0-.866-.078-1.12a2.22 2.22 0 0 0-.536-.825c-.201-.176-.465-.292-.992-.526l-.806-.358c-.569-.254-.853-.38-1.144-.408a2.22 2.22 0 0 0-.817.114c-.271.106-.51.305-.99.705-.476.397-.716.596-1.007.703a2.22 2.22 0 0 1-.873.089c-.307-.045-.541-.171-1.012-.422-1.464-.783-2.269-1.588-3.052-3.052-.251-.471-.377-.705-.422-1.012a2.22 2.22 0 0 1 .089-.873c.107-.291.306-.531.703-1.007.4-.48.6-.719.705-.991a2.22 2.22 0 0 0 .114-.816c-.028-.29-.154-.575-.408-1.145Z" />
      </g>
    </svg>
  );
}

export function Mail(props: P) {
  return (
    <svg viewBox="0 0 18 18" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" aria-hidden {...props}>
      <g transform="translate(1 2.2)">
        <path d="M4 4l2.354 1.392c1.372.811 1.92.811 3.293 0L12 4" strokeLinecap="round" />
        <path d="M.013 7.98c.052 2.453.078 3.678.983 4.587.905.909 2.165.94 4.683 1.003 1.552.039 3.09.039 4.642 0 2.519-.063 3.778-.094 4.683-1.003.905-.909.931-2.134.983-4.587a54 54 0 0 0 0-2.361c-.052-2.453-.078-3.678-.983-4.587C14.099.123 12.84.092 10.321.029a85 85 0 0 0-4.642 0C3.161.092 1.901.123.996 1.032.091 1.941.065 3.166.013 5.619a54 54 0 0 0 0 2.361Z" />
      </g>
    </svg>
  );
}

export function MapPin(props: P) {
  return (
    <svg viewBox="0 0 24 24" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M12 21s-7-6.1-7-11.5a7 7 0 1 1 14 0C19 14.9 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

export function Globe(props: P) {
  return (
    <svg viewBox="0 0 24 24" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3Z" />
    </svg>
  );
}

export function Calendar(props: P) {
  return (
    <svg viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden {...props}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}

export function Menu(props: P) {
  return (
    <svg viewBox="0 0 24 24" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden {...props}>
      {/* Eduvera's menu icon: four lines, the 2nd and 4th shorter and right-aligned */}
      <path d="M3 6h18M7 10h14M3 14h18M7 18h14" />
    </svg>
  );
}

export function Close(props: P) {
  return (
    <svg viewBox="0 0 24 24" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

/** Solid ticker marks, a different one for each program in order:
 *  MBBS cross, BDS tooth, Nursing heart, DPT burst, Allied Health flask, Public Health star */
const TICKER_SHAPES = [
  <path key="cross" d="M26 6a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v20h20a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H42v20a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4V42H6a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4h20V6Z" />,
  <path key="tooth" d="M18 5C10 5 5 13 5 22c0 10 6 15 8 24 2 10 4 18 10 18 5 0 6-10 8-18 1-4 5-4 6 0 2 8 3 18 8 18 6 0 8-8 10-18 2-9 8-14 8-24 0-9-5-17-13-17-6 0-10 4-16 4S24 5 18 5Z" />,
  <path key="heart" d="M34 62C14 48 3 36 3 22 3 12 11 4 21 4c6 0 10 3 13 8 3-5 7-8 13-8 10 0 18 8 18 18 0 14-11 26-31 40Z" />,
  <g key="burst">
    <rect x="12" y="12" width="44" height="44" rx="6" />
    <rect x="12" y="12" width="44" height="44" rx="6" transform="rotate(45 34 34)" />
  </g>,
  <path key="flask" d="M23 3h22a3.5 3.5 0 0 1 0 7h-2v15l19 29a7 7 0 0 1-5.9 11H11a7 7 0 0 1-5.9-11L25 25V10h-2a3.5 3.5 0 0 1 0-7Z" />,
  <path key="star" d="M34 2c2 16.5 8.5 25 32 32-23.5 7-30 15.5-32 32-2-16.5-8.5-25-32-32 23.5-7 30-15.5 32-32Z" />,
];

export function TickerIcon({ n, ...props }: P & { n: number }) {
  return (
    <svg viewBox="0 0 68 68" fill="currentColor" aria-hidden {...props}>
      {TICKER_SHAPES[n % TICKER_SHAPES.length]}
    </svg>
  );
}

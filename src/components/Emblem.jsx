/** Losango inspirado no logotipo, desenhado em traço fino. */
export default function Emblem({ className = '', thread = true }) {
  return (
    <svg
      className={`emblem ${className}`}
      viewBox={thread ? '0 -70 200 270' : '0 0 200 200'}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
      focusable="false"
    >
      {thread && <line x1="100" y1="-70" x2="100" y2="10" pathLength="1" />}
      <path d="M100 10 L190 100 L100 190 L10 100 Z" pathLength="1" />
      <path d="M100 46 L154 100 L100 154 L46 100 Z" pathLength="1" />
      <path d="M100 74 L126 100 L100 126 L74 100 Z" pathLength="1" />
    </svg>
  );
}

/**
 * Decorative hero illustration — accounting motifs (ledger, chart, calculator).
 * Pure SVG for crisp scaling; hidden from assistive tech as ornamental.
 */
export function HomeHeroGraphic({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 400"
      role="img"
      aria-hidden="true"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="heroGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="50%" stopColor="#e8c45c" />
          <stop offset="100%" stopColor="#b8923f" />
        </linearGradient>
        <linearGradient id="heroNavy" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#355e8d" />
          <stop offset="100%" stopColor="#0d2340" />
        </linearGradient>
        <filter id="heroGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Soft backdrop card */}
      <rect x="40" y="48" width="400" height="320" rx="24" fill="#224a7d" opacity="0.35" />
      <rect x="24" y="32" width="400" height="320" rx="24" fill="url(#heroNavy)" stroke="#628bbf" strokeWidth="2" opacity="0.9" />

      {/* Bar chart */}
      <g transform="translate(56 72)">
        <rect x="0" y="80" width="28" height="100" rx="6" fill="#628bbf" opacity="0.7" />
        <rect x="40" y="50" width="28" height="130" rx="6" fill="#8eb9e7" />
        <rect x="80" y="30" width="28" height="150" rx="6" fill="url(#heroGold)" />
        <rect x="120" y="60" width="28" height="120" rx="6" fill="#355e8d" />
        <path d="M 0 200 H 160" stroke="#8eb9e7" strokeWidth="2" opacity="0.5" />
        <path
          d="M 8 120 L 48 90 L 88 70 L 128 100"
          fill="none"
          stroke="#e8c45c"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="8" cy="120" r="5" fill="#e8c45c" />
        <circle cx="88" cy="70" r="5" fill="#e8c45c" />
      </g>

      {/* Document stack */}
      <g transform="translate(248 88)">
        <rect x="8" y="16" width="160" height="200" rx="8" fill="#0d2340" opacity="0.5" />
        <rect x="0" y="8" width="160" height="200" rx="8" fill="#f0e4c8" stroke="#dcc9a0" strokeWidth="2" />
        <rect x="16" y="28" width="80" height="8" rx="2" fill="#b8923f" opacity="0.6" />
        <rect x="16" y="48" width="128" height="6" rx="2" fill="#355e8d" opacity="0.35" />
        <rect x="16" y="62" width="112" height="6" rx="2" fill="#355e8d" opacity="0.35" />
        <rect x="16" y="76" width="120" height="6" rx="2" fill="#355e8d" opacity="0.35" />
        <rect x="16" y="100" width="64" height="48" rx="6" fill="#224a7d" opacity="0.2" />
        <text x="48" y="132" textAnchor="middle" fontSize="22" fontWeight="700" fill="#0d2340" fontFamily="system-ui, sans-serif">
          $
        </text>
      </g>

      {/* Large calculator (matches brand mark) */}
      <g transform="translate(300 228)" filter="url(#heroGlow)">
        <rect x="0" y="0" width="120" height="140" rx="14" fill="url(#heroGold)" />
        <rect x="12" y="12" width="96" height="28" rx="4" fill="#0d2340" opacity="0.85" />
        <rect x="12" y="14" width="96" height="10" rx="2" fill="#4ade80" opacity="0.15" />
        {[0, 1, 2].map((row) =>
          [0, 1, 2].map((col) => (
            <rect
              key={`${row}-${col}`}
              x={12 + col * 32}
              y={48 + row * 28}
              width={24}
              height={22}
              rx="3"
              fill="#0d2340"
              opacity="0.75"
            />
          )),
        )}
        <rect x="76" y="76" width="24" height="50" rx="3" fill="#0d2340" opacity="0.75" />
      </g>

      {/* Accent rings */}
      <circle cx="420" cy="60" r="36" fill="none" stroke="#e8c45c" strokeWidth="3" opacity="0.45" />
      <circle cx="420" cy="60" r="24" fill="#e8c45c" opacity="0.12" />
      <circle cx="72" cy="340" r="28" fill="#628bbf" opacity="0.2" />
    </svg>
  );
}

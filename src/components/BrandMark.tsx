import { useId } from "react";

import { BRAND_NAME } from "@/lib/site";

const VIEW_WIDTH = 54;
const VIEW_HEIGHT = 62;

type Props = {
  /** Height of the logo in pixels; width scales to preserve aspect ratio. */
  size?: number;
  className?: string;
};

/**
 * Calculator brand mark with a golden, beveled 3D treatment (gradients + depth shadow).
 */
export function BrandMark({ size = 40, className }: Props) {
  const uid = useId().replace(/:/g, "");
  const height = size;
  const width = Math.round((VIEW_WIDTH / VIEW_HEIGHT) * height);

  const bodyGrad = `bodyGrad-${uid}`;
  const sheenGrad = `sheenGrad-${uid}`;
  const recessGrad = `recessGrad-${uid}`;
  const dropShadow = `dropShadow-${uid}`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
      role="img"
      aria-label={`${BRAND_NAME} logo`}
      className={className}
    >
      <defs>
        <linearGradient id={bodyGrad} x1="12%" y1="0%" x2="88%" y2="100%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="38%" stopColor="#e8c45c" />
          <stop offset="72%" stopColor="#b8923f" />
          <stop offset="100%" stopColor="#7a5a1a" />
        </linearGradient>
        <linearGradient id={sheenGrad} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fffbeb" stopOpacity="0.6" />
          <stop offset="55%" stopColor="#fef3c7" stopOpacity="0.15" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
        <linearGradient id={recessGrad} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#5c4212" />
          <stop offset="100%" stopColor="#997733" />
        </linearGradient>
        <filter id={dropShadow} x="-15%" y="-5%" width="130%" height="125%">
          <feDropShadow dx="0" dy="2.5" stdDeviation="1.8" floodColor="#4a3410" floodOpacity="0.5" />
          <feDropShadow dx="0" dy="0.5" stdDeviation="0.4" floodColor="#fef9c3" floodOpacity="0.35" />
        </filter>
      </defs>

      {/* Depth plate behind the body */}
      <rect x="3.5" y="5" width="48" height="56" rx="7.5" fill="#4a3410" opacity="0.28" />

      {/* Main calculator body */}
      <rect
        x="2"
        y="2"
        width="50"
        height="58"
        rx="7.5"
        fill={`url(#${bodyGrad})`}
        filter={`url(#${dropShadow})`}
      />

      {/* Top-edge highlight for a raised, glossy look */}
      <rect x="2" y="2" width="50" height="20" rx="7.5" fill={`url(#${sheenGrad})`} />
      <path
        d="M 8 8.5 H 46"
        stroke="#fffbeb"
        strokeWidth="0.75"
        strokeLinecap="round"
        opacity="0.45"
      />

      {/* Display screen (recessed) */}
      <rect x="8" y="8" width="38" height="11" rx="2.2" fill={`url(#${recessGrad})`} />
      <rect x="8.5" y="8.5" width="37" height="3.5" rx="1.2" fill="#fcd34d" opacity="0.28" />

      {/* Button grid — recessed keys with a light top edge */}
      {[
        { x: 8, y: 23, w: 7, h: 7 },
        { x: 18, y: 23, w: 7, h: 7 },
        { x: 28, y: 23, w: 7, h: 7 },
        { x: 8, y: 33, w: 7, h: 7 },
        { x: 18, y: 33, w: 7, h: 7 },
        { x: 8, y: 43, w: 7, h: 7 },
        { x: 18, y: 43, w: 7, h: 7 },
        { x: 28, y: 33, w: 7, h: 17 },
      ].map((key) => (
        <g key={`${key.x}-${key.y}`}>
          <rect
            x={key.x}
            y={key.y}
            width={key.w}
            height={key.h}
            rx="1.8"
            fill={`url(#${recessGrad})`}
          />
          <rect
            x={key.x + 0.6}
            y={key.y + 0.6}
            width={key.w - 1.2}
            height={Math.min(2.2, key.h * 0.22)}
            rx="0.8"
            fill="#fde68a"
            opacity="0.35"
          />
        </g>
      ))}

      {/* Bottom-right edge shadow for extra dimension */}
      <path
        d="M 48 58 Q 52 58 52 52 L 52 10"
        stroke="#4a3410"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
        opacity="0.18"
      />
    </svg>
  );
}

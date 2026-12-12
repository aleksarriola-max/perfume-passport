// The passport stamp: the signature of the product (spec 9). Drawn, never photographed: the house
// name around the rim, the main accord in the centre, the season below. Gold line work, no logos.
import { motion, useReducedMotion } from "motion/react";
import { useId } from "react";

interface Props {
  house: string;
  accord?: string;
  season?: string;
  size?: number;
  /** "ink" = gold on ink, "paper" = foil gold on paper */
  on?: "paper" | "ink";
  rotate?: number;
  animate?: boolean;
  className?: string;
}

export function Stamp({ house, accord, season, size = 132, on = "paper", rotate = -9, animate = false, className }: Props) {
  const id = useId().replace(/:/g, "");
  const reduce = useReducedMotion();
  const color = on === "ink" ? "var(--color-gold-bright)" : "var(--color-gold)";
  const rim = house.length > 22 ? 8.2 : house.length > 14 ? 9.4 : 10.6;
  const label = `Stamp: ${house}${accord ? `, ${accord}` : ""}${season ? `, ${season}` : ""}`;

  const svg = (
    <svg viewBox="0 0 120 120" width={size} height={size} role="img" aria-label={label} style={{ transform: `rotate(${rotate}deg)` }}>
      <defs>
        <path id={`top-${id}`} d="M 60 60 m -44 0 a 44 44 0 1 1 88 0" />
        <path id={`bot-${id}`} d="M 60 60 m -47 0 a 47 47 0 0 0 94 0" />
      </defs>
      <g fill="none" stroke={color}>
        <circle cx="60" cy="60" r="57" strokeWidth="2.2" />
        <circle cx="60" cy="60" r="53" strokeWidth="0.8" />
        <circle cx="60" cy="60" r="32" strokeWidth="0.8" strokeDasharray="1.5 2.2" />
      </g>
      <g fill={color}>
        <text fontFamily="var(--font-sans)" fontSize={rim} letterSpacing="1.4" style={{ fontVariationSettings: '"wdth" 75' }}>
          <textPath href={`#top-${id}`} startOffset="50%" textAnchor="middle">{house}</textPath>
        </text>
        {season && (
          <text fontFamily="var(--font-sans)" fontSize="8.2" letterSpacing="1.6" style={{ fontVariationSettings: '"wdth" 75' }}>
            <textPath href={`#bot-${id}`} startOffset="50%" textAnchor="middle">{season}</textPath>
          </text>
        )}
        <path d="M 14 60 l 3 -2 l 3 2 l -3 2 z M 100 60 l 3 -2 l 3 2 l -3 2 z" />
        {accord && (
          <text x="60" y="65" textAnchor="middle" fontFamily="var(--font-display)" fontStyle="italic" fontSize={accord.length > 7 ? 13 : 15.5}>
            {accord}
          </text>
        )}
      </g>
    </svg>
  );

  if (!animate || reduce) return <div className={className}>{svg}</div>;
  // A small press, not a pop (spec 9).
  return (
    <motion.div
      className={className}
      initial={{ scale: 1.14, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.55, duration: 0.32, ease: [0.2, 0.9, 0.3, 1.2] }}
    >
      {svg}
    </motion.div>
  );
}

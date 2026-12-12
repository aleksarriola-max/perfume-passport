// The designed placeholder bottle (spec 3.7): a generic silhouette by concentration, coloured by the
// perfume's main accords, with the house name in our own type. No brand imagery, no logos.
import { useId } from "react";
import { tint } from "../lib/tints";

type Shape = { body: string; neck: string; cap: string; label: [number, number, number, number] };

const SHAPES: Record<string, Shape> = {
  tall: { // Eau de Toilette, colognes
    body: "M34 64 h52 a8 8 0 0 1 8 8 v104 a12 12 0 0 1 -12 12 h-44 a12 12 0 0 1 -12 -12 v-104 a8 8 0 0 1 8 -8z",
    neck: "M50 50 h20 v14 h-20z", cap: "M44 18 h32 a4 4 0 0 1 4 4 v28 h-40 v-28 a4 4 0 0 1 4 -4z", label: [36, 110, 48, 34],
  },
  square: { // Eau de Parfum
    body: "M22 78 h76 a10 10 0 0 1 10 10 v80 a14 14 0 0 1 -14 14 h-68 a14 14 0 0 1 -14 -14 v-80 a10 10 0 0 1 10 -10z",
    neck: "M48 64 h24 v14 h-24z", cap: "M40 26 h40 a5 5 0 0 1 5 5 v33 h-50 v-33 a5 5 0 0 1 5 -5z", label: [30, 116, 60, 36],
  },
  facet: { // Parfum, Extrait
    body: "M30 96 l14 -12 h32 l14 12 v66 l-14 14 h-32 l-14 -14z",
    neck: "M52 72 h16 v12 h-16z", cap: "M60 26 l18 16 l-6 30 h-24 l-6 -30z", label: [38, 118, 44, 30],
  },
};

const shapeFor = (concentration: string) =>
  /parfum$|^parfum|extrait/i.test(concentration) && !/eau de parfum/i.test(concentration)
    ? SHAPES.facet!
    : /eau de parfum/i.test(concentration) ? SHAPES.square! : SHAPES.tall!;

interface Props {
  house: string;
  concentration: string;
  accords: { accord: string }[];
  className?: string;
  title?: string;
}

export function Bottle({ house, concentration, accords, className, title }: Props) {
  const id = useId().replace(/:/g, "");
  const s = shapeFor(concentration);
  const a = tint(accords[0]?.accord);
  const b = tint(accords[1]?.accord ?? accords[0]?.accord);
  const [lx, ly, lw, lh] = s.label;
  const short = house.length > 14 ? house.split(" ").map((w) => w[0]).join("") : house;
  return (
    <svg viewBox="0 0 120 200" className={className} {...(title === "" ? { "aria-hidden": true } : { role: "img", "aria-label": title ?? `Illustration of a ${concentration} bottle by ${house}` })}>
      <defs>
        <linearGradient id={`juice-${id}`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
        <linearGradient id={`shine-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="0.35" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="191" rx="40" ry="4" fill="#1c2340" opacity="0.12" />
      <path d={s.neck} fill="#c9bc9b" />
      <path d={s.cap} fill="#1c2340" />
      <path d={s.body} fill={`url(#juice-${id})`} stroke="#1c2340" strokeOpacity="0.35" />
      <path d={s.body} fill={`url(#shine-${id})`} />
      <rect x={lx} y={ly} width={lw} height={lh} fill="#f3ecdd" stroke="#8f6d22" strokeWidth="0.8" />
      <text x={lx + lw / 2} y={ly + lh / 2 + 4} textAnchor="middle" fontFamily="var(--font-display)" fontSize={short.length > 9 ? 7 : 9} fill="#1c2340">
        {short}
      </text>
    </svg>
  );
}

// Bottles (spec 3.7). When the catalogue describes the real bottle (`bottle:` in the perfume file:
// shape, glass, juice, cap and label colours, observed on the house's own page), it is drawn from that.
// Otherwise a generic silhouette by concentration, tinted by the main accords.
// Either way it's our own drawing: the house name in our type, no logos or brand artwork.
import { useId, type ReactElement } from "react";
import { tint } from "../lib/tints";
import type { BottleLook } from "../data/types";

const W = 120;
const BASE = 188; // bottom of the bottle

interface Props {
  house: string;
  name?: string;
  concentration: string;
  accords: { accord: string }[];
  look?: BottleLook | null;
  className?: string;
  title?: string;
}

// ------------------------------------------------------------------------------------------------
// Geometry for a described bottle
// ------------------------------------------------------------------------------------------------

const BODY: Record<BottleLook["body"], { w: number; h: number }> = {
  rectangle: { w: 66, h: 104 },
  tall: { w: 52, h: 118 },
  square: { w: 82, h: 88 },
  cylinder: { w: 50, h: 116 },
  round: { w: 88, h: 88 },
  oval: { w: 70, h: 100 },
  flask: { w: 74, h: 100 },
  faceted: { w: 76, h: 92 },
  pyramid: { w: 86, h: 96 },
  sculpted: { w: 72, h: 104 },
};

function bodyPath(look: BottleLook): { d: string; top: number; w: number; h: number; x: number } {
  const { w, h } = BODY[look.body];
  const x = (W - w) / 2;
  const y = BASE - h;
  const r = look.shoulders === "rounded" ? 14 : look.shoulders === "chamfered" ? 0 : 3;
  const c = look.shoulders === "chamfered" ? 10 : 0;
  const br = 4; // bottom corners
  const rectish = () =>
    c
      ? `M${x + c} ${y} h${w - 2 * c} l${c} ${c} v${h - c - br} q0 ${br} -${br} ${br} h-${w - 2 * br} q-${br} 0 -${br} -${br} v-${h - c - br} z`
      : `M${x + r} ${y} h${w - 2 * r} q${r} 0 ${r} ${r} v${h - r - br} q0 ${br} -${br} ${br} h-${w - 2 * br} q-${br} 0 -${br} -${br} v-${h - r - br} q0 -${r} ${r} -${r} z`;
  let d: string;
  switch (look.body) {
    case "cylinder":
      d = `M${x} ${y + 6} a${w / 2} 6 0 0 1 ${w} 0 v${h - 12} a${w / 2} 6 0 0 1 -${w} 0 z`;
      break;
    case "round":
      d = `M${x} ${y + h / 2} a${w / 2} ${h / 2} 0 1 1 ${w} 0 a${w / 2} ${h / 2} 0 1 1 -${w} 0 z`;
      break;
    case "oval":
      d = `M${x} ${y + h / 2} a${w / 2} ${h / 2} 0 1 1 ${w} 0 a${w / 2} ${h / 2} 0 1 1 -${w} 0 z`;
      break;
    case "flask":
      d = `M${x + 14} ${y} h${w - 28} q14 0 14 18 v${h - 40} q0 22 -22 22 h-${w - 44} q-22 0 -22 -22 v-${h - 40} q0 -18 14 -18 z`;
      break;
    case "faceted": {
      const k = 16;
      d = `M${x + k} ${y} h${w - 2 * k} l${k} ${k} v${h - 2 * k} l-${k} ${k} h-${w - 2 * k} l-${k} -${k} v-${h - 2 * k} z`;
      break;
    }
    case "pyramid":
      d = `M${x + w * 0.3} ${y} h${w * 0.4} l${w * 0.3} ${h} h-${w} z`;
      break;
    case "sculpted":
      d = `M${x + 16} ${y} h${w - 32} c18 6 20 26 10 44 c-8 14 8 30 4 46 q-3 14 -16 14 h-${w - 36} q-13 0 -16 -14 c-4 -16 12 -32 4 -46 c-10 -18 -8 -38 10 -44 z`;
      break;
    default:
      d = rectish();
  }
  return { d, top: y, w, h, x };
}

function capPath(look: BottleLook, top: number, bodyW: number): { d: string; neck: string; box: [number, number, number, number] } {
  const neckH = 7;
  const neckW = Math.min(22, bodyW * 0.32);
  const ny = top - neckH;
  const neck = `M${(W - neckW) / 2} ${ny} h${neckW} v${neckH + 2} h-${neckW} z`;
  const cx = W / 2;
  const by = ny; // cap sits on the neck
  let d: string;
  switch (look.cap) {
    case "block": {
      const w = Math.max(30, bodyW * 0.55), h = 30;
      d = `M${cx - w / 2} ${by - h} h${w} v${h} h-${w} z`;
      break;
    }
    case "flared": {
      const wt = Math.max(36, bodyW * 0.72), wb = Math.max(24, bodyW * 0.42), h = 40;
      d = `M${cx - wt / 2} ${by - h} h${wt} l-${(wt - wb) / 2} ${h} h-${wb} z`;
      break;
    }
    case "cylinder": {
      const w = 30, h = 28;
      d = `M${cx - w / 2} ${by - h + 3} a${w / 2} 3 0 0 1 ${w} 0 v${h - 3} h-${w} z`;
      break;
    }
    case "tall-cylinder": {
      const w = 22, h = 52;
      d = `M${cx - w / 2} ${by - h + 3} a${w / 2} 3 0 0 1 ${w} 0 v${h - 3} h-${w} z`;
      break;
    }
    case "dome": {
      const w = 40, h = 24;
      d = `M${cx - w / 2} ${by} v-6 a${w / 2} ${h - 6} 0 0 1 ${w} 0 v6 z`;
      break;
    }
    case "sphere":
      d = `M${cx - 18} ${by - 17} a18 18 0 1 1 36 0 a18 18 0 1 1 -36 0 z`;
      break;
    case "faceted": {
      const w = 36, h = 40;
      d = `M${cx} ${by - h} l${w / 2} ${h * 0.35} l-${w * 0.12} ${h * 0.65} h-${w * 0.76} l-${w * 0.12} -${h * 0.65} z`;
      break;
    }
    case "flat": {
      const w = Math.max(26, bodyW * 0.5), h = 12;
      d = `M${cx - w / 2} ${by - h} h${w} v${h} h-${w} z`;
      break;
    }
    case "sculpted":
      d = `M${cx - 14} ${by} c-10 -10 -12 -30 0 -40 c8 -7 20 -7 28 0 c12 10 10 30 0 40 z`;
      break;
  }
  const bw = { block: Math.max(30, bodyW * 0.55), flared: Math.max(36, bodyW * 0.72), cylinder: 30, "tall-cylinder": 22, dome: 40, sphere: 36, faceted: 36, flat: Math.max(26, bodyW * 0.5), sculpted: 28 }[look.cap];
  const bh = { block: 30, flared: 40, cylinder: 28, "tall-cylinder": 52, dome: 24, sphere: 36, faceted: 40, flat: 12, sculpted: 40 }[look.cap];
  return { d, neck, box: [cx - bw / 2, by - bh, bw, bh] };
}

const luminance = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => v / 255);
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};

// Fit a perfume name onto a label: wrap greedily, shrink the type until it fits.
function fitLines(text: string, maxW: number, maxLines: number, maxFont: number, minFont: number) {
  const words = text.split(/\s+/).filter(Boolean);
  for (let size = maxFont; size >= minFont - 0.01; size -= 0.4) {
    const cw = size * 0.56;
    const cap = Math.max(3, Math.floor(maxW / cw));
    const lines: string[] = [];
    let cur = "";
    let ok = true;
    for (const w of words) {
      if (w.length > cap) { ok = false; break; }
      if (!cur) cur = w;
      else if ((cur + " " + w).length <= cap) cur += " " + w;
      else { lines.push(cur); cur = w; }
    }
    if (cur) lines.push(cur);
    if (ok && lines.length <= maxLines) return { lines, size };
  }
  const size = minFont;
  const cap = Math.max(3, Math.floor(maxW / (size * 0.56)));
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if (!cur) cur = w;
    else if ((cur + " " + w).length <= cap) cur += " " + w;
    else { lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  const kept = lines.slice(0, maxLines).map((l) => (l.length > cap ? l.slice(0, cap - 1) + "…" : l));
  return { lines: kept, size };
}

const shade = (hex: string, amt: number) => {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(amt >= 0 ? v + (255 - v) * amt : v * (1 + amt))));
  const r = f((n >> 16) & 255), g = f((n >> 8) & 255), b = f(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
};

function DescribedBottle({ look, house, name, id }: { look: BottleLook; house: string; name?: string; id: string }) {
  const body = bodyPath(look);
  const cap = capPath(look, body.top, body.w);
  const label = look.label_colour ?? "#f3ecdd";
  const shortHouse = house.length > 18 ? house.split(" ").map((w) => w[0]).join("") : house;
  const juiceTop = body.top + body.h * 0.14;
  const large = look.label_size === "large";
  const lw = large ? body.w * 0.7 : body.w * 0.54;
  const lh = large ? body.h * 0.42 : body.h * 0.26;
  const ly = body.top + body.h * (large ? 0.3 : 0.4);
  const lx = (W - lw) / 2;
  const onLabel = luminance(label) > 0.5 ? "#1c2340" : "#f3ecdd";
  const surface = look.opaque ? look.glass : (look.juice ?? look.glass);
  const onGlass = luminance(surface) > 0.5 ? "#1c2340" : "#f3ecdd";
  const showName = (name ?? "").trim();
  const glassBase = shade(look.glass, look.opaque ? 0 : -0.12);
  const capLight = shade(look.cap_colour, 0.35);
  const capDark = shade(look.cap_colour, -0.35);
  const juice = look.juice;

  // Text blocks, by label kind
  let text: ReactElement | null = null;
  if (look.label === "plate") {
    const hs = 4.4;
    const f = fitLines(showName, lw - 6, 3, 8.6, 4.4);
    const blockH = hs + 3 + f.lines.length * (f.size * 1.18);
    let y = ly + (lh - blockH) / 2 + hs;
    text = (
      <g fill={onLabel} fontFamily="var(--font-display)" textAnchor="middle">
        <text x={W / 2} y={y} fontSize={hs} opacity="0.75" letterSpacing="0.3">{shortHouse}</text>
        {f.lines.map((l, i) => {
          const yy = (y += i === 0 ? 3 + f.size : f.size * 1.18);
          return <text key={i} x={W / 2} y={yy} fontSize={f.size}>{l}</text>;
        })}
      </g>
    );
  } else if (look.label === "band") {
    const f = fitLines(showName, body.w - 10, 2, 8, 4.6);
    const bh = 6 + f.lines.length * (f.size * 1.2) + 6;
    text = (
      <g fontFamily="var(--font-display)" textAnchor="middle">
        <rect x={body.x} y={ly} width={body.w} height={bh} fill={label} clipPath={`url(#body-${id})`} />
        <text x={W / 2} y={ly + 5} fontSize="3.8" fill={onLabel} opacity="0.75">{shortHouse}</text>
        {f.lines.map((l, i) => (
          <text key={i} x={W / 2} y={ly + 5 + (i + 1) * f.size * 1.2} fontSize={f.size} fill={onLabel}>{l}</text>
        ))}
      </g>
    );
  } else if (look.label === "printed") {
    const f = fitLines(showName, body.w - 14, 3, 8.6, 4.6);
    const y0 = ly + 4;
    text = (
      <g fontFamily="var(--font-display)" textAnchor="middle" fill={onGlass}>
        <text x={W / 2} y={y0} fontSize="4" opacity="0.8">{shortHouse}</text>
        {f.lines.map((l, i) => (
          <text key={i} x={W / 2} y={y0 + 3 + (i + 1) * f.size * 1.18} fontSize={f.size}>{l}</text>
        ))}
      </g>
    );
  }

  const tx = look.texture;
  const lineInk = luminance(surface) > 0.5 ? "#1c2340" : "#ffffff";
  let texture: ReactElement | null = null;
  if (tx === "fluted" || tx === "striped") {
    const step = tx === "fluted" ? 5 : 8;
    texture = (
      <g stroke={lineInk} strokeOpacity={tx === "fluted" ? 0.22 : 0.3} strokeWidth={tx === "fluted" ? 0.8 : 2.4}>
        {Array.from({ length: Math.floor(body.w / step) }, (_, i) => (
          <line key={i} x1={body.x + step / 2 + i * step} x2={body.x + step / 2 + i * step} y1={body.top + 4} y2={BASE - 3} />
        ))}
      </g>
    );
  } else if (tx === "ribbed") {
    texture = (
      <g stroke={lineInk} strokeOpacity="0.22" strokeWidth="0.8">
        {Array.from({ length: Math.floor(body.h / 6) }, (_, i) => (
          <line key={i} x1={body.x} x2={body.x + body.w} y1={body.top + 6 + i * 6} y2={body.top + 6 + i * 6} />
        ))}
      </g>
    );
  } else if (tx === "dotted") {
    texture = (
      <g fill={lineInk} fillOpacity="0.25">
        {Array.from({ length: Math.floor(body.h / 9) * Math.floor(body.w / 9) }, (_, i) => {
          const cols = Math.floor(body.w / 9);
          const r = Math.floor(i / cols), c = i % cols;
          return <circle key={i} cx={body.x + 5 + c * 9 + (r % 2) * 4} cy={body.top + 8 + r * 9} r="1.2" />;
        })}
      </g>
    );
  } else if (tx === "crackle") {
    texture = (
      <path d={`M${body.x + 6} ${body.top + 20} l14 10 l-6 14 l16 8 M${body.x + body.w - 8} ${body.top + 14} l-12 16 l8 12 l-10 14 M${body.x + 20} ${BASE - 30} l16 -6 l8 12 l18 -4`} fill="none" stroke={lineInk} strokeOpacity="0.28" strokeWidth="0.7" />
    );
  }
  const finish = look.cap_finish;
  const capGrain = finish === "wood" ? (
    <g clipPath={`url(#capclip-${id})`} stroke={shade(look.cap_colour, -0.4)} strokeOpacity="0.45" strokeWidth="0.6" fill="none">
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d={`M${W / 2 - 22 + i * 6} ${cap.box[1]} q3 ${cap.box[3] / 3} 0 ${cap.box[3] / 2} t1 ${cap.box[3] / 2}`} />
      ))}
    </g>
  ) : finish === "stone" ? (
    <g clipPath={`url(#capclip-${id})`} fill={shade(look.cap_colour, -0.45)} fillOpacity="0.4">
      {Array.from({ length: 14 }, (_, i) => (
        <circle key={i} cx={cap.box[0] + ((i * 37) % 100) / 100 * cap.box[2]} cy={cap.box[1] + ((i * 53) % 100) / 100 * cap.box[3]} r="0.7" />
      ))}
    </g>
  ) : null;
  const capGlow = finish === "gloss" || finish === "glass" ? 0.5 : finish === "metal" ? 0.4 : 0;
  const collarW = look.collar === "wide" ? body.w * 0.6 : look.collar === "ring" ? Math.min(30, body.w * 0.46) : 0;
  const collarCol = look.accent ?? (finish === "metal" ? "#c9bc9b" : shade(look.cap_colour, 0.15));
  const shape = look.label_shape ?? "rect";

  return (
    <>
      <defs>
        <clipPath id={`capclip-${id}`}><path d={cap.d} /></clipPath>
        <clipPath id={`body-${id}`}><path d={body.d} /></clipPath>
        <linearGradient id={`light-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.16" />
          <stop offset="0.12" stopColor="#fff" stopOpacity="0.42" />
          <stop offset="0.2" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="0.72" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.86" stopColor="#fff" stopOpacity="0.18" />
          <stop offset="1" stopColor="#000" stopOpacity="0.28" />
        </linearGradient>
        <linearGradient id={`juice-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={juice ? shade(juice, 0.12) : "#fff"} />
          <stop offset="1" stopColor={juice ? (look.juice_bottom ?? shade(juice, -0.18)) : "#fff"} />
        </linearGradient>
        <linearGradient id={`glass-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.25" stopColor={look.glass} />
          <stop offset="1" stopColor={look.glass_bottom ?? look.glass} />
        </linearGradient>
        <linearGradient id={`cap-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor={capDark} stopOpacity="0.55" />
          <stop offset="0.22" stopColor={capLight} stopOpacity="0.75" />
          <stop offset="0.5" stopColor={look.cap_colour} stopOpacity="0" />
          <stop offset="1" stopColor={capDark} stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <ellipse cx={W / 2} cy={BASE + 3} rx={body.w / 2 + 6} ry="4" fill="#1c2340" opacity="0.14" />
      <path d={cap.neck} fill={look.accent ?? "#c9bc9b"} />
      <path d={cap.neck} fill="#000" opacity="0.18" />
      {collarW > 0 && <rect x={(W - collarW) / 2} y={body.top - 4} width={collarW} height="6" rx="1.5" fill={collarCol} stroke="#1c2340" strokeOpacity="0.35" strokeWidth="0.6" />}
      <g clipPath={`url(#body-${id})`}>
        <path d={body.d} fill={look.glass_bottom ? `url(#glass-${id})` : look.glass} />
        {!look.opaque && juice && (
          <>
            <rect x={body.x} y={juiceTop} width={body.w} height={BASE - juiceTop} fill={`url(#juice-${id})`} opacity="0.92" />
            <rect x={body.x} y={juiceTop} width={body.w} height="1.6" fill="#fff" opacity="0.55" />
          </>
        )}
        {!look.opaque && <rect x={body.x} y={BASE - 9} width={body.w} height="9" fill={glassBase} opacity="0.35" />}
        {!look.opaque && <rect x={body.x} y={BASE - 9} width={body.w} height="1" fill="#fff" opacity="0.5" />}
        {texture}
        <path d={body.d} fill={`url(#light-${id})`} />
        <rect x={body.x + body.w * 0.78} y={body.top + 8} width="1.6" height={body.h * 0.55} rx="0.8" fill="#fff" opacity="0.28" />
      </g>
      {look.label === "plate" && shape === "rect" && (
        <rect x={lx} y={ly} width={lw} height={lh} fill={label} stroke="#1c2340" strokeOpacity="0.28" strokeWidth="0.6" />
      )}
      {look.label === "plate" && shape === "round" && (
        <ellipse cx={W / 2} cy={ly + lh / 2} rx={Math.min(lw, lh) / 2 + 3} ry={Math.min(lw, lh) / 2 + 3} fill={label} stroke="#1c2340" strokeOpacity="0.28" strokeWidth="0.6" />
      )}
      {look.label === "plate" && shape === "oval" && (
        <ellipse cx={W / 2} cy={ly + lh / 2} rx={lw / 2} ry={lh / 2} fill={label} stroke="#1c2340" strokeOpacity="0.28" strokeWidth="0.6" />
      )}
      {look.label === "plate" && shape === "arch" && (
        <path d={`M${lx} ${ly + lh} v-${lh * 0.7} a${lw / 2} ${lh * 0.3} 0 0 1 ${lw} 0 v${lh * 0.7} z`} fill={label} stroke="#1c2340" strokeOpacity="0.28" strokeWidth="0.6" />
      )}
      {text}
      <path d={body.d} fill="none" stroke="#1c2340" strokeOpacity="0.42" />
      <path d={cap.d} fill={look.cap_colour} stroke="#1c2340" strokeOpacity="0.32" />
      <path d={cap.d} fill={`url(#cap-${id})`} />
      {capGrain}
      {capGlow > 0 && <rect x={cap.box[0] + cap.box[2] * 0.2} y={cap.box[1] + 2} width="2" height={cap.box[3] - 4} rx="1" fill="#fff" opacity={capGlow} clipPath={`url(#capclip-${id})`} />}
      {finish === "matte" && <path d={cap.d} fill={look.cap_colour} opacity="0.35" />}
      {look.accent && look.cap !== "sphere" && look.cap !== "sculpted" && (
        <path d={cap.neck} fill="none" stroke={look.accent} strokeWidth="2" />
      )}
    </>
  );
}

// ------------------------------------------------------------------------------------------------
// Generic bottle, when the real one hasn't been described yet
// ------------------------------------------------------------------------------------------------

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
  /parfum$|^parfum|extrait|elixir|absolu|attar|intense$/i.test(concentration) && !/^eau de parfum$/i.test(concentration)
    ? SHAPES.facet!
    : /eau de parfum/i.test(concentration) ? SHAPES.square! : SHAPES.tall!;

function GenericBottle({ house, concentration, accords, id }: { house: string; concentration: string; accords: { accord: string }[]; id: string }) {
  const s = shapeFor(concentration);
  const a = tint(accords[0]?.accord);
  const b = tint(accords[1]?.accord ?? accords[0]?.accord);
  const [lx, ly, lw, lh] = s.label;
  const short = house.length > 14 ? house.split(" ").map((w) => w[0]).join("") : house;
  return (
    <>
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
    </>
  );
}

export function Bottle({ house, name, concentration, accords, look, className, title }: Props) {
  const id = useId().replace(/:/g, "");
  const label = title ?? (look ? `Drawing of the ${concentration} bottle by ${house}` : `Illustration of a ${concentration} bottle by ${house}`);
  return (
    <svg viewBox="0 0 120 200" className={className} {...(title === "" ? { "aria-hidden": true } : { role: "img", "aria-label": label })}>
      {look ? <DescribedBottle look={look} house={house} name={name} id={id} /> : <GenericBottle house={house} concentration={concentration} accords={accords} id={id} />}
    </svg>
  );
}

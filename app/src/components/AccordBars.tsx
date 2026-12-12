// Main accords as bars that grow to their length on entry (spec 3.4, 9).
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router";
import { tint } from "../lib/tints";

export function AccordBars({ accords, delay = 0 }: { accords: { accord: string; score: number; bar: number }[]; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <div>
      <ul className="space-y-2.5">
        {accords.map((a, i) => (
          <li key={a.accord} className="grid grid-cols-[6.5rem_1fr] items-center gap-3">
            <span className="text-base text-ink">{a.accord}</span>
            <span className="relative block h-3 border border-ink/20 bg-paper-shade/60" role="img" aria-label={`${a.accord}: ${Math.round(a.bar * 100)}% of the strongest accord`}>
              <motion.span
                className="absolute inset-y-0 left-0 block"
                style={{ background: tint(a.accord), originX: 0, width: `${Math.max(a.bar * 100, 4)}%` }}
                initial={reduce ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: delay + i * 0.07, duration: 0.6, ease: [0.25, 0.8, 0.3, 1] }}
              />
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-muted">
        Worked out from the notes by one public rule. <Link to="/how-it-works#accords" className="underline decoration-rule underline-offset-2 hover:text-ink">How it works</Link>
      </p>
    </div>
  );
}

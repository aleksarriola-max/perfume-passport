// Longevity and sillage as bands on our own scales (spec 3.5). No data shows an empty scale and
// "not reported yet": not measured, not weak.
import type { Claim } from "../data/types";
import { ClaimValue } from "./Cite";

export function Scale({ label, bands, claim, numbers }: { label: string; bands: readonly string[]; claim: Claim<string>; numbers: Map<string, number> }) {
  const at = claim.value ? bands.indexOf(claim.value) : -1;
  return (
    <div>
      <p className="field-label">{label}</p>
      <div className="mt-1.5 grid gap-0.5" style={{ gridTemplateColumns: `repeat(${bands.length}, 1fr)` }} role="img"
        aria-label={at >= 0 ? `${label}: ${claim.value}` : `${label}: not reported yet`}>
        {bands.map((b, i) => (
          <span key={b} className={`h-2.5 border border-ink/20 ${at >= 0 && i <= at ? "bg-gold" : "bg-paper-shade/60"}`} />
        ))}
      </div>
      <div className="mt-1 flex justify-between text-xs text-muted" aria-hidden>
        <span>{bands[0]}</span>
        <span>{bands[bands.length - 1]}</span>
      </div>
      <p className="mt-1 text-sm">
        <ClaimValue claim={claim} numbers={numbers} />
        {claim.status === "editorial" && claim.value && <span className="block text-xs text-muted">My own wear, not a measurement.</span>}
      </p>
    </div>
  );
}

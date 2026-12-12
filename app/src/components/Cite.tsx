// Status and source markers (spec 3.1). Every value shows where it came from, quietly.
import type { ReactNode } from "react";
import type { Claim, Source, Status } from "../data/types";

/** Footnote numbers for a passport's sources, in the order they're listed. */
export function sourceNumbers(sources: Record<string, Source>): Map<string, number> {
  return new Map(Object.keys(sources).map((k, i) => [k, i + 1]));
}

export function Refs({ keys, numbers }: { keys: string[]; numbers: Map<string, number> }) {
  const ns = [...new Set(keys.map((k) => numbers.get(k)).filter((n): n is number => !!n))].sort((a, b) => a - b);
  if (!ns.length) return null;
  return (
    <sup className="ml-0.5 text-[0.7em] text-gold">
      {ns.map((n, i) => (
        <span key={n}>
          {i > 0 && ","}
          <a href={`#source-${n}`} className="hover:underline" aria-label={`Source ${n}`}>{n}</a>
        </span>
      ))}
    </sup>
  );
}

const EMPTY: Partial<Record<Status, string>> = {
  not_verified: "Not verified",
  not_reported: "Not reported yet",
  not_credited: "Not credited",
};

export function StatusTag({ status }: { status: Status }) {
  if (status === "disputed") return <span className="ml-2 text-sm text-disputed">disputed</span>;
  if (status === "editorial") return <span className="ml-2 text-sm text-muted">my take</span>;
  return null;
}

/** A claim's value with its sources, status, and the other side of any dispute. */
export function ClaimValue<T>({
  claim,
  numbers,
  render,
}: {
  claim: Claim<T>;
  numbers: Map<string, number>;
  render?: (v: T) => ReactNode;
}) {
  const empty = EMPTY[claim.status];
  if (empty || claim.value === null || claim.value === undefined) {
    return <span className="text-muted italic">{empty ?? "Not verified"}</span>;
  }
  return (
    <span>
      {render ? render(claim.value) : String(claim.value)}
      <Refs keys={claim.sources} numbers={numbers} />
      <StatusTag status={claim.status} />
      {claim.status === "disputed" && claim.other && (
        <span className="mt-0.5 block text-sm text-muted">
          Other claim: {String(claim.other.value)}
          <Refs keys={claim.other.sources} numbers={numbers} />
        </span>
      )}
    </span>
  );
}

export function SourceList({ sources, numbers }: { sources: Record<string, Source>; numbers: Map<string, number> }) {
  const kindLabel: Record<Source["kind"], string> = {
    official: "the house", official_qa: "the house's own Q&A", press: "press", reference: "reference",
    book: "book", retailer: "retailer", editorial: "my own judgement",
  };
  return (
    <ol className="space-y-1.5 text-sm text-ink-soft">
      {Object.entries(sources).map(([k, s]) => (
        <li key={k} id={`source-${numbers.get(k)}`} className="grid grid-cols-[1.75rem_1fr] scroll-mt-24">
          <span className="text-gold">{numbers.get(k)}</span>
          <span>
            {s.url ? (
              <a href={s.url} rel="noopener noreferrer" target="_blank" className="underline decoration-rule underline-offset-2 hover:text-ink">
                {s.title}
              </a>
            ) : (
              s.title
            )}
            <span className="text-muted"> ({kindLabel[s.kind]}, read {s.accessed})</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

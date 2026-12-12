import { Link } from "react-router";

export function NotFound({ what = "page" }: { what?: "page" | "passport" }) {
  return (
    <div className="paper min-h-[60dvh] px-5 py-24">
      <div className="mx-auto max-w-xl">
        <h1 className="display text-3xl text-ink">{what === "passport" ? "There's no passport here" : "This page doesn't exist"}</h1>
        <p className="mt-4 text-lg text-ink">
          {what === "passport"
            ? "It may not have been verified yet, or the link may be wrong."
            : "The link may be mistyped or out of date."}
        </p>
        <Link to="/" className="mt-6 inline-block border border-ink px-4 py-2 text-ink hover:bg-ink hover:text-paper">
          Go to Discover
        </Link>
      </div>
    </div>
  );
}

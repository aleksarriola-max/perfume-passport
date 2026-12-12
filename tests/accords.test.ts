import { describe, expect, it } from "vitest";
import { dedupeNotes, mainAccords, rankAccords } from "../src/rules/accords.js";
import type { NoteAccord, PlacedNote } from "../src/rules/types.js";

const m = (note: string, accord: string, weight: 1 | 0.5): NoteAccord => ({ note, accord, weight });

// Draft mapping exactly as printed in spec 3.4 and 4.2.
const SPEC_MAPPING: NoteAccord[] = [
  m("bergamot", "citrus", 1), m("bergamot", "fresh", 0.5),
  m("lavender", "aromatic", 1), m("lavender", "floral", 0.5),
  m("cedar", "woody", 1),
  m("ambroxan", "amber", 1), m("ambroxan", "woody", 0.5),
  m("vanilla", "sweet", 1), m("vanilla", "amber", 0.5),
  m("pepper", "spicy", 1),
  m("sichuan pepper", "spicy", 1), m("sichuan pepper", "citrus", 0.5),
  m("labdanum", "amber", 1), m("labdanum", "leathery", 0.5),
];

const at = (layer: PlacedNote["layer"], ...notes: string[]) => notes.map((note) => ({ note, layer }));

// Spec 3.4 as amended by decision D-008 (ties go to the accord whose notes sit lower, base first).
describe("spec 3.4 worked example", () => {
  // top: bergamot; heart: lavender, cedar; base: ambroxan, vanilla
  const notes = [...at("top", "bergamot"), ...at("heart", "lavender", "cedar"), ...at("base", "ambroxan", "vanilla")];

  it("scores every accord as printed", () => {
    const scores = Object.fromEntries(rankAccords(notes, SPEC_MAPPING).map((a) => [a.accord, a.score]));
    expect(scores).toEqual({ woody: 1.5, amber: 1.5, citrus: 1, aromatic: 1, sweet: 1, fresh: 0.5, floral: 0.5 });
  });

  it("selects amber, woody, sweet, aromatic, citrus in that order", () => {
    // woody and amber tie at 1.5 and both reach the base with two notes -> alphabetical.
    // citrus, aromatic, sweet tie at 1; their notes sit in top, heart, base -> base first.
    expect(mainAccords(notes, SPEC_MAPPING).map((a) => a.accord)).toEqual([
      "amber", "woody", "sweet", "aromatic", "citrus",
    ]);
  });

  it("draws bars at 100%, 100% and 67%", () => {
    const bars = mainAccords(notes, SPEC_MAPPING).map((a) => Math.round(a.bar * 100));
    expect(bars).toEqual([100, 100, 67, 67, 67]);
  });
});

describe("spec 4.2 worked example (fresh spicy passport)", () => {
  const notes = [
    ...at("top", "bergamot", "pepper"),
    ...at("heart", "lavender", "sichuan pepper"),
    ...at("base", "ambroxan", "cedar", "labdanum"),
  ];

  it("scores amber 2, spicy 2, woody 1.5, citrus 1.5, aromatic 1", () => {
    const top5 = rankAccords(notes, SPEC_MAPPING).slice(0, 5).map((a) => [a.accord, a.score]);
    expect(top5).toEqual([["amber", 2], ["spicy", 2], ["woody", 1.5], ["citrus", 1.5], ["aromatic", 1]]);
  });

  it("selects amber, spicy, woody, citrus, aromatic", () => {
    expect(mainAccords(notes, SPEC_MAPPING).map((a) => a.accord)).toEqual([
      "amber", "spicy", "woody", "citrus", "aromatic",
    ]);
  });
});

describe("rule edges", () => {
  it("counts a note listed in two layers once, at its highest layer", () => {
    const d = dedupeNotes([...at("base", "vanilla"), ...at("heart", "vanilla")]);
    expect(d).toEqual([{ note: "vanilla", layer: "heart" }]);
    const s = rankAccords([...at("heart", "vanilla"), ...at("base", "vanilla")], SPEC_MAPPING);
    expect(s.find((a) => a.accord === "sweet")?.score).toBe(1);
  });

  it("keeps the top three even when fewer than three score 1 or more", () => {
    // bergamot -> citrus 1, fresh .5 ; lavender -> aromatic 1, floral .5 : only two accords reach 1
    const r = mainAccords([...at("top", "bergamot", "lavender")], SPEC_MAPPING).map((a) => a.accord);
    expect(r).toHaveLength(3);
    // both top notes, one note each -> alphabetical
    expect(r.slice(0, 2)).toEqual(["aromatic", "citrus"]);
  });

  it("drops accords under 1 when at least three reach 1", () => {
    const r = mainAccords([...at("unlayered", "bergamot", "lavender", "cedar")], SPEC_MAPPING);
    expect(r.map((a) => a.accord)).toEqual(["aromatic", "citrus", "woody"]);
  });

  it("treats an unlayered list as one level, so ties fall to note count then name", () => {
    const r = rankAccords([...at("unlayered", "cedar", "pepper")], SPEC_MAPPING).map((a) => a.accord);
    expect(r).toEqual(["spicy", "woody"]);
  });

  it("refuses a note with no mapping instead of guessing", () => {
    expect(() => rankAccords([...at("top", "unobtainium")], SPEC_MAPPING)).toThrow(/No accord mapping/);
  });
});

import { describe, expect, it } from "vitest";
import {
  passes, reasonText, scorePair, similarPerfumes, noteCounts, type SimilarityInput,
} from "../src/rules/similarity.js";

// Spec 4.2: the fresh spicy format example and its two comparison perfumes.
const freshSpicy: SimilarityInput = {
  id: "fresh-spicy", house: "Example", name: "Fresh Spicy",
  accords: ["amber", "spicy", "woody", "citrus", "aromatic"],
  notes: ["bergamot", "pepper", "lavender", "sichuan pepper", "ambroxan", "cedar", "labdanum"],
};
const secondWoody: SimilarityInput = {
  id: "second-woody", house: "Example", name: "Second Woody",
  accords: ["amber", "woody", "aromatic", "musky"], // 3 shared with freshSpicy
  notes: ["bergamot", "lavender", "ambroxan", "cedar", "musk"],
};
const floral: SimilarityInput = {
  id: "floral", house: "Example", name: "Floral",
  accords: ["floral", "aromatic", "powdery"],
  notes: ["lavender", "rose", "iris"],
};

describe("spec 4.2 similarity check", () => {
  const counts = noteCounts([freshSpicy, secondWoody, floral]);

  it("scores the second fresh woody perfume 3 x 2 + 4 = 10 and shows it (passes 8 / 3 accords)", () => {
    const s = scorePair(freshSpicy, secondWoody, counts);
    expect(s.sharedAccords).toHaveLength(3);
    expect(s.sharedNotes).toHaveLength(4);
    expect(s.score).toBe(10);
    expect(passes(s)).toBe(true);
  });

  it("scores the floral perfume 1 x 2 + 1 = 3 and does not show it", () => {
    const s = scorePair(freshSpicy, floral, counts);
    expect(s.score).toBe(3);
    expect(passes(s)).toBe(false);
  });

  it("writes the reason in words the user can check", () => {
    const s = scorePair(freshSpicy, secondWoody, counts);
    expect(s.reason).toBe(
      "Shares 3 of 5 accords (amber, woody, aromatic) and 4 notes (bergamot, lavender, ambroxan, cedar).",
    );
  });

  it("returns only the passing match", () => {
    expect(similarPerfumes(freshSpicy, [freshSpicy, secondWoody, floral]).map((m) => m.id)).toEqual(["second-woody"]);
  });
});

describe("threshold and ranking", () => {
  const base = (id: string, accords: string[], notes: string[], house = "H"): SimilarityInput =>
    ({ id, house, name: id, accords, notes });

  it("needs at least three shared accords even when the score reaches the minimum", () => {
    const self = base("self", ["woody", "amber", "citrus"], ["a", "b", "c", "d", "e", "f"]);
    const twoAccords = base("x", ["woody", "amber"], ["a", "b", "c", "d", "e", "f"]); // 4 + 6 = 10, two accords
    expect(similarPerfumes(self, [self, twoAccords])).toEqual([]);
  });

  it("breaks a score tie in favour of the rarer shared note", () => {
    const self = base("self", ["woody", "amber", "musky"], ["bergamot", "birch", "x"]);
    const common = base("common", ["woody", "amber", "musky"], ["bergamot", "x"]);   // 6 + 2 = 8, shares bergamot, x
    const rare = base("rare", ["woody", "amber", "musky"], ["birch", "x"]);          // 6 + 2 = 8, shares birch, x
    const filler1 = base("f1", ["floral"], ["bergamot"]);
    const filler2 = base("f2", ["floral"], ["bergamot"]);
    const order = similarPerfumes(self, [self, common, rare, filler1, filler2]).map((m) => m.id);
    expect(order).toEqual(["rare", "common"]);
  });

  it("caps the list at five", () => {
    const self = base("self", ["woody", "amber", "musky"], ["a", "b"]);
    const others = Array.from({ length: 8 }, (_, i) => base(`p${i}`, ["woody", "amber", "musky"], ["a", "b"]));
    expect(similarPerfumes(self, [self, ...others])).toHaveLength(5);
  });

  it("returns nothing for a perfume unlike anything else", () => {
    const self = base("self", ["smoky", "leathery", "musky"], ["birch"]);
    expect(similarPerfumes(self, [self, base("o", ["floral"], ["rose"])])).toEqual([]);
  });

  it("says 'note' for one shared note", () => {
    expect(reasonText(4, ["woody", "amber"], ["cedar"])).toBe("Shares 2 of 4 accords (woody, amber) and 1 note (cedar).");
  });
});

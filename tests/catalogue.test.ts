import { describe, expect, it } from "vitest";
import { readCatalogue, type Catalogue } from "../src/catalogue/read.js";
import { meetsBar, validate } from "../src/catalogue/validate.js";
import { computeAll } from "../src/catalogue/compute.js";
import type { Perfume } from "../src/catalogue/schema.js";

const real = readCatalogue("catalogue");

/** A deep copy of the real catalogue with one perfume changed. */
function withPerfume(id: string, change: (p: Perfume) => void): Catalogue {
  const c: Catalogue = structuredClone(real.catalogue);
  const p = c.perfumes.find((x) => x.id === id)!;
  change(p);
  return c;
}
const errorsOf = (c: Catalogue) => validate(c).errors.join("\n");

describe("the pilot catalogue", () => {
  it("reads without shape errors", () => expect(real.errors).toEqual([]));
  it("validates with zero errors", () => expect(validate(real.catalogue).errors).toEqual([]));
  it("has 9 live passports and Cool Water as a draft", () => {
    const drafts = real.catalogue.perfumes.filter((p) => !p.live).map((p) => p.id);
    expect(real.catalogue.perfumes.filter((p) => p.live)).toHaveLength(9);
    expect(drafts).toEqual(["davidoff-cool-water-edt"]);
  });
});

describe("the verification bar (spec 6)", () => {
  const src = {
    off: { kind: "official", title: "House", url: "https://house.example/p", accessed: "2026-12-12" },
    qa: { kind: "official_qa", title: "House Q&A", url: "https://house.example/p", accessed: "2026-12-12" },
    p1: { kind: "press", title: "Mag A", url: "https://a.example/x", accessed: "2026-12-12" },
    p2: { kind: "press", title: "Mag B", url: "https://www.b.example/y", accessed: "2026-12-12" },
    p1b: { kind: "press", title: "Mag A again", url: "https://a.example/z", accessed: "2026-12-12" },
    r1: { kind: "retailer", title: "Shop 1", url: "https://shop1.example", accessed: "2026-12-12" },
    r2: { kind: "retailer", title: "Shop 2", url: "https://shop2.example", accessed: "2026-12-12" },
  } as const;
  it("accepts one official source", () => expect(meetsBar(["off"], src)).toBe(true));
  it("accepts a staff answer on the house's own page (decision D-003)", () => expect(meetsBar(["qa"], src)).toBe(true));
  it("accepts two independent press sources", () => expect(meetsBar(["p1", "p2"], src)).toBe(true));
  it("rejects two articles from the same site", () => expect(meetsBar(["p1", "p1b"], src)).toBe(false));
  it("rejects retailers, however many agree", () => expect(meetsBar(["r1", "r2"], src)).toBe(false));
  it("rejects one press source plus a retailer", () => expect(meetsBar(["p1", "r1"], src)).toBe(false));
});

describe("the validator rejects rule breaks", () => {
  it("a note not in the vocabulary", () => {
    const c = withPerfume("dior-sauvage-edt", (p) => p.notes.unlayered!.push({ note: "unicorn tears", status: "verified", sources: ["dior_sauvage_edt"] }));
    expect(errorsOf(c)).toMatch(/note "unicorn tears" is not in the vocabulary/);
  });

  it("a tag not in the fixed list", () => {
    const c = withPerfume("dior-sauvage-edt", (p) => { p.tags.value = ["fresh", "sexy"]; });
    expect(errorsOf(c)).toMatch(/tags "sexy" is not in the tags list/);
  });

  it("an accord in the mapping that is not in the accord list", () => {
    const c: Catalogue = structuredClone(real.catalogue);
    c.notes["cedar"]!.primary = "pencil";
    expect(errorsOf(c)).toMatch(/primary accord "pencil" is not in the accord list/);
  });

  it("a verified field backed only by retailers", () => {
    const c = withPerfume("ysl-libre-edp", (p) => {
      p.sources["shop"] = { kind: "retailer", title: "Shop", url: "https://shop.example", accessed: "2026-12-12" };
      p.launch_year.sources = ["shop"];
    });
    expect(errorsOf(c)).toMatch(/launch_year: "verified" needs one official source or two independent sources/);
  });

  it("a verified field with no sources", () => {
    const c = withPerfume("ysl-libre-edp", (p) => { p.perfumer.sources = []; });
    expect(errorsOf(c)).toMatch(/perfumer: "verified" needs/);
  });

  it("a source key that is not defined", () => {
    const c = withPerfume("ysl-libre-edp", (p) => { p.perfumer.sources = ["nowhere"]; });
    expect(errorsOf(c)).toMatch(/source "nowhere" is not defined/);
  });

  it("a disputed field without the other claim", () => {
    const c = withPerfume("creed-aventus-edp", (p) => { delete p.perfumer.other; });
    expect(errorsOf(c)).toMatch(/"disputed" must name the other claim/);
  });

  it("a guess passed off as not_verified", () => {
    const c = withPerfume("ysl-libre-edp", (p) => { p.launch_year = { value: 2019, status: "not_verified" }; });
    expect(errorsOf(c)).toMatch(/"not_verified" must not carry a value/);
  });

  it("an opinion field claiming to be verified", () => {
    const c = withPerfume("ysl-libre-edp", (p) => { p.seasons.status = "verified"; });
    expect(errorsOf(c)).toMatch(/seasons: status "verified" is not allowed/);
  });

  it("a longevity value that is not one of the bands", () => {
    const c = withPerfume("ysl-libre-edp", (p) => { p.longevity = { value: "forever", status: "editorial" }; });
    expect(errorsOf(c)).toMatch(/longevity "forever" is not a band/);
  });

  it("a live passport that fails spec 5.1", () => {
    const c = withPerfume("davidoff-cool-water-edt", (p) => { p.live = true; });
    expect(errorsOf(c)).toMatch(/live, but fails spec 5.1: only 3 verified notes/);
  });

  it("two passports with the same house, name and concentration", () => {
    const c: Catalogue = structuredClone(real.catalogue);
    const dup = structuredClone(c.perfumes.find((p) => p.id === "ysl-libre-edp")!);
    dup.id = "ysl-libre-edp-copy";
    c.perfumes.push(dup);
    c.fileOf[dup.id] = dup.id;
    expect(errorsOf(c)).toMatch(/already has this house \+ name \+ concentration/);
  });

  it("a layered passport that also carries an unlayered list", () => {
    const c = withPerfume("creed-aventus-edp", (p) => { p.notes.unlayered = [{ note: "musk", status: "verified", sources: ["creed_aventus"] }]; });
    expect(errorsOf(c)).toMatch(/a layered passport must not have an unlayered list/);
  });
});

describe("spec 3.4 sanity check on real perfumes", () => {
  const { accords, similar } = computeAll(real.catalogue);
  const names = (id: string) => accords.get(id)!.map((a) => a.accord);

  // Spec 4.3: any honest description of Aventus includes fruity and smoky.
  // KNOWN FAILURE, open decision D-008: birch is Aventus's only smoky note and sits in the base, so
  // the top-first tie-break drops smoky behind four accords from top/heart notes. Not fixable by
  // mapping. When D-008 is decided and the rule changes, this test turns red: remove `.fails`.
  it.fails("Aventus includes fruity and smoky", () => {
    expect(names("creed-aventus-edp")).toEqual(expect.arrayContaining(["fruity", "smoky"]));
  });

  // KNOWN FAILURE, open decision D-009: Aventus and Shalimar pass the threshold on two common accords
  // (citrus, floral) and two common notes (bergamot, jasmine).
  it.fails("Aventus is not shown as similar to Shalimar", () => {
    expect(similar.get("creed-aventus-edp")!.map((m) => m.id)).not.toContain("guerlain-shalimar-edp");
  });

  it("Terre d'Hermès reads citrus, fresh, spicy, woody", () => {
    expect(names("hermes-terre-d-hermes-edt")).toEqual(["citrus", "fresh", "spicy", "woody"]);
  });

  it("Baccarat Rouge 540 reads amber and floral first", () => {
    expect(names("mfk-baccarat-rouge-540-edp").slice(0, 2)).toEqual(["amber", "floral"]);
  });
});

import { describe, expect, it } from "vitest";
import data from "./catalogue.local.json";
import type { Passport } from "./types";
import { buildIndex, closestTerm, normalize, search } from "./search";
import { applyFilters, EMPTY_FILTERS, filterToLoosen, visibleFilters } from "./filters";

const passports = (data as unknown as { passports: Passport[] }).passports;
const index = buildIndex(passports);
const ids = (q: string) => search(index, q).map((h) => h.passport.id);

describe("search (spec 4)", () => {
  it("ignores accents and case", () => {
    expect(normalize("Hermès LANCÔME")).toBe("hermes lancome");
    expect(ids("hermes")).toContain("hermes-terre-d-hermes-edt");
    expect(ids("lancome")).toContain("lancome-la-vie-est-belle-edp");
  });
  it("tolerates small typos", () => {
    expect(ids("aventis")).toContain("creed-aventus-edp");
    expect(ids("vanila").length).toBeGreaterThan(5);
  });
  it("finds perfumes by note and says which note matched", () => {
    const hit = search(index, "birch").find((h) => h.passport.id === "creed-aventus-edp");
    expect(hit?.matchedNotes).toContain("birch");
  });
  it("ranks a name match above a note match", () => {
    expect(ids("sauvage")[0]).toMatch(/^dior-sauvage/);
  });
  it("returns nothing for gibberish, and suggests the closest term for near misses", () => {
    expect(ids("zzqxv")).toEqual([]);
    expect(closestTerm(index, "bergamt")).toBe("bergamot");
  });
});

describe("filters (spec 3.5, 8.1)", () => {
  it("narrows across filters and widens within one", () => {
    const winter = applyFilters(passports, { ...EMPTY_FILTERS, season: ["winter"] });
    const winterOrSummer = applyFilters(passports, { ...EMPTY_FILTERS, season: ["winter", "summer"] });
    const winterWoody = applyFilters(passports, { ...EMPTY_FILTERS, season: ["winter"], accord: ["woody"] });
    expect(winterOrSummer.length).toBeGreaterThan(winter.length);
    expect(winterWoody.length).toBeLessThan(winter.length);
  });
  it("hides longevity and sillage until 60% of passports have data", () => {
    expect(visibleFilters(passports)).toEqual(["family", "accord", "season", "occasion"]);
  });
  it("names the filter to loosen when nothing matches", () => {
    const f = { ...EMPTY_FILTERS, family: ["Leather"], accord: ["aquatic"] };
    expect(applyFilters(passports, f)).toEqual([]);
    expect(filterToLoosen(passports, f)?.count).toBeGreaterThan(0);
  });
});

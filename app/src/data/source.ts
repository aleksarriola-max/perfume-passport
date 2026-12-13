// Where passports come from. Default: the export of the catalogue files, rebuilt from the YAML on
// every deploy (Cloudflare Pages runs export:local before the build), so it can't drift from the repo.
// VITE_DATA_SOURCE=supabase reads the Supabase `passports` view instead.
// If the database can't be reached, the app says so; it never shows an empty or stale catalogue.
import type { Passport } from "./types";
import { supabase } from "../lib/supabase";

export type DataSource = "local" | "supabase";
export const DATA_SOURCE: DataSource = import.meta.env.VITE_DATA_SOURCE === "supabase" ? "supabase" : "local";

export class CatalogueError extends Error {
  constructor(message: string, readonly kind: "config" | "network") {
    super(message);
  }
}

export async function loadPassports(): Promise<Passport[]> {
  if (DATA_SOURCE === "local") {
    const mod = await import("./catalogue.local.json");
    return (mod.default as unknown as { passports: Passport[] }).passports;
  }
  if (!supabase) {
    throw new CatalogueError("The catalogue isn't connected to its database yet.", "config");
  }
  const { data, error } = await supabase.from("passports").select("data").order("id");
  if (error) throw new CatalogueError(`The catalogue database didn't answer (${error.message}).`, "network");
  return (data ?? []).map((r: { data: Passport }) => r.data);
}

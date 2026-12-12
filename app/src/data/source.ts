// Where passports come from. Production: the Supabase `passports` view, nothing else.
// Development: a local export of the catalogue files, only when VITE_DATA_SOURCE=local.
// If the database can't be reached, the app says so; it never shows an empty or stale catalogue.
import type { Passport } from "./types";
import { supabase } from "../lib/supabase";

export type DataSource = "local" | "supabase";
export const DATA_SOURCE: DataSource = import.meta.env.VITE_DATA_SOURCE === "local" ? "local" : "supabase";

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

import { queryOptions } from "@tanstack/react-query";
import { readWebsite, readAdmin } from "./content.functions";
import { catalog, type Kind, type Product } from "./catalog";
import { contentDefaults } from "./content-defaults";
import { contentSchemas, productSchema } from "./content-schema";
import type { Json } from "@/integrations/supabase/types";

export const websiteQuery = queryOptions({ queryKey: ["website-content"], queryFn: () => readWebsite(), staleTime: 30_000, refetchOnWindowFocus: false });
export const adminQuery = queryOptions({ queryKey: ["admin-content"], queryFn: () => readAdmin(), staleTime: 0 });
export type ProductRow = { id: string; kind: string; payload: Json; published: boolean; sort_order: number };
export function resolveProduct(row: ProductRow): Product | null {
  const kind = row.kind as Kind;
  const base = catalog[kind]?.find((p) => p.id === row.id);
  const payload = row.payload && typeof row.payload === "object" && !Array.isArray(row.payload) ? row.payload : {};
  const r = productSchema.safeParse({ ...base, ...payload, id: row.id, kind: row.kind });
  return r.success ? r.data : null;
}
export function productsFromRows(rows: ProductRow[], kind: Kind) {
  return rows.filter((r) => r.kind === kind).map(resolveProduct).filter((p): p is Product => p !== null);
}
export function resolveContent(rows: {id:string;payload:Json}[]) {
  const payload = (id: string) => rows.find((r) => r.id === id)?.payload;
  const branches = contentSchemas.branches.safeParse(payload("branches"));
  const hero = contentSchemas.hero.safeParse(payload("hero"));
  const gallery = contentSchemas.gallery.safeParse(payload("gallery"));
  const profile = contentSchemas.profile.safeParse(payload("profile"));
  return { profile: profile.success ? profile.data : contentDefaults.profile, branches: branches.success ? branches.data : contentDefaults.branches, hero: hero.success ? hero.data : contentDefaults.hero, gallery: gallery.success ? gallery.data : contentDefaults.gallery };
}

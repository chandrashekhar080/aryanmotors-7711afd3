import { createMiddleware, createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database, Json } from "@/integrations/supabase/types";
import { productSchema, contentSchemas, testimonialSchema } from "./content-schema";

const requireAdmin = createMiddleware({ type: "function" }).middleware([requireSupabaseAuth]).server(async ({ context, next }) => {
  const role = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
  if (role.error || !role.data) throw new Error("Admin access needed");
  return next();
});

export const readWebsite = createServerFn({ method: "GET" }).handler(async () => {
  const url = process.env["SUPABASE_URL"] ?? import.meta.env["VITE_SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"] ?? import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
  const db = createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, init) => { const headers = new Headers(init?.headers); if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization"); headers.set("apikey", key); return fetch(input, { ...init, headers }); } },
  });
  const [products, content, testimonials] = await Promise.all([
    db.from("products").select("id,kind,payload,published,sort_order").eq("published", true).order("sort_order").limit(500),
    db.from("website_content").select("id,payload").limit(20),
    db.from("testimonials").select("id,name,place,product,message,rating,photo_url,published").eq("published", true).order("created_at", { ascending: false }).limit(30),
  ]);
  if (products.error || content.error || testimonials.error) throw new Error("Website content could not load");
  return { products: products.data, content: content.data, testimonials: testimonials.data };
});

export const readAdmin = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const role = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
  if (role.error || !role.data) throw new Error("Admin access needed");
  const [products, content, testimonials] = await Promise.all([
    context.supabase.from("products").select("id,kind,payload,published,sort_order").order("sort_order").limit(500),
    context.supabase.from("website_content").select("id,payload").limit(20),
    context.supabase.from("testimonials").select("id,name,place,product,message,rating,photo_url,published").order("created_at", { ascending: false }).limit(100),
  ]);
  if (products.error || content.error || testimonials.error) throw new Error("Content could not load");
  return { products: products.data, content: content.data, testimonials: testimonials.data };
});
export const saveProduct = createServerFn({ method: "POST" }).middleware([requireAdmin])
  .inputValidator((input) => z.object({ product: productSchema, published: z.boolean(), sortOrder: z.number().int().min(0).max(10000) }).parse(input))
  .handler(async ({ data, context }) => {
    const r = await context.supabase.from("products").upsert({ id: data.product.id, kind: data.product.kind, payload: data.product as unknown as NonNullable<Json>, published: data.published, sort_order: data.sortOrder, updated_at: new Date().toISOString() });
    if (r.error) throw new Error(r.error.message);
    return { ok: true };
  });
export const removeProduct = createServerFn({ method: "POST" }).middleware([requireAdmin])
  .inputValidator((input) => z.object({ id: z.string().max(80) }).parse(input))
  .handler(async ({ data, context }) => { const r = await context.supabase.from("products").delete().eq("id", data.id); if(r.error) throw new Error(r.error.message); return {ok:true}; });
export const saveContent = createServerFn({ method: "POST" }).middleware([requireAdmin])
  .inputValidator((input) => { const d = z.object({ id: z.enum(["branches","hero","gallery","profile"]), payload: z.unknown() }).parse(input); return { id: d.id, payload: contentSchemas[d.id].parse(d.payload) }; })
  .handler(async ({ data, context }) => { const r = await context.supabase.from("website_content").upsert({ id: data.id, payload: data.payload as unknown as NonNullable<Json>, updated_at: new Date().toISOString() }); if(r.error) throw new Error(r.error.message); return {ok:true}; });
export const saveTestimonial = createServerFn({ method: "POST" }).middleware([requireAdmin])
  .inputValidator((input) => z.object({ id: z.string().uuid().optional(), testimonial: testimonialSchema }).parse(input))
  .handler(async ({ data, context }) => { const r = data.id ? await context.supabase.from("testimonials").update(data.testimonial).eq("id",data.id) : await context.supabase.from("testimonials").insert(data.testimonial); if(r.error) throw new Error(r.error.message); return {ok:true}; });
export const removeTestimonial = createServerFn({ method: "POST" }).middleware([requireAdmin])
  .inputValidator((input) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => { const r = await context.supabase.from("testimonials").delete().eq("id",data.id); if(r.error) throw new Error(r.error.message); return {ok:true}; });

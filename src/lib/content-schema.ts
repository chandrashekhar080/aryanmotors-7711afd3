import { z } from "zod";

export const mediaSchema = z.string().max(2000).refine((v) => v === "" || v.startsWith("/__l5e/") || v.startsWith("/img/") || /^https:\/\//.test(v), "Use an HTTPS photo URL or uploaded image");
export const kindSchema = z.enum(["tractor", "implement", "part", "service", "finance"]);
export const productSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/).max(80), kind: kindSchema,
  name: z.string().trim().min(1).max(150), category: z.string().trim().max(100), badge: z.string().max(80),
  price: z.number().finite().nonnegative().nullable(), mrp: z.number().finite().nonnegative().nullable(),
  images: z.array(mediaSchema).min(1).max(20), summary: z.string().max(2000),
  specs: z.array(z.tuple([z.string().max(100), z.string().max(500)])).max(50),
  features: z.array(z.string().max(500)).max(30), warranty: z.string().max(1500), serviceIntervals: z.array(z.string().max(500)).max(20),
});
const person = z.object({ name: z.string().max(120), post: z.string().max(100), phone: z.string().regex(/^[0-9+\s-]*$/).max(25) });
export const branchesSchema = z.object({ firms: z.array(z.object({ name: z.string().min(1).max(150), tagline: z.string().max(300), branches: z.array(z.object({ city: z.string().min(1).max(100), address: z.string().max(500), mapQuery: z.string().max(500), manager: person, staff: z.array(person).max(30), image: mediaSchema, hours: z.string().max(200).default(""), phone: z.string().max(25).default(""), alternatePhone: z.string().max(25).default(""), rating: z.string().max(100).default("") })).max(30) })).max(15) });
export const heroSchema = z.object({ slides: z.array(z.object({ eyebrow: z.string().max(100), title: z.string().min(1).max(150), src: mediaSchema })).min(1).max(10) });
export const gallerySchema = z.object({ posts: z.array(z.object({ src: mediaSchema, reel: z.boolean(), link: z.string().url().refine((s) => s.startsWith("https://www.instagram.com/"), "Use an Instagram post or reel URL") })).max(40) });
export const contentSchemas = { branches: branchesSchema, hero: heroSchema, gallery: gallerySchema };
export const testimonialSchema = z.object({ name: z.string().trim().min(1).max(80), place: z.string().max(80), product: z.string().max(100), message: z.string().trim().min(1).max(600), rating: z.number().int().min(1).max(5), photo_url: mediaSchema, published: z.boolean() });

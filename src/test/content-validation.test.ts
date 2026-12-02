import { expect, it } from "vitest";
import { productSchema } from "@/lib/content-schema";
import { catalog } from "@/lib/catalog";
import { firms } from "@/lib/branches";
import { waLink } from "@/lib/whatsapp";

it("allows demo products to be replaced with admin-managed values", () => {
  const first = catalog.tractor[0];
  expect(productSchema.safeParse({ ...first, price: 600000, name: "John Deere Demo" }).success).toBe(true);
  expect(productSchema.safeParse({ ...first, price: -600000 }).success).toBe(false);
});
it("uses the supplied Khandwa address and contact", () => {
  const b = firms[0]?.branches.find((b) => b.city === "Khandwa");
  expect(b?.address).toBe("Khandwa Rd, Sanjay Nagar, Khandwa, Madhya Pradesh 450001");
  expect(b?.phone).toBe("+91 88179 69140");
});
it("uses the supplied Punasa opening hours", () => {
  expect(firms[0]?.branches.find((b) => b.city === "Punasa")?.hours).toBe("Monday–Sunday · 9:00 AM–7:30 PM");
});
it("sends customer-initiated booking requests to the supplied WhatsApp number", () => {
  expect(waLink("Booking ₹80000")).toBe("https://wa.me/919977768488?text=Booking%20%E2%82%B980000");
});

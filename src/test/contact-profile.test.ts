import { expect, it } from "vitest";
import { contactLinks, paymentQrValue } from "@/lib/contact-links";
import { defaultProfile } from "@/lib/content-defaults";
import { profileSchema, mediaSchema } from "@/lib/content-schema";
it("keeps payment destinations empty until the owner adds a real QR later", () => {
  expect(defaultProfile.payments).toEqual([]);
});
it("uses the supplied phone, email and WhatsApp destinations", () => {
  expect(contactLinks(defaultProfile)).toEqual({ call: "tel:+918817969140", email: "mailto:adminaryanmotors@gmail.com", whatsapp: "https://wa.me/919977768488" });
});
it("encodes the administrator payment name and UPI ID in a payment QR", () => {
  expect(paymentQrValue("test@bank", "Test & Co")).toBe("upi://pay?pa=test%40bank&pn=Test%20%26%20Co");
});
it("accepts uploaded images and videos and a labelled payment QR in the dynamic profile", () => {
  const profile = { ...defaultProfile, payments: [{ label: "Aryan Motors", upi: "", qr: "/api/public/media/payment.png" }], videos: [{ title: "Tractor", src: "/api/public/media/tractor.mp4" }] };
  expect(profileSchema.parse(profile).payments[0]?.label).toBe("Aryan Motors");
  expect(profileSchema.parse(profile).videos[0]?.src).toBe("/api/public/media/tractor.mp4");
  expect(mediaSchema.safeParse("javascript:alert(1)").success).toBe(false);
});

export function contactLinks(profile: { phone: string; email: string; whatsapp: string }) {
  return {
    call: profile.phone ? `tel:${profile.phone.replace(/[\s-]/g, "")}` : "",
    email: profile.email ? `mailto:${profile.email}` : "",
    whatsapp: profile.whatsapp ? `https://wa.me/${profile.whatsapp}` : "",
  };
}
export function paymentQrValue(upi: string, name: string) {
  return `upi://pay?pa=${encodeURIComponent(upi)}&pn=${encodeURIComponent(name)}`;
}

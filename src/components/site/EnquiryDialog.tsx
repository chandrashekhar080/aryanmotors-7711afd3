import { useState } from "react";
import { z } from "zod";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { bookingAmount, formatINR, type Product } from "@/lib/catalog";
import { waLink } from "@/lib/whatsapp";

export type EnquiryMode = "enquiry" | "quote" | "buy";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z.string().trim().regex(/^[0-9+\s-]{10,15}$/, "Enter a valid mobile number"),
  email: z.string().trim().email("Enter a valid email").max(120).or(z.literal("")),
  address: z.string().trim().min(3, "Please enter your village / address").max(200),
  interest: z.string().trim().max(4000),
  message: z.string().trim().max(500),
});

const titles: Record<EnquiryMode, string> = { enquiry: "Send enquiry", quote: "Get a quote", buy: "Book now — pay 10%" };

export function EnquiryDialog({ open, onOpenChange, mode, product, interest }: { open: boolean; onOpenChange: (o: boolean) => void; mode: EnquiryMode; product?: Product; interest?: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const price = product?.price ?? null;
  const booking = price ? bookingAmount(price) : null;

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.currentTarget).entries());
    const r = schema.safeParse(fd);
    if (!r.success) {
      const errs: Record<string, string> = {};
      for (const i of r.error.issues) errs[String(i.path[0])] = i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    const d = r.data;
    const item = d.interest || product?.name || "General enquiry";
    const lines = [
      `This ${mode === "buy" ? "booking" : mode === "quote" ? "quote request" : "enquiry"} came from your website by ${d.name} for ${item}.`,
      price ? `Price listed on your website: ${formatINR(price)}` : "",
      mode === "buy" && booking ? `Booking amount (10%): ${formatINR(booking)}` : "",
      `Name: ${d.name}`,
      `Mobile: ${d.phone}`,
      d.email ? `Email: ${d.email}` : "",
      `Address: ${d.address}`,
      d.message ? `Message: ${d.message}` : "",
      mode === "buy" ? `Contact ${d.phone} now to receive the booking payment.` : `Please contact ${d.phone}.`,
    ].filter(Boolean);
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">{titles[mode]}</DialogTitle>
          <DialogDescription>
            {mode === "buy" && booking
              ? `Book ${product?.name} by paying 10% (${formatINR(booking)}) of ${formatINR(price ?? 0)}. Your details go to our team on WhatsApp to collect payment.`
              : "Share your details and our team will contact you on WhatsApp or call."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="grid gap-3">
          {([["name", "Name", "Your full name"], ["phone", "Mobile number", "10-digit mobile"], ["email", "Gmail / Email", "you@gmail.com"], ["address", "Village / Address", "Village, tehsil, district"]] as const).map(([n, l, ph]) => (
            <div key={n} className="grid gap-1">
              <Label htmlFor={`f-${n}`}>{l}</Label>
              <Input id={`f-${n}`} name={n} placeholder={ph} />
              {errors[n] && <p className="text-xs text-destructive">{errors[n]}</p>}
            </div>
          ))}
          <div className="grid gap-1">
            <Label htmlFor="f-interest">Interested in</Label>
            <Input id="f-interest" name="interest" defaultValue={interest ?? product?.name ?? ""} />
          </div>
          <div className="grid gap-1">
            <Label htmlFor="f-message">Message</Label>
            <Textarea id="f-message" name="message" placeholder="Budget, variant, exchange, finance need…" />
          </div>
          <Button type="submit" variant="secondary" size="lg" className="mt-1 font-semibold">
            {mode === "buy" ? "Book & pay on WhatsApp" : "Send on WhatsApp"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

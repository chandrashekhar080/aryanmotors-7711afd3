import { useQuery } from "@tanstack/react-query";
import { QRCodeSVG } from "qrcode.react";
import { Facebook, Instagram, Mail, MessageCircle, Phone, Share2, Youtube, Globe } from "lucide-react";
import { toast } from "sonner";
import { websiteQuery, resolveContent } from "@/lib/content";
import { contentDefaults } from "@/lib/content-defaults";

export function useProfile() {
  const { data } = useQuery(websiteQuery);
  return data ? resolveContent(data.content).profile : contentDefaults.profile;
}
const tel = (p: string) => `tel:${p.replace(/[\s-]/g, "")}`;
const wa = (n: string, text?: string) => `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export async function shareSite(url: string, title: string) {
  const link = url || window.location.origin;
  if (navigator.share) { try { await navigator.share({ title, text: `${title} — John Deere tractors, implements, parts & service`, url: link }); return; } catch { return; } }
  await navigator.clipboard.writeText(link); toast.success("Website link copied — share it anywhere");
}

export function FloatingContact() {
  const p = useProfile();
  const btn = "grid size-12 place-items-center rounded-full shadow-lg text-white";
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-2">
      {p.whatsapp && <a href={wa(p.whatsapp, "Hello Aryan Motors, I have an enquiry.")} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className={`${btn} bg-[#25D366]`}><MessageCircle className="size-6" /></a>}
      {p.phone && <a href={tel(p.phone)} aria-label="Call us" className={`${btn} bg-primary`}><Phone className="size-5" /></a>}
      {p.email && <a href={`mailto:${p.email}`} aria-label="Email us" className={`${btn} bg-secondary !text-secondary-foreground`}><Mail className="size-5" /></a>}
      <button type="button" onClick={() => void shareSite(p.website, p.businessName)} aria-label="Share website" className={`${btn} bg-deep`}><Share2 className="size-5" /></button>
    </div>
  );
}

function QrCard({ label, value, Icon }: { label: string; value: string; Icon: typeof Phone }) {
  return (
    <a href={value} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-2 rounded-xl border bg-card p-4 text-center">
      <QRCodeSVG value={value} size={120} />
      <span className="flex items-center gap-1 text-sm font-semibold"><Icon className="size-4" />{label}</span>
    </a>
  );
}

export function ConnectSection() {
  const p = useProfile();
  const qrs = [
    p.whatsapp && { label: "WhatsApp", value: wa(p.whatsapp), Icon: MessageCircle },
    p.instagram && { label: "Instagram", value: p.instagram, Icon: Instagram },
    p.youtube && { label: "YouTube", value: p.youtube, Icon: Youtube },
    p.facebook && { label: "Facebook", value: p.facebook, Icon: Facebook },
    p.website && { label: "Website", value: p.website, Icon: Globe },
  ].filter(Boolean) as { label: string; value: string; Icon: typeof Phone }[];
  const action = "flex items-center justify-center gap-2 rounded-lg px-4 py-3 font-semibold";
  return (
    <section id="connect" className="mx-auto max-w-7xl px-4 py-14">
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">Connect with us</p>
      <h2 className="mb-6 text-4xl font-bold">{p.businessName}</h2>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <div className="space-y-4 rounded-2xl border bg-card p-6">
          <div className="flex items-center gap-4">
            {(p.photo || p.logo) && <img src={p.photo || p.logo} alt={p.ownerName || p.businessName} className="size-20 shrink-0 rounded-full bg-background object-contain p-1 ring-2 ring-primary" />}
            <div className="min-w-0"><p className="text-xl font-bold">{p.ownerName}</p><p className="text-sm text-muted-foreground">{p.tagline}</p></div>
          </div>
          {p.about && <p className="text-sm">{p.about}</p>}
          {p.address && <p className="text-sm text-muted-foreground">{p.address}</p>}
          <div className="grid gap-2 sm:grid-cols-2">
            {p.phone && <a href={tel(p.phone)} className={`${action} bg-primary text-primary-foreground`}><Phone className="size-4" />Call {p.phone}</a>}
            {p.whatsapp && <a href={wa(p.whatsapp, "Hello Aryan Motors, I have an enquiry.")} target="_blank" rel="noreferrer" className={`${action} bg-[#25D366] text-white`}><MessageCircle className="size-4" />WhatsApp</a>}
            {p.email && <a href={`mailto:${p.email}`} className={`${action} bg-secondary text-secondary-foreground`}><Mail className="size-4" />Email</a>}
            <button type="button" onClick={() => void shareSite(p.website, p.businessName)} className={`${action} border`}><Share2 className="size-4" />Share website</button>
          </div>
          {p.payments.length > 0 && <div className="space-y-3 border-t pt-4">
            <h3 className="font-bold">Pay by UPI</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {p.payments.map((pay, i) => (
                <div key={i} className="flex flex-col items-center gap-2 rounded-xl border p-4 text-center">
                  {pay.qr ? <img src={pay.qr} alt={`Payment QR for ${pay.label}`} className="size-36 object-contain" /> : pay.upi ? <QRCodeSVG value={`upi://pay?pa=${pay.upi}&pn=${encodeURIComponent(pay.label)}`} size={144} /> : null}
                  <p className="font-semibold">{pay.label}</p>
                  {pay.upi && <p className="text-xs text-muted-foreground">{pay.upi}</p>}
                </div>
              ))}
            </div>
          </div>}
        </div>
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{qrs.map((q) => <QrCard key={q.label} {...q} />)}</div>
          {p.videos.length > 0 && <div className="grid gap-3 sm:grid-cols-2">{p.videos.map((v, i) => (
            <figure key={i} className="overflow-hidden rounded-xl border bg-card">
              {/\.(jpe?g|png|webp|avif|gif)$/i.test(v.src) ? <img src={v.src} alt={v.title} className="aspect-video w-full object-cover" loading="lazy" /> : <video src={v.src} controls preload="metadata" className="aspect-video w-full bg-black" />}
              {v.title && <figcaption className="p-2 text-sm font-semibold">{v.title}</figcaption>}
            </figure>))}</div>}
        </div>
      </div>
    </section>
  );
}

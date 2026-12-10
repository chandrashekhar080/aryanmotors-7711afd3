import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { QRCodeSVG } from "qrcode.react";
import { Facebook, Instagram, Mail, MessageCircle, Phone, Share2, Youtube, Globe } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useRouterState } from "@tanstack/react-router";
import { contactLinks, paymentQrValue } from "@/lib/contact-links";
import { websiteQuery, resolveContent } from "@/lib/content";
import { contentDefaults } from "@/lib/content-defaults";

export function useProfile() {
  const { data } = useQuery(websiteQuery);
  return data ? resolveContent(data.content).profile : contentDefaults.profile;
}
const tel = (p: string) => contactLinks({ phone: p, email: "", whatsapp: "" }).call;
const wa = (n: string, text?: string) => `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export async function shareSite(url: string, title: string) {
  const link = url || window.location.origin;
  if (navigator.share) { try { await navigator.share({ title, text: `${title} — John Deere tractors, implements, parts & service`, url: link }); return; } catch (error) { if (error instanceof Error && error.name === "AbortError") return; } }
  try { await navigator.clipboard.writeText(link); toast.success("Website link copied — share it anywhere"); } catch { toast.error("Could not copy the link. Please copy it from the address bar."); }
}

export function FloatingContact() {
  const p = useProfile();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [connectVisible, setConnectVisible] = useState(false);
  useEffect(() => {
    setConnectVisible(false);
    const observer = new IntersectionObserver(([entry]) => setConnectVisible(Boolean(entry?.isIntersecting)));
    let observed: Element | null = null;
    const attach = () => {
      const section = document.getElementById("connect");
      if (section && section !== observed) {
        if (observed) observer.unobserve(observed);
        observed = section;
        observer.observe(section);
      }
    };
    const mutations = new MutationObserver(attach);
    mutations.observe(document.body, { childList: true, subtree: true });
    attach();
    return () => { observer.disconnect(); mutations.disconnect(); };
  }, [path]);
  if (path.startsWith("/admin") || connectVisible) return null;
  const btn = "size-11 rounded-full p-0 shadow-lg";
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-2">
      {p.whatsapp && <Button asChild className={`${btn} bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90`}><a href={wa(p.whatsapp, "Hello Aryan Motors, I have an enquiry.")} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" title="WhatsApp"><MessageCircle /></a></Button>}
      {p.phone && <Button asChild className={btn}><a href={tel(p.phone)} aria-label="Call us" title="Call"><Phone /></a></Button>}
      {p.email && <Button asChild variant="secondary" className={btn}><a href={`mailto:${p.email}`} aria-label="Email us" title="Email"><Mail /></a></Button>}
      <Button type="button" onClick={() => void shareSite(p.website, p.businessName)} aria-label="Share website" title="Share website" className={`${btn} bg-deep text-deep-foreground hover:bg-deep/90`}><Share2 /></Button>
    </div>
  );
}

function QrCard({ label, value, Icon }: { label: string; value: string; Icon: typeof Phone }) {
  return (
    <div className="relative min-w-0 rounded-lg border bg-card p-3 text-center">
      <a href={value} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-2">
        <div className="flex max-w-full justify-center bg-qr-paper p-2"><QRCodeSVG value={value} size={120} marginSize={4} bgColor="var(--qr-paper)" fgColor="var(--qr-ink)" className="h-auto max-w-full" /></div>
        <span className="flex items-center gap-1 text-sm font-semibold"><Icon className="size-4" />{label}</span>
      </a>
      <Button type="button" size="icon" variant="ghost" className="mt-1" aria-label={`Share ${label} link`} title={`Share ${label}`} onClick={() => void shareSite(value, label)}><Share2 /></Button>
    </div>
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
  const action = "h-auto min-h-11 whitespace-normal px-3 py-3 text-center";
  const payments = p.payments.filter((pay) => pay.qr || pay.upi);
  return (
    <section id="connect" className="mx-auto max-w-7xl px-4 py-14">
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">Connect with us</p>
      <h2 className="mb-6 text-4xl font-bold">{p.businessName}</h2>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <div className="space-y-4 min-w-0 space-y-4">
          <div className="flex items-center gap-4">
            {(p.photo || p.logo) && <img src={p.photo || p.logo} alt={p.ownerName || p.businessName} className="size-20 shrink-0 rounded-full bg-background object-contain p-1 ring-2 ring-primary" />}
            <div className="min-w-0"><p className="text-xl font-bold">{p.ownerName}</p><p className="text-sm text-muted-foreground">{p.tagline}</p></div>
          </div>
          {p.about && <p className="whitespace-pre-line text-sm">{p.about}</p>}
          {p.address && <p className="text-sm text-muted-foreground">{p.address}</p>}
          <div className="grid gap-2 sm:grid-cols-2">
            {p.phone && <Button asChild className={action}><a href={tel(p.phone)}><Phone />Call {p.phone}</a></Button>}
            {p.whatsapp && <Button asChild className={`${action} bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90`}><a href={wa(p.whatsapp, "Hello Aryan Motors, I have an enquiry.")} target="_blank" rel="noreferrer"><MessageCircle />WhatsApp</a></Button>}
            {p.email && <Button asChild variant="secondary" className={action}><a href={`mailto:${p.email}`}><Mail />Email</a></Button>}
            <Button type="button" variant="outline" onClick={() => void shareSite(p.website, p.businessName)} className={action}><Share2 />Share website</Button>
          </div>
          {payments.length > 0 && <div className="space-y-3 border-t pt-4">
            <h3 className="font-bold">Pay by UPI</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {payments.map((pay, i) => (
                <div key={i} className="flex flex-col items-center gap-2 rounded-xl border p-4 text-center">
                  {pay.qr ? <img src={pay.qr} alt={`Payment QR for ${pay.label}`} className="size-36 object-contain" /> : pay.upi ? <div className="bg-qr-paper p-2"><QRCodeSVG value={paymentQrValue(pay.upi, pay.label)} size={144} marginSize={4} bgColor="var(--qr-paper)" fgColor="var(--qr-ink)" /></div> : null}
                  <p className="break-words font-semibold">{pay.label}</p>
                  {pay.upi && <p className="break-all text-xs text-muted-foreground">{pay.upi}</p>}
                </div>
              ))}
            </div>
          </div>}
        </div>
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{qrs.map((q) => <QrCard key={q.label} {...q} />)}</div>
          {p.videos.length > 0 && <div className="grid gap-3 sm:grid-cols-2">{p.videos.filter((v) => v.src).map((v, i) => (
            <figure key={i} className="overflow-hidden rounded-xl border bg-card">
              {/\.(jpe?g|png|webp|avif|gif)$/i.test(v.src) ? <img src={v.src} alt={v.title} className="aspect-video w-full object-cover" loading="lazy" /> : <video src={v.src} controls preload="metadata" className="aspect-video w-full bg-media-backdrop" />}
              {v.title && <figcaption className="p-2 text-sm font-semibold">{v.title}</figcaption>}
            </figure>))}</div>}
        </div>
      </div>
    </section>
  );
}

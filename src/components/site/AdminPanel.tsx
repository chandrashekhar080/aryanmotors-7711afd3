import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import type { Session } from "@supabase/supabase-js";
import { Plus, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { productSchema, contentSchemas, testimonialSchema } from "@/lib/content-schema";
import { catalog, type Product, type Kind } from "@/lib/catalog";
import { adminQuery, resolveProduct, resolveContent, type ProductRow } from "@/lib/content";
import {
  saveProduct,
  removeProduct,
  saveContent,
  saveTestimonial,
  removeTestimonial,
} from "@/lib/content.functions";
import type { Firm, Person } from "@/lib/branches";
import type { z } from "zod";

type Testimonial = z.infer<typeof testimonialSchema> & { id?: string };
type SiteContent = ReturnType<typeof resolveContent>;
const kinds: Kind[] = ["tractor", "implement", "part", "service", "finance"];

function Field({
  label,
  value,
  set,
  type = "text",
}: {
  label: string;
  value: string;
  set: (v: string) => void;
  type?: string;
}) {
  const id = label.toLowerCase().replace(/[^a-z0-9]/g, "-");
  return (
    <Label className="grid gap-1.5 text-sm">
      <span>{label}</span>
      <Input id={id} type={type} value={value} onChange={(e) => set(e.target.value)} />
    </Label>
  );
}
async function uploadMedia(file: File) {
  const ext = (file.name.split(".").pop() ?? "bin").toLowerCase().replace(/[^a-z0-9]/g, "");
  const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const r = await supabase.storage
    .from("site-media")
    .upload(path, file, { contentType: file.type });
  if (r.error) throw new Error(r.error.message);
  return `/api/public/media/${path}`;
}
function ImageField({
  label,
  value,
  set,
  video,
}: {
  label: string;
  value: string;
  set: (v: string) => void;
  video?: boolean;
}) {
  const [busy, setBusy] = useState(false);
  const isImg =
    !video ||
    /\.(jpe?g|png|webp|avif|gif)$/i.test(value) ||
    value.startsWith("/__l5e/") ||
    value.startsWith("/img/");
  return (
    <div className="grid gap-2">
      <Field label={label} value={value} set={set} />
      <Label className="grid gap-1 text-xs text-muted-foreground">
        Or upload a file{busy && " — uploading…"}
        <Input
          type="file"
          accept={video ? "image/*,video/*" : "image/*"}
          disabled={busy}
          onChange={async (e) => {
            const input = e.currentTarget;
            const f = input.files?.[0];
            if (!f) return;
            if (f.size > 50 * 1024 * 1024) {
              toast.error("File must be under 50 MB");
              return;
            }
            setBusy(true);
            try {
              set(await uploadMedia(f));
              toast.success("Uploaded — remember to save");
            } catch (err) {
              toast.error(err instanceof Error ? err.message : "Upload failed");
            } finally {
              setBusy(false);
              input.value = "";
            }
          }}
        />
      </Label>
      {value &&
        (isImg ? (
          <img src={value} alt="Preview" className="h-20 max-w-full rounded-md object-contain" />
        ) : (
          <video src={value} className="h-24 rounded-md" controls preload="metadata" />
        ))}
    </div>
  );
}
type Profile = SiteContent["profile"];
function ProfileEditor({ initial, done }: { initial: Profile; done: () => void }) {
  const [p, setP] = useState(initial);
  const save = useServerFn(saveContent);
  const mutation = useMutation({
    mutationFn: save,
    onSuccess: () => {
      toast.success("Profile saved");
      done();
    },
    onError: (e) => toast.error(e.message),
  });
  const f = (k: keyof Profile, label: string) => (
    <Field label={label} value={String(p[k])} set={(v) => setP({ ...p, [k]: v })} />
  );
  return (
    <form
      className="grid gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        const r = contentSchemas.profile.safeParse(p);
        if (!r.success) {
          toast.error(r.error.issues[0]?.message ?? "Check profile");
          return;
        }
        mutation.mutate({ data: { id: "profile", payload: r.data } });
      }}
    >
      <h2 className="text-2xl font-bold">Business profile</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {f("businessName", "Business name")}
        {f("ownerName", "Owner name")}
        {f("tagline", "Tagline")}
        {f("address", "Address")}
        {f("phone", "Call number")}
        {f("email", "Email")}
        {f("whatsapp", "WhatsApp number (with 91)")}
        {f("website", "Website link")}
      </div>
      <Label className="grid gap-2">
        About
        <Textarea
          value={p.about}
          onChange={(e) => setP({ ...p, about: e.target.value })}
          rows={4}
        />
      </Label>
      <div className="grid gap-4 md:grid-cols-2">
        <ImageField label="Logo" value={p.logo} set={(v) => setP({ ...p, logo: v })} />
        <ImageField
          label="Owner / profile photo"
          value={p.photo}
          set={(v) => setP({ ...p, photo: v })}
        />
      </div>
      <h3 className="text-xl font-bold">Social links</h3>
      <div className="grid gap-4 md:grid-cols-3">
        {f("facebook", "Facebook")}
        {f("instagram", "Instagram")}
        {f("youtube", "YouTube")}
      </div>
      <h3 className="text-xl font-bold">Payment QR codes</h3>
      {p.payments.map((pay, i) => {
        const up = (v: Partial<typeof pay>) =>
          setP({ ...p, payments: p.payments.map((o, n) => (n === i ? { ...o, ...v } : o)) });
        return (
          <div key={i} className="grid gap-3 rounded-xl border p-4 md:grid-cols-3">
            <Field label="Name label" value={pay.label} set={(v) => up({ label: v })} />
            <Field
              label="UPI ID (QR made automatically if no image)"
              value={pay.upi}
              set={(v) => up({ upi: v })}
            />
            <ImageField label="QR image" value={pay.qr} set={(v) => up({ qr: v })} />
            <Button
              type="button"
              variant="ghost"
              onClick={() => setP({ ...p, payments: p.payments.filter((_, n) => n !== i) })}
            >
              <Trash2 />
              Remove
            </Button>
          </div>
        );
      })}
      <Button
        type="button"
        variant="outline"
        className="w-fit"
        onClick={() => setP({ ...p, payments: [...p.payments, { label: "", upi: "", qr: "" }] })}
      >
        <Plus />
        Add payment QR
      </Button>
      <h3 className="text-xl font-bold">Videos & photos</h3>
      {p.videos.map((v, i) => {
        const up = (x: Partial<typeof v>) =>
          setP({ ...p, videos: p.videos.map((o, n) => (n === i ? { ...o, ...x } : o)) });
        return (
          <div key={i} className="grid gap-3 rounded-xl border p-4 md:grid-cols-2">
            <Field label="Title" value={v.title} set={(t) => up({ title: t })} />
            <ImageField video label="Video or photo" value={v.src} set={(s) => up({ src: s })} />
            <Button
              type="button"
              variant="ghost"
              onClick={() => setP({ ...p, videos: p.videos.filter((_, n) => n !== i) })}
            >
              <Trash2 />
              Remove
            </Button>
          </div>
        );
      })}
      <Button
        type="button"
        variant="outline"
        className="w-fit"
        onClick={() => setP({ ...p, videos: [...p.videos, { title: "", src: "" }] })}
      >
        <Plus />
        Add video / photo
      </Button>
      <Button className="w-fit" disabled={mutation.isPending}>
        <Save />
        Save profile
      </Button>
    </form>
  );
}
function Visitors() {
  const count = async (since?: string) => {
    let q = supabase.from("site_visits").select("id", { count: "exact", head: true });
    if (since) q = q.gte("created_at", since);
    const r = await q;
    if (r.error) throw r.error;
    return r.count ?? 0;
  };
  const q = useQuery({
    queryKey: ["visits"],
    queryFn: async () => {
      const day = new Date();
      day.setHours(0, 0, 0, 0);
      const d7 = new Date(Date.now() - 7 * 864e5);
      const d30 = new Date(Date.now() - 30 * 864e5);
      const [today, week, month, total] = await Promise.all([
        count(day.toISOString()),
        count(d7.toISOString()),
        count(d30.toISOString()),
        count(),
      ]);
      return { today, week, month, total };
    },
  });
  if (q.isPending) return <p>Loading…</p>;
  if (q.error) return <p className="text-destructive">Visitor count could not load.</p>;
  const items = [
    ["Today", q.data.today],
    ["Last 7 days", q.data.week],
    ["Last 30 days", q.data.month],
    ["All time", q.data.total],
  ] as const;
  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold">Website visitors</h2>
      <p className="mb-6 text-sm text-muted-foreground">
        Page views on the public website (admin pages not counted).
      </p>
      <div className="grid gap-4 sm:grid-cols-4">
        {items.map(([l, n]) => (
          <div key={l} className="rounded-xl border bg-card p-5">
            <p className="text-sm text-muted-foreground">{l}</p>
            <p className="text-4xl font-bold">{n.toLocaleString("en-IN")}</p>
          </div>
        ))}
      </div>
      <Button variant="outline" className="mt-4" onClick={() => void q.refetch()}>
        Refresh
      </Button>
    </div>
  );
}
function Lines({
  label,
  value,
  set,
}: {
  label: string;
  value: string[];
  set: (v: string[]) => void;
}) {
  const [text, setText] = useState(value.join("\n"));
  return (
    <Label className="grid gap-2">
      {label}
      <Textarea
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          set(e.target.value.split("\n").filter(Boolean));
        }}
        rows={5}
      />
    </Label>
  );
}

function ProductEditor({ row, done }: { row: ProductRow; done: () => void }) {
  const initial = resolveProduct(row);
  const [p, setP] = useState<Product | null>(initial);
  const [published, setPublished] = useState(row.published);
  const [sortOrder, setSortOrder] = useState(row.sort_order);
  const [specText, setSpecText] = useState(
    initial?.specs.map(([k, v]) => `${k}: ${v}`).join("\n") ?? "",
  );
  const save = useServerFn(saveProduct);
  const mutation = useMutation({
    mutationFn: save,
    onSuccess: () => {
      toast.success("Product saved");
      done();
    },
    onError: (e) => toast.error(e.message),
  });
  if (!p) return <p>Could not open this product.</p>;
  const set = <K extends keyof Product>(key: K, value: Product[K]) => setP({ ...p, [key]: value });
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const specs: [string, string][] = specText
          .split("\n")
          .filter(Boolean)
          .map((line) => {
            const i = line.indexOf(":");
            return i < 0 ? [line, ""] : [line.slice(0, i).trim(), line.slice(i + 1).trim()];
          });
        const r = productSchema.safeParse({ ...p, specs });
        if (!r.success) {
          toast.error(r.error.issues[0]?.message ?? "Check product fields");
          return;
        }
        mutation.mutate({ data: { product: r.data, published, sortOrder } });
      }}
      className="grid gap-5"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Product ID" value={p.id} set={(v) => set("id", v)} />
        <Label className="grid gap-1.5">
          Product type
          <Select
            value={p.kind}
            onValueChange={(v) => {
              if (kinds.includes(v as Kind)) set("kind", v as Kind);
            }}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {kinds.map((k) => (
                <SelectItem key={k} value={k}>
                  {k}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Label>
        <Field label="Model / product name" value={p.name} set={(v) => set("name", v)} />
        <Field label="Category / series" value={p.category} set={(v) => set("category", v)} />
        <Field label="Badge / horsepower" value={p.badge} set={(v) => set("badge", v)} />
        <Field
          label="Display order"
          type="number"
          value={String(sortOrder)}
          set={(v) => setSortOrder(Number(v))}
        />
        <Field
          label="Selling price (₹)"
          type="number"
          value={p.price === null ? "" : String(p.price)}
          set={(v) => set("price", v === "" ? null : Number(v))}
        />
        <Field
          label="MRP (₹)"
          type="number"
          value={p.mrp === null ? "" : String(p.mrp)}
          set={(v) => set("mrp", v === "" ? null : Number(v))}
        />
      </div>
      <Label className="grid gap-2">
        Description
        <Textarea rows={3} value={p.summary} onChange={(e) => set("summary", e.target.value)} />
      </Label>
      <Label className="grid gap-2">
        Specifications
        <Textarea rows={8} value={specText} onChange={(e) => setSpecText(e.target.value)} />
      </Label>
      <div className="grid gap-4 sm:grid-cols-2">
        <Lines label="Features" value={p.features} set={(v) => set("features", v)} />
        <Lines
          label="Service intervals"
          value={p.serviceIntervals}
          set={(v) => set("serviceIntervals", v)}
        />
      </div>
      <Field label="Warranty" value={p.warranty} set={(v) => set("warranty", v)} />
      <h3 className="text-xl font-bold">Product photos</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        {p.images.map((src, i) => (
          <ImageField
            key={i}
            label={`Photo ${i + 1} URL`}
            value={src}
            set={(v) =>
              set(
                "images",
                p.images.map((s, n) => (n === i ? v : s)),
              )
            }
          />
        ))}
      </div>
      <Button
        variant="outline"
        type="button"
        onClick={() => set("images", [...p.images, ""])}
        disabled={p.images.length >= 20}
      >
        <Plus />
        Add photo
      </Button>
      <Label className="flex items-center gap-2">
        <Checkbox checked={published} onCheckedChange={(v) => setPublished(v === true)} />
        Published
      </Label>
      <Button type="submit" disabled={mutation.isPending}>
        <Save />
        {mutation.isPending ? "Saving…" : "Save product"}
      </Button>
    </form>
  );
}

function PersonEditor({ p, set }: { p: Person; set: (p: Person) => void }) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <Field label="Name" value={p.name} set={(v) => set({ ...p, name: v })} />
      <Field label="Post" value={p.post} set={(v) => set({ ...p, post: v })} />
      <Field label="Contact number" value={p.phone} set={(v) => set({ ...p, phone: v })} />
    </div>
  );
}
function SiteEditor({
  id,
  initial,
  done,
}: {
  id: "branches" | "hero" | "gallery";
  initial: SiteContent;
  done: () => void;
}) {
  const [content, setContent] = useState(initial);
  const save = useServerFn(saveContent);
  const mutation = useMutation({
    mutationFn: save,
    onSuccess: () => {
      toast.success("Website content saved");
      done();
    },
    onError: (e) => toast.error(e.message),
  });
  function updateFirm(i: number, f: Firm) {
    setContent({
      ...content,
      branches: { firms: content.branches.firms.map((old, n) => (n === i ? f : old)) },
    });
  }
  return (
    <form
      className="grid gap-7"
      onSubmit={(e) => {
        e.preventDefault();
        const r = contentSchemas[id].safeParse(content[id]);
        if (!r.success) {
          toast.error(r.error.issues[0]?.message ?? "Check content");
          return;
        }
        mutation.mutate({ data: { id, payload: r.data } });
      }}
    >
      {id === "branches" &&
        content.branches.firms.map((firm, i) => (
          <div key={i} className="grid gap-5 border-b pb-8">
            <h2 className="text-2xl font-bold">{firm.name}</h2>
            <Field
              label="Firm name"
              value={firm.name}
              set={(v) => updateFirm(i, { ...firm, name: v })}
            />
            <Field
              label="Tagline"
              value={firm.tagline}
              set={(v) => updateFirm(i, { ...firm, tagline: v })}
            />
            {firm.branches.map((b, j) => {
              const setBranch = (next: typeof b) =>
                updateFirm(i, {
                  ...firm,
                  branches: firm.branches.map((x, n) => (n === j ? next : x)),
                });
              return (
                <section key={j} className="grid gap-4 border-t pt-5">
                  <h3 className="text-xl font-bold">{b.city}</h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="City" value={b.city} set={(v) => setBranch({ ...b, city: v })} />
                    <Field
                      label="Address"
                      value={b.address}
                      set={(v) => setBranch({ ...b, address: v })}
                    />
                    <Field
                      label="Map address / coordinates"
                      value={b.mapQuery}
                      set={(v) => setBranch({ ...b, mapQuery: v })}
                    />
                    <Field
                      label="Opening hours"
                      value={b.hours}
                      set={(v) => setBranch({ ...b, hours: v })}
                    />
                    <Field
                      label="Branch phone"
                      value={b.phone}
                      set={(v) => setBranch({ ...b, phone: v })}
                    />
                    <Field
                      label="Alternate phone"
                      value={b.alternatePhone}
                      set={(v) => setBranch({ ...b, alternatePhone: v })}
                    />
                    <Field
                      label="Rating"
                      value={b.rating}
                      set={(v) => setBranch({ ...b, rating: v })}
                    />
                    <ImageField
                      label="Showroom photo URL"
                      value={b.image}
                      set={(v) => setBranch({ ...b, image: v })}
                    />
                  </div>
                  <h4 className="font-semibold">Manager</h4>
                  <PersonEditor p={b.manager} set={(v) => setBranch({ ...b, manager: v })} />
                  <h4 className="font-semibold">Sales & service team</h4>
                  {b.staff.map((p, k) => (
                    <PersonEditor
                      key={k}
                      p={p}
                      set={(v) =>
                        setBranch({ ...b, staff: b.staff.map((x, n) => (n === k ? v : x)) })
                      }
                    />
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() =>
                      setBranch({
                        ...b,
                        staff: [...b.staff, { name: "", post: "Salesman", phone: "" }],
                      })
                    }
                  >
                    <Plus />
                    Add team member
                  </Button>
                </section>
              );
            })}
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                updateFirm(i, {
                  ...firm,
                  branches: [
                    ...firm.branches,
                    {
                      city: "New branch",
                      address: "",
                      mapQuery: "",
                      hours: "",
                      phone: "",
                      alternatePhone: "",
                      rating: "",
                      image: "",
                      manager: { name: "", post: "Branch Manager", phone: "" },
                      staff: [],
                    },
                  ],
                })
              }
            >
              <Plus />
              Add branch
            </Button>
          </div>
        ))}
      {id === "hero" &&
        content.hero.slides.map((s, i) => {
          const set = (next: typeof s) =>
            setContent({
              ...content,
              hero: { slides: content.hero.slides.map((x, n) => (n === i ? next : x)) },
            });
          return (
            <section key={i} className="grid gap-4 border-b pb-6">
              <h2 className="text-2xl font-bold">Slide {i + 1}</h2>
              <Field label="Title" value={s.title} set={(v) => set({ ...s, title: v })} />
              <Field label="Label" value={s.eyebrow} set={(v) => set({ ...s, eyebrow: v })} />
              <ImageField
                label="Slide image URL"
                value={s.src}
                set={(v) => set({ ...s, src: v })}
              />
            </section>
          );
        })}
      {id === "gallery" && (
        <>
          {content.gallery.posts.map((p, i) => {
            const set = (next: typeof p) =>
              setContent({
                ...content,
                gallery: { posts: content.gallery.posts.map((x, n) => (n === i ? next : x)) },
              });
            return (
              <section key={i} className="grid gap-3 border-b pb-5">
                <ImageField
                  label={`Gallery photo ${i + 1} URL`}
                  value={p.src}
                  set={(v) => set({ ...p, src: v })}
                />
                <Field
                  label="Instagram post / reel URL"
                  value={p.link}
                  set={(v) => set({ ...p, link: v })}
                />
                <Label className="flex items-center gap-2">
                  <Checkbox
                    checked={p.reel}
                    onCheckedChange={(v) => set({ ...p, reel: v === true })}
                  />
                  Reel
                </Label>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() =>
                    setContent({
                      ...content,
                      gallery: { posts: content.gallery.posts.filter((_, n) => n !== i) },
                    })
                  }
                >
                  <Trash2 />
                  Remove
                </Button>
              </section>
            );
          })}
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              setContent({
                ...content,
                gallery: {
                  posts: [
                    ...content.gallery.posts,
                    {
                      src: "",
                      reel: false,
                      link: "https://www.instagram.com/aryanmotors_john_deere/",
                    },
                  ],
                },
              })
            }
          >
            <Plus />
            Add gallery entry
          </Button>
        </>
      )}
      <Button type="submit" disabled={mutation.isPending}>
        <Save />
        {mutation.isPending ? "Saving…" : "Save website content"}
      </Button>
    </form>
  );
}

function TestimonialEditor({ t, done }: { t: Testimonial; done: () => void }) {
  const [value, set] = useState(t);
  const save = useServerFn(saveTestimonial);
  const mutation = useMutation({
    mutationFn: save,
    onSuccess: () => {
      toast.success("Testimonial saved");
      done();
    },
    onError: (e) => toast.error(e.message),
  });
  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        const r = testimonialSchema.safeParse(value);
        if (!r.success) {
          toast.error(r.error.issues[0]?.message ?? "Check fields");
          return;
        }
        mutation.mutate({ data: { ...(t.id ? { id: t.id } : {}), testimonial: r.data } });
      }}
    >
      <Field label="Customer name" value={value.name} set={(v) => set({ ...value, name: v })} />
      <Field label="Village / city" value={value.place} set={(v) => set({ ...value, place: v })} />
      <Field label="Product" value={value.product} set={(v) => set({ ...value, product: v })} />
      <Field
        label="Star rating"
        type="number"
        value={String(value.rating)}
        set={(v) => set({ ...value, rating: Number(v) })}
      />
      <Label className="grid gap-2">
        Review
        <Textarea
          value={value.message}
          onChange={(e) => set({ ...value, message: e.target.value })}
        />
      </Label>
      <ImageField
        label="Customer photo URL"
        value={value.photo_url}
        set={(v) => set({ ...value, photo_url: v })}
      />
      <Label className="flex items-center gap-2">
        <Checkbox
          checked={value.published}
          onCheckedChange={(v) => set({ ...value, published: v === true })}
        />
        Published
      </Label>
      <Button disabled={mutation.isPending} type="submit">
        <Save />
        Save testimonial
      </Button>
    </form>
  );
}

export function AdminPanel() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [edit, setEdit] = useState<ProductRow | null>(null);
  const [testimonial, setTestimonial] = useState<Testimonial | null>(null);
  const [filter, setFilter] = useState<Kind>("tractor");
  const client = useQueryClient();
  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s);
    });
    return () => data.subscription.unsubscribe();
  }, []);
  const query = useQuery({ ...adminQuery, enabled: Boolean(session), retry: false });
  const remove = useServerFn(removeProduct);
  const removeT = useServerFn(removeTestimonial);
  async function refresh() {
    setEdit(null);
    setTestimonial(null);
    await client.invalidateQueries({ queryKey: ["admin-content"] });
    await client.invalidateQueries({ queryKey: ["website-content"] });
  }
  const deleteP = useMutation({
    mutationFn: remove,
    onSuccess: () => {
      toast.success("Product removed");
      void refresh();
    },
    onError: (e) => toast.error(e.message),
  });
  const deleteT = useMutation({
    mutationFn: removeT,
    onSuccess: () => {
      toast.success("Review removed");
      void refresh();
    },
    onError: (e) => toast.error(e.message),
  });
  async function auth(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email"));
    const password = String(f.get("password"));
    const signup = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "signup";
    const r = signup
      ? await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/admin` },
        })
      : await supabase.auth.signInWithPassword({ email, password });
    if (r.error) toast.error(r.error.message);
    else if (signup) toast.success("Confirm your email to finish creating your account.");
  }
  if (!ready) return <p className="p-16 text-center">Loading…</p>;
  if (!session)
    return (
      <section className="mx-auto max-w-md px-4 py-16">
        <h1 className="mb-6 text-4xl font-bold">Aryan Motors admin</h1>
        <form onSubmit={auth} className="grid gap-4">
          <Label className="grid gap-2">
            Email
            <Input name="email" type="email" required />
          </Label>
          <Label className="grid gap-2">
            Password
            <Input name="password" type="password" required minLength={8} />
          </Label>
          <Button value="signin">Sign in</Button>
          {/* <Button value="signup" variant="outline">
            Create account
          </Button> */}
        </form>
      </section>
    );
  if (query.isPending) return <p className="p-16 text-center">Loading admin…</p>;
  if (query.error || !query.data)
    return (
      <section className="mx-auto max-w-md px-4 py-16">
        <h1 className="text-3xl font-bold">Admin access needed</h1>
        <p className="my-4">Your account has not been approved to manage this website.</p>
        <Button variant="outline" onClick={() => supabase.auth.signOut()}>
          Sign out
        </Button>
      </section>
    );
  const data = query.data;
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-primary">Aryan Motors</p>
          <h1 className="text-4xl font-bold">Website manager</h1>
        </div>
        <Button
          variant="outline"
          onClick={() => {
            client.removeQueries({ queryKey: ["admin-content"] });
            void supabase.auth.signOut();
          }}
        >
          Sign out
        </Button>
      </div>
      <Tabs defaultValue="products">
        <TabsList className="mb-8 flex h-auto flex-wrap justify-start">
          <TabsTrigger value="visitors">Visitors</TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="branches">Branches</TabsTrigger>
          <TabsTrigger value="hero">Opening slides</TabsTrigger>
          <TabsTrigger value="gallery">Gallery</TabsTrigger>
          <TabsTrigger value="testimonials">Testimonials</TabsTrigger>
        </TabsList>
        <TabsContent value="products">
          {edit ? (
            <>
              <Button variant="ghost" onClick={() => setEdit(null)}>
                ← All products
              </Button>
              <h2 className="mb-6 text-3xl font-bold">
                {resolveProduct(edit)?.name ?? "New product"}
              </h2>
              <ProductEditor key={edit.id} row={edit} done={() => void refresh()} />
            </>
          ) : (
            <>
              <div className="mb-5 flex flex-wrap gap-3">
                <Select value={filter} onValueChange={(v) => setFilter(v as Kind)}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {kinds.map((k) => (
                      <SelectItem key={k} value={k}>
                        {k}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button
                  onClick={() => {
                    const template = catalog[filter][0];
                    if (template)
                      setEdit({
                        id: "new-product",
                        kind: filter,
                        payload: { ...template, id: "new-product", name: "New product" },
                        published: false,
                        sort_order: 100,
                      });
                  }}
                >
                  <Plus />
                  New product
                </Button>
              </div>
              <div className="divide-y border-y">
                {data.products
                  .filter((r) => r.kind === filter)
                  .map((row) => {
                    const p = resolveProduct(row);
                    return (
                      <div
                        key={row.id}
                        className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-4"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold">{p?.name ?? row.id}</p>
                          <p className="text-xs text-muted-foreground">
                            {row.published ? "Published" : "Hidden"} · {p?.badge}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" onClick={() => setEdit(row)}>
                            Edit
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label={`Delete ${p?.name}`}
                            onClick={() => {
                              if (window.confirm("Delete this product?"))
                                deleteP.mutate({ data: { id: row.id } });
                            }}
                          >
                            <Trash2 />
                          </Button>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </>
          )}
        </TabsContent>
        <TabsContent value="visitors">
          <Visitors />
        </TabsContent>
        <TabsContent value="profile">
          <ProfileEditor
            initial={resolveContent(data.content).profile}
            done={() => void refresh()}
          />
        </TabsContent>
        {(["branches", "hero", "gallery"] as const).map((id) => (
          <TabsContent key={id} value={id}>
            <SiteEditor
              id={id}
              initial={resolveContent(data.content)}
              done={() => void refresh()}
            />
          </TabsContent>
        ))}
        <TabsContent value="testimonials">
          {testimonial ? (
            <>
              <Button variant="ghost" onClick={() => setTestimonial(null)}>
                ← All reviews
              </Button>
              <TestimonialEditor t={testimonial} done={() => void refresh()} />
            </>
          ) : (
            <>
              <Button
                className="mb-5"
                onClick={() =>
                  setTestimonial({
                    name: "",
                    place: "",
                    product: "",
                    message: "",
                    rating: 5,
                    photo_url: "",
                    published: true,
                  })
                }
              >
                <Plus />
                Add testimonial
              </Button>
              <div className="divide-y">
                {data.testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-4"
                  >
                    <div>
                      <p className="font-semibold">
                        {t.name} · {t.rating}★ · {t.published ? "Published" : "Hidden"}
                      </p>
                      <p className="text-sm text-muted-foreground">{t.message}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" onClick={() => setTestimonial(t)}>
                        Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Delete review by ${t.name}`}
                        onClick={() => {
                          if (window.confirm("Delete this review?"))
                            deleteT.mutate({ data: { id: t.id } });
                        }}
                      >
                        <Trash2 />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </TabsContent>
      </Tabs>
    </section>
  );
}

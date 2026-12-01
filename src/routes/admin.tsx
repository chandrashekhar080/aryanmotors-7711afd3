import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin | Aryan Motors" }, { name: "description", content: "Manage Aryan Motors testimonials." }, { property: "og:title", content: "Admin | Aryan Motors" }, { property: "og:description", content: "Manage Aryan Motors testimonials." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] }),
  component: Admin,
});

type Row = { id: string; name: string; place: string; product: string; message: string; rating: number; published: boolean };

function Admin() {
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [rows, setRows] = useState<Row[]>([]);
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);
  async function load() {
    const { data } = await supabase.from("testimonials").select("id,name,place,product,message,rating,published").order("created_at", { ascending: false });
    setRows(data ?? []);
  }
  useEffect(() => {
    if (!session) return;
    supabase.rpc("has_role", { _user_id: session.user.id, _role: "admin" }).then(({ data }) => { setIsAdmin(Boolean(data)); if (data) void load(); });
  }, [session]);

  async function auth(e: React.FormEvent<HTMLFormElement>, signup: boolean) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email")); const password = String(f.get("password"));
    const { error } = signup ? await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/admin` } }) : await supabase.auth.signInWithPassword({ email, password });
    if (error) toast.error(error.message); else if (signup) toast.success("Check your email to confirm your account.");
  }
  async function add(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget; const f = new FormData(form);
    const { error } = await supabase.from("testimonials").insert({ name: String(f.get("name")).slice(0, 80), place: String(f.get("place")).slice(0, 80), product: String(f.get("product")).slice(0, 100), message: String(f.get("message")).slice(0, 600), rating: Math.min(5, Math.max(1, Number(f.get("rating")) || 5)) });
    if (error) toast.error(error.message); else { form.reset(); toast.success("Testimonial added"); void load(); }
  }

  if (!session) return (
    <section className="mx-auto max-w-md px-4 py-16">
      <h1 className="mb-6 text-4xl font-bold">Admin sign in</h1>
      <form className="grid gap-3" onSubmit={(e) => auth(e, (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "signup")}>
        <Input name="email" type="email" required placeholder="Email" />
        <Input name="password" type="password" required minLength={8} placeholder="Password" />
        <Button type="submit" value="signin">Sign in</Button>
        <Button type="submit" value="signup" variant="outline">Create account</Button>
      </form>
    </section>
  );
  if (!isAdmin) return <section className="mx-auto max-w-md px-4 py-16 text-center"><h1 className="text-3xl font-bold">Admin access needed</h1><p className="mt-2 text-muted-foreground">This account can’t manage testimonials yet.</p><Button className="mt-4" variant="outline" onClick={() => supabase.auth.signOut()}>Sign out</Button></section>;

  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <div className="mb-6 flex items-center justify-between"><h1 className="text-4xl font-bold">Testimonials</h1><Button variant="outline" onClick={() => supabase.auth.signOut()}>Sign out</Button></div>
      <form onSubmit={add} className="mb-8 grid gap-3 rounded-xl border bg-card p-5 md:grid-cols-2">
        <Input name="name" required placeholder="Customer name" /><Input name="place" placeholder="Village / city" />
        <Input name="product" placeholder="Tractor or product" /><Input name="rating" type="number" min={1} max={5} defaultValue={5} aria-label="Rating" />
        <Textarea name="message" required placeholder="Testimonial" className="md:col-span-2" />
        <Button type="submit" className="md:col-span-2">Add testimonial</Button>
      </form>
      <div className="space-y-3">
        {rows.map((r) => (
          <div key={r.id} className="grid gap-3 rounded-xl border bg-card p-4 sm:grid-cols-[minmax(0,1fr)_auto]">
            <div className="min-w-0"><p className="font-semibold">{r.name} · {r.rating}★ <span className="text-sm text-muted-foreground">{r.place}</span></p><p className="text-sm">{r.message}</p></div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={async () => { await supabase.from("testimonials").update({ published: !r.published }).eq("id", r.id); void load(); }}>{r.published ? "Hide" : "Show"}</Button>
              <Button size="sm" variant="destructive" onClick={async () => { await supabase.from("testimonials").delete().eq("id", r.id); void load(); }}>Delete</Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

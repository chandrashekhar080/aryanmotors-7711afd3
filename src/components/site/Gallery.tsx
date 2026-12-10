import { useSuspenseQuery } from "@tanstack/react-query";
import { websiteQuery, resolveContent } from "@/lib/content";
import { Instagram, Play } from "lucide-react";



export function Gallery() {
  const { data } = useSuspenseQuery(websiteQuery);
  const content = resolveContent(data.content);
  const posts = content.gallery.posts;
  const IG = content.profile.instagram;
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <div className="mb-8 grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div><p className="text-sm font-semibold uppercase tracking-widest text-primary">Photo gallery</p><h2 className="text-4xl font-bold">Photos & reels</h2></div>
        {IG && <a href={IG} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-semibold text-primary-foreground"><Instagram className="size-4" />Instagram</a>}
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {posts.map((p, n) => (
          <a key={n} href={p.link} target="_blank" rel="noreferrer" className="group relative aspect-square overflow-hidden rounded-xl bg-muted">
            <img src={p.src} alt="Aryan Motors Instagram post" loading="lazy" className="h-full w-full object-cover transition group-hover:scale-105" />
            {p.reel && <Play className="absolute right-2 top-2 size-6 fill-background text-background" />}
          </a>
        ))}
      </div>
    </section>
  );
}

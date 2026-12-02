import { createFileRoute } from "@tanstack/react-router";
import { AdminPanel } from "@/components/site/AdminPanel";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin | Aryan Motors" }, { name: "description", content: "Manage Aryan Motors products, prices, branches, photos and testimonials." }, { property: "og:title", content: "Admin | Aryan Motors" }, { property: "og:description", content: "Manage Aryan Motors products, prices, branches, photos and testimonials." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] }),
  component: AdminPanel,
});


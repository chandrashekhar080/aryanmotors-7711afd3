import { createFileRoute } from "@tanstack/react-router";
import { catalog } from "@/lib/catalog";
import { ProductSection } from "@/components/site/ProductGrid";

export const Route = createFileRoute("/tractors")({
  head: () => ({ meta: [{ title: "All John Deere Tractors | Aryan Motors" }, { name: "description", content: "Browse all John Deere tractor models, HP and prices at Aryan Motors." }, { property: "og:title", content: "All John Deere Tractors | Aryan Motors" }, { property: "og:description", content: "Browse all John Deere tractor models, HP and prices at Aryan Motors." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Page,
});

function Page() {
  return <ProductSection eyebrow="All John Deere models" title="Every tractor model" intro="Compare every available John Deere tractor by horsepower, price and features." items={catalog.tractor} />;
}

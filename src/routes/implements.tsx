import { createFileRoute } from "@tanstack/react-router";
import { catalog } from "@/lib/catalog";
import { ProductSection } from "@/components/site/ProductGrid";

export const Route = createFileRoute("/implements")({
  head: () => ({ meta: [{ title: "John Deere Implements | Aryan Motors" }, { name: "description", content: "GreenSystem tractor implements with prices and enquiry at Aryan Motors." }, { property: "og:title", content: "John Deere Implements | Aryan Motors" }, { property: "og:description", content: "GreenSystem tractor implements with prices and enquiry at Aryan Motors." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Page,
});

function Page() {
  return <ProductSection eyebrow="GreenSystem implements" title="Tractor implements" intro="Land preparation, sowing, crop care and harvest implements." items={catalog.implement} />;
}

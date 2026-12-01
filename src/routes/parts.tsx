import { createFileRoute } from "@tanstack/react-router";
import { catalog } from "@/lib/catalog";
import { ProductSection } from "@/components/site/ProductGrid";

export const Route = createFileRoute("/parts")({
  head: () => ({ meta: [{ title: "Genuine John Deere Parts | Aryan Motors" }, { name: "description", content: "Order genuine John Deere tractor parts, filters and lubricants." }, { property: "og:title", content: "Genuine John Deere Parts | Aryan Motors" }, { property: "og:description", content: "Order genuine John Deere tractor parts, filters and lubricants." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Page,
});

function Page() {
  return <ProductSection eyebrow="Parts counter" title="Genuine parts" intro="Genuine, Reman and everyday service essentials." items={catalog.part} />;
}

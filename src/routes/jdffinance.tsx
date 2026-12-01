import { createFileRoute } from "@tanstack/react-router";
import { catalog } from "@/lib/catalog";
import { ProductSection } from "@/components/site/ProductGrid";

export const Route = createFileRoute("/jdffinance")({
  head: () => ({ meta: [{ title: "John Deere Finance | Aryan Motors" }, { name: "description", content: "Tractor loans, implement finance, exchange and insurance at Aryan Motors." }, { property: "og:title", content: "John Deere Finance | Aryan Motors" }, { property: "og:description", content: "Tractor loans, implement finance, exchange and insurance at Aryan Motors." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Page,
});

function Page() {
  return <ProductSection eyebrow="John Deere Financial" title="Finance & insurance" intro="Loans, exchange and insurance for tractors and implements." items={catalog.finance} />;
}

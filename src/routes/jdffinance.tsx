import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { websiteQuery, productsFromRows } from "@/lib/content";
import { ProductSection } from "@/components/site/ProductGrid";

export const Route = createFileRoute("/jdffinance")({
  head: () => ({ meta: [{ title: "John Deere Finance | Aryan Motors" }, { name: "description", content: "Tractor loans, implement finance, exchange and insurance at Aryan Motors." }, { property: "og:title", content: "John Deere Finance | Aryan Motors" }, { property: "og:description", content: "Tractor loans, implement finance, exchange and insurance at Aryan Motors." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(websiteQuery),
  component: Page,
});

function Page() {
  const { data } = useSuspenseQuery(websiteQuery);
  return <ProductSection eyebrow="John Deere Financial" title="Finance & insurance" intro="Loans, exchange and insurance for tractors and implements." items={productsFromRows(data.products, "finance")} />;
}

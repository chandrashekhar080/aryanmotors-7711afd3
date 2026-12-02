import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { websiteQuery, productsFromRows } from "@/lib/content";
import { ProductSection } from "@/components/site/ProductGrid";

export const Route = createFileRoute("/implements")({
  head: () => ({ meta: [{ title: "John Deere Implements | Aryan Motors" }, { name: "description", content: "GreenSystem tractor implements with prices and enquiry at Aryan Motors." }, { property: "og:title", content: "John Deere Implements | Aryan Motors" }, { property: "og:description", content: "GreenSystem tractor implements with prices and enquiry at Aryan Motors." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(websiteQuery),
  component: Page,
});

function Page() {
  const { data } = useSuspenseQuery(websiteQuery);
  return <ProductSection eyebrow="GreenSystem implements" title="Tractor implements" intro="Land preparation, sowing, crop care and harvest implements." items={productsFromRows(data.products, "implement")} />;
}

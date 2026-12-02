import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { websiteQuery, productsFromRows } from "@/lib/content";
import { ProductSection } from "@/components/site/ProductGrid";

export const Route = createFileRoute("/parts")({
  head: () => ({ meta: [{ title: "Genuine John Deere Parts | Aryan Motors" }, { name: "description", content: "Order genuine John Deere tractor parts, filters and lubricants." }, { property: "og:title", content: "Genuine John Deere Parts | Aryan Motors" }, { property: "og:description", content: "Order genuine John Deere tractor parts, filters and lubricants." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(websiteQuery),
  component: Page,
});

function Page() {
  const { data } = useSuspenseQuery(websiteQuery);
  return <ProductSection eyebrow="Parts counter" title="Genuine parts" intro="Genuine, Reman and everyday service essentials." items={productsFromRows(data.products, "part")} />;
}

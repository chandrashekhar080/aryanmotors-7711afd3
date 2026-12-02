import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { websiteQuery, productsFromRows } from "@/lib/content";
import { ProductSection } from "@/components/site/ProductGrid";

export const Route = createFileRoute("/services")({
  head: () => ({ meta: [{ title: "Tractor Service | Aryan Motors" }, { name: "description", content: "John Deere tractor service, AMC, doorstep and warranty support." }, { property: "og:title", content: "Tractor Service | Aryan Motors" }, { property: "og:description", content: "John Deere tractor service, AMC, doorstep and warranty support." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(websiteQuery),
  component: Page,
});

function Page() {
  const { data } = useSuspenseQuery(websiteQuery);
  return <ProductSection eyebrow="Service centre" title="Tractor services" intro="Certified service at your branch or at your farm." items={productsFromRows(data.products, "service")} />;
}

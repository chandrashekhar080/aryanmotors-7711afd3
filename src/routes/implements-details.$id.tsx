import { createFileRoute, notFound } from "@tanstack/react-router";
import { websiteQuery, productsFromRows } from "@/lib/content";
import { DetailPage } from "@/components/site/DetailPage";

export const Route = createFileRoute("/implements-details/$id")({
  loader: async ({ params, context }) => {
    const data = await context.queryClient.ensureQueryData(websiteQuery);
    const product = productsFromRows(data.products, "implement").find((p) => p.id === params.id);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [{ title: `${loaderData.name} | Aryan Motors` }, { name: "description", content: loaderData.summary }, { property: "og:title", content: `${loaderData.name} | Aryan Motors` }, { property: "og:description", content: loaderData.summary }, { property: "og:type", content: "product" }, { name: "twitter:card", content: "summary_large_image" }]
      : [{ title: "Not available | Aryan Motors" }, { name: "robots", content: "noindex" }],
  }),
  component: Page,
  notFoundComponent: () => <p className="p-16 text-center text-lg">This item is not available.</p>,
  errorComponent: () => <p className="p-16 text-center text-lg">This page could not load. Please try again.</p>,
});

function Page() {
  return <DetailPage p={Route.useLoaderData()} />;
}

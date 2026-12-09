import { adminOnly } from "@/lib/deployment";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { websiteQuery, productsFromRows } from "@/lib/content";
import { Hero } from "@/components/site/Hero";
import { ProductSection } from "@/components/site/ProductGrid";
import { BranchesSection } from "@/components/site/Branches";
import { Testimonials } from "@/components/site/Testimonials";
import { Gallery } from "@/components/site/Gallery";
import { ConnectSection } from "@/components/site/Connect";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Aryan Motors | John Deere Tractor Dealer in Punasa & Khandwa" }, { name: "description", content: "Buy John Deere tractors, GreenSystem implements, genuine parts, service and finance from Aryan Motors." }, { property: "og:title", content: "Aryan Motors | John Deere Tractor Dealer in Punasa & Khandwa" }, { property: "og:description", content: "Buy John Deere tractors, GreenSystem implements, genuine parts, service and finance from Aryan Motors." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  beforeLoad: () => { if (adminOnly) throw redirect({ to: "/admin" }); },
  loader: ({ context }) => context.queryClient.ensureQueryData(websiteQuery),
  component: Index,
});

function Index() {
  const { data } = useSuspenseQuery(websiteQuery);
  return (
    <>
      <Hero />
      <ProductSection eyebrow="Tractor range" title="Popular John Deere tractors" intro="Prices shown are indicative. Book any tractor with a 10% booking amount." items={productsFromRows(data.products, "tractor").slice(0, 12)} kind="tractor" browseLabel="Browse all tractors" />
      <ProductSection eyebrow="Implements" title="GreenSystem implements" items={productsFromRows(data.products, "implement").slice(0, 4)} kind="implement" />
      <ProductSection eyebrow="Parts" title="Genuine parts" items={productsFromRows(data.products, "part").slice(0, 4)} kind="part" />
      <ProductSection eyebrow="Services" title="Service support" items={productsFromRows(data.products, "service").slice(0, 4)} kind="service" />
      <ProductSection eyebrow="Finance" title="John Deere Financial" items={productsFromRows(data.products, "finance").slice(0, 4)} kind="finance" />
      <BranchesSection />
      <Testimonials />
      <Gallery />
      <ConnectSection />
    </>
  );
}

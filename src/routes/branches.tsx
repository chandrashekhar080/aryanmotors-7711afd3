import { websiteQuery } from "@/lib/content";
import { createFileRoute } from "@tanstack/react-router";
import { BranchesSection } from "@/components/site/Branches";

export const Route = createFileRoute("/branches")({
  head: () => ({ meta: [{ title: "Branches & Firms | Aryan Motors" }, { name: "description", content: "Aryan Motors John Deere, Aryan Enterprises and Aryan Machinery branches, maps and contacts." }, { property: "og:title", content: "Branches & Firms | Aryan Motors" }, { property: "og:description", content: "Aryan Motors John Deere, Aryan Enterprises and Aryan Machinery branches, maps and contacts." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(websiteQuery),
  component: BranchesSection,
});

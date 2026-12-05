import { pageMetadata } from "@/lib/seo";
import ShopView from "./shop-view";

export const metadata = pageMetadata({
  title: "Shop All — Thapar Institute Campus Store",
  description:
    "Browse all official Thapar Institute merchandise — apparel, stationery, drinkware and accessories.",
});

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { category: raw } = await searchParams;
  // Same rule as the old validateSearch: only a non-empty string counts.
  const category = typeof raw === "string" && raw ? raw : undefined;

  return <ShopView {...(category !== undefined && { category })} />;
}

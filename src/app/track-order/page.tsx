import { pageMetadata } from "@/lib/seo";
import TrackOrderView from "./track-order-view";

export const metadata = pageMetadata({
  title: "Track Order — Thapar Institute Campus Store",
  description: "Track your Thapar Institute merchandise order.",
});

export default async function TrackOrderPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { id: raw } = await searchParams;
  // Same rule as the old validateSearch: only a non-empty string counts.
  const id = typeof raw === "string" && raw ? raw : undefined;

  return <TrackOrderView {...(id !== undefined && { initialId: id })} />;
}

import { pageMetadata } from "@/lib/seo";
import CheckoutView from "./checkout-view";

export const metadata = pageMetadata({
  title: "Checkout — Thapar Institute Campus Store",
  description: "Complete your Thapar Institute merchandise order.",
});

export default function CheckoutPage() {
  return <CheckoutView />;
}

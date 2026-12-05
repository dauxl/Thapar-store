import { pageMetadata } from "@/lib/seo";
import CartView from "./cart-view";

export const metadata = pageMetadata({
  title: "Your Cart — Thapar Institute Campus Store",
  description: "Review your Thapar Institute merchandise before checkout.",
});

export default function CartPage() {
  return <CartView />;
}

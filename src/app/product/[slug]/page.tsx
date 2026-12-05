import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, PRODUCTS } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";
import ProductView from "./product-view";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);

  return pageMetadata({
    title: product
      ? `${product.name} — Thapar Institute Campus Store`
      : "Product — Thapar Institute Campus Store",
    description: product?.blurb ?? "Official Thapar Institute merchandise.",
  });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return <ProductView product={product} />;
}

import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { ProductDetails } from "@/components/product-details";
import { getProduct, getProducts } from "@/lib/products";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const products = getProducts();
  return products.map((product) => ({
    id: String(product.id),
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) return {};

  return {
    title: product.title,
    description: product.description,
    alternates: {
      canonical: `/products/${id}`,
    },
    openGraph: {
      title: product.title,
      description: product.description,
      images: product.images ? [{ url: product.images[0] }] : [],
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params;
  const product = await getProduct(id);

  if (product === undefined) {
    notFound();
  }

  return <ProductDetails product={product} />;
}
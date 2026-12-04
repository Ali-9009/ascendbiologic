import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import ProductDetails from "@/components/ProductDetails";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): { slug: string }[] {
  return products
    .filter((product) => product.active !== false)
    .map((product) => ({
      slug: product.slug,
    }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;

  const product = products.find(
    (item) => item.slug === slug && item.active !== false
  );

  if (!product) {
    return {
      title: "Product Not Found | Ascend Biologic",
    };
  }

  return {
    title: `${product.name} | Ascend Biologic`,
    description:
      product.description ||
      `${product.name} — For laboratory research use only.`,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  const product = products.find(
    (item) => item.slug === slug && item.active !== false
  );

  if (!product) notFound();

  return <ProductDetails product={product} />;
}

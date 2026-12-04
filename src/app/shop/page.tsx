import type { Metadata } from "next";
import ShopClient from "@/components/shop/ShopClient";

export const metadata: Metadata = {
  title: "Shop Research Products | Ascend Biologic",
  description: "Browse the Ascend Biologic research product collection.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string | string[] }>;
}) {
  const params = await searchParams;
  const search = params?.search;
  return (
    <ShopClient initialSearch={typeof search === "string" ? search : ""} />
  );
}

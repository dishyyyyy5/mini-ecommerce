import type { Metadata } from "next";
import { ProductDetailClient } from "./ProductDetailClient";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  try {
    const res = await fetch(`${API_URL}/products/${slug}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) {
      return { title: "Product Not Found — Velora" };
    }
    const json = await res.json();
    const product = json?.data;
    if (!product) {
      return { title: "Product Not Found — Velora" };
    }

    return {
      title: `${product.name} — Velora`,
      description: product.description,
      openGraph: {
        title: `${product.name} — Velora`,
        description: product.description,
        images: product.images?.length ? [product.images[0]] : [],
      },
    };
  } catch {
    return {
      title: "Product — Velora",
      description: "Explore curated products at Velora.",
    };
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProductDetailClient slug={slug} />;
}

import { notFound } from "next/navigation";

import ProductSearch from "../components/productSearch/ProductSearch";

import type { Category, Product } from "../types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

async function getCategories(): Promise<Category[]> {
  const response = await fetch(`${API_URL}/api/productCategories`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Kunne ikke hente kategorier");
  }

  return response.json();
}

async function getProducts(categoryId: number): Promise<Product[]> {
  const response = await fetch(
    `${API_URL}/api/products?categoryId=${categoryId}`,
    { cache: "no-store" },
  );

  if (!response.ok) {
    throw new Error("Kunne ikke hente produkter");
  }

  return response.json();
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Hent alle kategorier
  const categories = await getCategories();

  // Find kategorien ud fra slug
  const category = categories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  // Hent produkter fra den valgte kategori
  const products = await getProducts(category.id);

  return (
    <main className="pageContainer">
      <h1 className="pageTitle">{category.name}</h1>

      <ProductSearch products={products} />
    </main>
  );
}

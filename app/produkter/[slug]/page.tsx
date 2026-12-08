import { notFound } from "next/navigation";

import ProductSearch from "../components/productSearch/ProductSearch";

import type { Category, Product } from "../types";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const categoriesRes = await fetch(
    "http://localhost:5000/api/productCategories",
    { cache: "no-store" },
  );

  if (!categoriesRes.ok) throw new Error("Failed to fetch categories");

  const categories: Category[] = await categoriesRes.json();
  const category = categories.find((c) => c.slug === slug);

  if (!category) notFound();

  const productsRes = await fetch(
    `http://localhost:5000/api/products?categoryId=${category.id}`,
    { cache: "no-store" },
  );

  if (!productsRes.ok) throw new Error("Failed to fetch products");

  const products: Product[] = await productsRes.json();

  return (
    <div className="pageContainer">
      <h1 className="pageTitle">{category.name}</h1>
      <ProductSearch products={products} />
    </div>
  );
}

"use client";

import { use, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import ProductThumbnail from "./components/productThumbnail";

import type { Product } from "./types";

import styles from "./productsAdmin.module.css";

type Category = { id: number; name: string; slug: string };

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

export default function AdminCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);

  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const categoriesRes = await fetch(`${API_URL}/api/productCategories`);

      if (!categoriesRes.ok) throw new Error("Kunne ikke hente kategorier");

      const categories: Category[] = await categoriesRes.json();
      const found = categories.find((c) => c.slug === slug);

      if (!found) {
        setCategory(null);
        setProducts([]);
        return;
      }

      const productsRes = await fetch(
        `${API_URL}/api/products?categoryId=${found.id}`,
      );

      if (!productsRes.ok) throw new Error("Kunne ikke hente produkter");

      setCategory({ ...found, id: Number(found.id) });
      setProducts(await productsRes.json());
    } catch (err) {
      console.error(err);
      setError("Kunne ikke hente produkter.");
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    load();
  }, [load]);

  const handleDelete = async (product: Product) => {
    if (!window.confirm(`Slet "${product.name}"?`)) return;

    setError(null);

    try {
      const res = await fetch(`${API_URL}/api/products/${product.id}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);

        throw new Error(body?.error ?? `Kunne ikke slette (${res.status})`);
      }

      setProducts((prev) => prev.filter((p) => p.id !== product.id));
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Kunne ikke slette");
    }
  };

  if (loading) {
    return (
      <div className="pageContainer">
        <p>Henter produkter...</p>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="pageContainer">
        <h1 className="pageTitle">Kategorien findes ikke</h1>
        <Link href="/admin/produkter" className="button">
          Tilbage til produkter
        </Link>
      </div>
    );
  }

  return (
    <div className="pageContainer">
      <Link href="/admin/produkter" className="button">
        Tilbage til produkter
      </Link>

      <div className={styles.topRow}>
        <h1 className="pageTitle">{category.name}</h1>

        <Link
          href={`/admin/create/products?category=${category.slug}`}
          className={styles.createButton}
        >
          Opret nyt {category.slug.toLowerCase()}
        </Link>
      </div>

      {error && <p className={styles.error}>{error}</p>}

      {products.length === 0 ? (
        <p>Der er ingen produkter i denne kategori endnu.</p>
      ) : (
        <ul className={styles.list}>
          {products.map((product) => (
            <li key={product.id} className={styles.row}>
              <div className={styles.rowMain}>
                <ProductThumbnail src={product.image_url} alt={product.name} />

                <div className={styles.rowInfo}>
                  <strong>{product.name}</strong>

                  <span>
                    {Number(product.price).toFixed(2)} kr. · {product.stock} på
                    lager
                  </span>
                </div>
              </div>

              <div className={styles.rowActions}>
                <Link
                  href={`/admin/edit/products/${product.id}`}
                  className={styles.editButton}
                >
                  Rediger
                </Link>

                <button
                  type="button"
                  className={styles.deleteButton}
                  onClick={() => handleDelete(product)}
                >
                  Slet
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

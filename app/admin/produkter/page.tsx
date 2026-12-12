"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaArrowRight, FaBoxOpen, FaGamepad } from "react-icons/fa";

import styles from "../adminPage.module.css";
import productStyles from "./[slug]/productsAdmin.module.css";

type Category = { id: number; name: string; slug: string };
type ProductSummary = { id: number; category_id: number | null };

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

// Ikon pr. kategori (nøgle = slug). Alle andre får et neutralt ikon.
const icons: Record<string, React.ReactNode> = {
  spil: <FaGamepad />,
};

export default function AdminProductsPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [counts, setCounts] = useState<Record<number, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const [categoriesRes, productsRes] = await Promise.all([
          fetch(`${API_URL}/api/productCategories`),
          fetch(`${API_URL}/api/products`),
        ]);

        if (!categoriesRes.ok || !productsRes.ok) {
          throw new Error("Kunne ikke hente kategorier");
        }

        const categoriesData: Category[] = await categoriesRes.json();
        const productsData: ProductSummary[] = await productsRes.json();

        if (cancelled) return;

        const countByCategory: Record<number, number> = {};

        for (const product of productsData) {
          if (product.category_id === null) continue;

          const key = Number(product.category_id);
          countByCategory[key] = (countByCategory[key] ?? 0) + 1;
        }

        setCategories(
          categoriesData.map((category) => ({
            ...category,
            id: Number(category.id),
          })),
        );
        setCounts(countByCategory);
      } catch (err) {
        if (cancelled) return;

        console.error(err);
        setError("Kunne ikke hente kategorier.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="pageContainer">
      <div className={productStyles.topRow}>
        <h1 className="pageTitle">Produkter</h1>

        <Link
          href="/admin/create/products"
          className={productStyles.createButton}
        >
          Opret nyt produkt
        </Link>
      </div>

      {loading && <p>Henter kategorier...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && categories.length === 0 && (
        <p>Der er ingen produktkategorier endnu.</p>
      )}

      <section className={styles.cards}>
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/admin/produkter/${category.slug}`}
            className={styles.card}
          >
            <div className={`icon ${styles.adminicon}`}>
              {icons[category.slug] ?? <FaBoxOpen />}
            </div>
            <h2>{category.name}</h2>
            <p>
              {/* {counts[category.id] ?? 0}{" "}
              {(counts[category.id] ?? 0) === 1 ? "produkt" : "produkter"}. */}
              Opret, rediger eller slet {category.name.toLowerCase()} i
              webshoppen.
            </p>
            <span className={`${styles.editButton} ${styles.button}`}>
              Administrer <FaArrowRight />
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}

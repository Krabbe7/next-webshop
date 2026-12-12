import { notFound, redirect } from "next/navigation";
import Image from "next/image";
import { FaCircle } from "react-icons/fa";

import RatingSection from "./components/rating/ratingComponent";
import FavoriteButton from "@/app/produkter/components/favorite/favoriteButtonComponent";
import AddToCartButton from "@/app/components/addToCartButton/addToCartButton";

import styles from "./gamepage.module.css";

import type { Product } from "@/app/produkter/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

async function getProduct(id: string): Promise<Product | null> {
  const response = await fetch(`${API_URL}/api/products/${id}`, {
    next: { revalidate: 3600 }, // 1 time cache
  });

  if (response.status === 404) return null;

  if (!response.ok) {
    throw new Error("Kunne ikke hente produktet");
  }

  return response.json();
}

// Spil har ekstra oplysninger. Andre produkter giver 404 her, og det er fint.
async function getReleaseYear(id: string): Promise<number | null> {
  const response = await fetch(`${API_URL}/api/games/${id}`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) return null;

  const game = await response.json();

  return game.release_year ?? null;
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string; id: string }>;
}) {
  const { slug, id } = await params;

  if (!/^\d+$/.test(id)) notFound();

  const [product, releaseYear] = await Promise.all([
    getProduct(id),
    getReleaseYear(id),
  ]);

  if (!product) notFound();

  // Forkert kategori i URL'en: send videre til den rigtige adresse
  if (product.category_slug && product.category_slug !== slug) {
    redirect(`/produkter/${product.category_slug}/${id}`);
  }

  const tagGroups = product.tags ?? [];

  return (
    <main className={styles.page}>
      <div className={styles.gameContainer}>
        <div className={styles.imageWrapper}>
          <FavoriteButton gameId={product.id} />
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              className={styles.image}
            />
          ) : (
            <div className={styles.noImage}>No image available</div>
          )}
        </div>

        <div className={styles.content}>
          <h1 className={styles.title}>{product.name}</h1>

          <p className={`description ${styles.gameDescription}`}>
            {product.description}
          </p>

          <div className={styles.meta}>
            <div className={styles.genrePlatformContainer}>
              {tagGroups.map((group) => (
                <div key={group.key} className={styles.tagGroup}>
                  <b>{group.label}:</b>
                  <div className={styles.tags}>
                    {group.values.map((tag) => (
                      <span key={tag.id} className={styles.tag}>
                        {tag.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}

              {releaseYear !== null && (
                <div className={styles.tagGroup}>
                  <b>Udgivelsesår:</b>
                  <span>{releaseYear}</span>
                </div>
              )}
            </div>

            <p className={styles.price}>{product.price} kr.</p>

            <div className={styles.stock}>
              {product.stock === 0 ? (
                <div className={styles.stockStatus}>
                  <b>Udsolgt</b> <FaCircle color="red" size={16} />
                </div>
              ) : product.stock < 5 ? (
                <div className={styles.stockStatus}>
                  <b>Kun {product.stock} tilbage</b>{" "}
                  <FaCircle color="gold" size={16} />
                </div>
              ) : (
                <div className={styles.stockStatus}>
                  <b>På lager</b> <FaCircle color="green" size={16} />
                </div>
              )}
            </div>

            <RatingSection gameId={product.id} />
          </div>

          {product.stock === 0 ? (
            <div className={styles.noStock}>Ikke på lager</div>
          ) : (
            <AddToCartButton game={product} />
          )}
        </div>
      </div>
    </main>
  );
}
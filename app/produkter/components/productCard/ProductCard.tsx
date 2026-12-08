"use client";
import Link from "next/link";
import Image from "next/image";

import AddToCartButton from "../../../components/addToCartButton/addToCartButton";
import FavoriteButton from "../favorite/favoriteButtonComponent";

import styles from "./productCard.module.css";
import { PropsProductCard } from "./types";

export default function ProductCard({
  product,
  onFavoriteRemove,
}: PropsProductCard) {
  const tagGroups = product.tags ?? [];

  return (
    <Link href={`/produkter/spil/${product.id}`} className={styles.cardLink}>
      <div className={styles.card}>
        <div className={styles.imageWrapper}>
          <FavoriteButton
            gameId={product.id}
            onToggle={(isFavorite) => {
              if (!isFavorite) {
                onFavoriteRemove?.(product.id);
              }
            }}
          />

          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              width={400}
              height={500}
              className={styles.image}
            />
          ) : (
            <div className={styles.noImage}>No image available</div>
          )}
        </div>

        <div className={styles.content}>
          <h3 className={styles.gameTitle}>{product.name}</h3>

          {tagGroups.map((group) => (
            <div key={group.key} className={styles.tags}>
              {group.values.map((tag) => (
                <span key={tag.id} className={styles.tag}>
                  {tag.name}
                </span>
              ))}
            </div>
          ))}

          <p className={styles.price}>{product.price} kr.</p>

          <div className="centerButtonContainer">
            <div className={styles.productAction}>
              {product.stock === 0 ? (
                <div className={styles.noStock}>Ikke på lager</div>
              ) : (
                <AddToCartButton game={product} />
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

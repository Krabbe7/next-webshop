"use client";

import { useState } from "react";
import Image from "next/image";
import { FaImage } from "react-icons/fa";

import styles from "./productThumbnail.module.css";

type ProductThumbnailProps = {
  src?: string | null;
  alt: string;
};

export default function ProductThumbnail({ src, alt }: ProductThumbnailProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={styles.thumbPlaceholder} aria-label="Intet billede">
        <FaImage />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={48}
      height={64}
      className={styles.thumb}
      onError={() => setFailed(true)}
    />
  );
}

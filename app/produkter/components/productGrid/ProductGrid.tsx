import styles from "./productGrid.module.css";

import ProductCard from "../productCard/ProductCard";
import { PropsProductGrid } from "./types";

export default function ProductGrid({ products }: PropsProductGrid) {
  return (
    <div className={styles.gamesGrid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

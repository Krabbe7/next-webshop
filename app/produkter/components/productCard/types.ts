import type { Product } from "../../types";

export type PropsProductCard = {
  product: Product;
  onFavoriteRemove?: (id: number) => void;
};

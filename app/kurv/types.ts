import type { CartItem } from "../types";

export type PropsCartItem = {
  item: CartItem;
  onRemove: (id: number) => void;
};
export type PropsCartList = {
  cart: CartItem[];
  onRemove: (id: number) => void;
};

export type PropsCartSummary = {
  cart: CartItem[];
};

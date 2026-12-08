"use client";

import { useMemo, useState } from "react";

import type { Product } from "../types";
import type { Filters } from "../components/sortSelected/types";

export function useProductFilters(products: Product[]) {
  const [search, setSearch] = useState("");
  const [selectedTags, setSelectedTags] = useState<Record<string, string>>({});
  const [sort, setSort] = useState<Filters["sort"]>("");

  const setTag = (key: string, value: string) =>
    setSelectedTags((prev) => ({ ...prev, [key]: value }));

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (search) {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase()),
      );
    }

    result = result.filter((product) =>
      Object.entries(selectedTags).every(
        ([key, value]) =>
          !value ||
          (product.tags ?? []).some(
            (group) =>
              group.key === key && group.values.some((v) => v.name === value),
          ),
      ),
    );

    switch (sort) {
      case "title":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;

      case "price-low":
        result.sort((a, b) => Number(a.price) - Number(b.price));
        break;

      case "price-high":
        result.sort((a, b) => Number(b.price) - Number(a.price));
        break;
    }

    return result;
  }, [products, search, selectedTags, sort]);

  return {
    search,
    setSearch,

    selectedTags,
    setTag,

    sort,
    setSort,

    filteredProducts,
  };
}

"use client";

import SearchBar from "../searchBar/SearchBar";
import TagFilter from "../tagFilter/tagFilter";
import SortSelector from "../sortSelected/SortSelector";
import ProductGrid from "../productGrid/ProductGrid";
import styles from "./productSearch.module.css";

import { useProductFilters } from "../../hooks/useProductFilters";
import { PropsProductSearch } from "./types";

export default function ProductSearch({ products }: PropsProductSearch) {
  const groups = new Map<string, { label: string; values: Set<string> }>();

  for (const product of products) {
    for (const group of product.tags ?? []) {
      const entry = groups.get(group.key) ?? {
        label: group.label,
        values: new Set<string>(),
      };

      group.values.forEach((v) => entry.values.add(v.name));
      groups.set(group.key, entry);
    }
  }

  const {
    search,
    setSearch,
    selectedTags,
    setTag,
    sort,
    setSort,
    filteredProducts,
  } = useProductFilters(products);

  return (
    <div className={styles.productsContent}>
      <div className={styles.filters}>
        <SearchBar value={search} onChange={setSearch} />

        {[...groups.entries()].map(([key, group]) => (
          <TagFilter
            key={key}
            label={group.label}
            value={selectedTags[key] ?? ""}
            options={[...group.values].sort((a, b) => a.localeCompare(b))}
            onChange={(value) => setTag(key, value)}
          />
        ))}

        <SortSelector value={sort} onChange={setSort} />
      </div>

      <ProductGrid products={filteredProducts} />
    </div>
  );
}

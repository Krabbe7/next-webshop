"use client";

import { useEffect, useState } from "react";
import type { FormData } from "@/app/admin/types";
import type { EditConfig } from "../types";
import type { SelectOption } from "../components/types";
import { imageNameFromUrl } from "@/app/admin/utils/gameImage";
import {
  getProductKind,
  isProductType,
  type ProductKind,
} from "@/app/admin/productKinds";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

async function fetchJson(path: string) {
  const res = await fetch(`${API_URL}${path}`);

  if (!res.ok) {
    throw new Error(`Kunne ikke hente ${path} (${res.status})`);
  }

  return res.json();
}

export function useEditItem(
  config: EditConfig | undefined,
  id: string,
  type: string,
  categories: SelectOption[],
) {
  const [item, setItem] = useState<FormData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [kind, setKind] = useState<ProductKind>(getProductKind(undefined));
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!config) return;

    const isProduct = isProductType(type);

    // Produkter skal vente på kategorierne for at kende deres slug
    if (isProduct && categories.length === 0) return;

    let cancelled = false;

    const load = async () => {
      setLoading(true);

      try {
        if (!isProduct) {
          const data = await fetchJson(`/api/${config.api}/${id}`);

          if (!cancelled) setItem(data);
          return;
        }

        const base = await fetchJson(`/api/products/${id}`);

        const slug = categories.find(
          (category) => category.id === Number(base.category_id),
        )?.slug;

        const productKind = getProductKind(slug);

        // Spil har ekstra felter (genrer, platforme, udgivelsesår)
        const data =
          productKind.api === "games"
            ? await fetchJson(`/api/games/${id}`)
            : base;

        if (cancelled) return;

        setKind(productKind);
        setOriginalImageUrl(data.image_url ?? null);

        setItem({
          ...data,
          category_id: Number(data.category_id),
          image_url: imageNameFromUrl(data.image_url),
        });
      } catch (err) {
        if (cancelled) return;

        console.error(err);
        setError("Kunne ikke hente produktet.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, [config, id, type, categories]);

  return { item, setItem, loading, error, kind, originalImageUrl };
}

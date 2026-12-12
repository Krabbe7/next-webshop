"use client";

import { useEffect, useState } from "react";

import type { NavCategory } from "../types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

export function useProductCategories() {
  const [categories, setCategories] = useState<NavCategory[]>([]);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const res = await fetch(`${API_URL}/api/productCategories`);

        if (!res.ok) throw new Error(`Kategorier: ${res.status}`);

        const data: NavCategory[] = await res.json();

        if (!cancelled) {
          setCategories(data.map((c) => ({ ...c, id: Number(c.id) })));
        }
      } catch (error) {
        // Menuen virker stadig, den har bare ingen undermenu
        console.error("Kunne ikke hente kategorier til menuen:", error);
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  return categories;
}

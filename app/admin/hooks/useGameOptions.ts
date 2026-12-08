"use client";

import { useEffect, useState } from "react";

export type GameOption = { id: number; name: string; slug?: string };

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

async function fetchOptions(path: string): Promise<GameOption[]> {
  const res = await fetch(`${API_URL}${path}`);

  if (!res.ok) {
    throw new Error(`Kunne ikke hente ${path} (${res.status})`);
  }

  const data: { id: number | string; name: string; slug?: string }[] =
    await res.json();

  // pg returnerer bigint som tekst, så id'et konverteres til tal
  return data.map((option) => ({
    id: Number(option.id),
    name: option.name,
    slug: option.slug,
  }));
}

// Valgmuligheder til produktformularer (platforme, genrer, kategorier)
export function useGameOptions(enabled: boolean) {
  const [platforms, setPlatforms] = useState<GameOption[]>([]);
  const [genres, setGenres] = useState<GameOption[]>([]);
  const [categories, setCategories] = useState<GameOption[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;

    let cancelled = false;

    Promise.all([
      fetchOptions("/api/platforms"),
      fetchOptions("/api/genres"),
      fetchOptions("/api/productCategories"),
    ])
      .then(([platformsData, genresData, categoriesData]) => {
        if (cancelled) return;

        setPlatforms(platformsData);
        setGenres(genresData);
        setCategories(categoriesData);
      })
      .catch((err) => {
        if (cancelled) return;

        console.error(err);
        setError("Kunne ikke hente platforme, genrer eller kategorier.");
      });

    return () => {
      cancelled = true;
    };
  }, [enabled]);

  return { platforms, genres, categories, error };
}

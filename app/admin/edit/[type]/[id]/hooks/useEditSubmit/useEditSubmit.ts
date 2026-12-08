"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PropsUseEditSubmit } from "./types";
import {
  imageNameFromUrl,
  imageUrlFromName,
} from "@/app/admin/utils/gameImage";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

export function useEditSubmit({
  config,
  item,
  id,
  type,
  fields,
  kind,
  originalImageUrl,
}: PropsUseEditSubmit) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError(null);

    const data: Record<string, unknown> = {};

    for (const field of fields) {
      data[field] = item[field];
    }

    if (kind) {
      const imageName =
        typeof data.image_url === "string" ? data.image_url : "";

      const unchanged =
        imageName !== "" && imageName === imageNameFromUrl(originalImageUrl);

      data.image_url = unchanged
        ? originalImageUrl
        : imageUrlFromName(imageName, kind.imageDir) || null;

      // /api/games bruger "title", /api/products bruger "name"
      if (kind.api === "games") {
        data.title = data.name;
        delete data.name;
      }
    }

    const api = kind ? kind.api : config.api;

    try {
      const response = await fetch(`${API_URL}/api/${api}/${id}`, {
        method: "PUT",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => null);

        throw new Error(body?.error ?? `Kunne ikke gemme (${response.status})`);
      }

      router.push(`/admin/${type}`);
    } catch (err) {
      console.error("Edit submit error:", err);
      setError(err instanceof Error ? err.message : "Kunne ikke gemme");
    }
  };

  return { submit, error };
}

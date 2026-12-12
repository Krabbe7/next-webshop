import { useState } from "react";
import { useRouter } from "next/navigation";
import { PropsUseCreateSubmit } from "./types";
import { imageUrlFromName } from "@/app/admin/utils/gameImage";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

export function useCreateSubmit({
  config,
  formData,
  type,
  fields,
  kind,
  redirectTo,
}: PropsUseCreateSubmit) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  const submit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    setError(null);

    // Send kun de felter, formularen aktuelt viser
    const data: Record<string, unknown> = {};

    for (const field of fields) {
      data[field] = formData[field];
    }

    if (kind) {
      if (!data.category_id) {
        setError("Vælg en kategori.");
        return;
      }

      data.image_url =
        imageUrlFromName(data.image_url, kind.imageDir) || null;

      // /api/games bruger "title", /api/products bruger "name"
      if (kind.api === "games") {
        data.title = data.name;
        delete data.name;
      }
    }

    const api = kind ? kind.api : config.api;

    try {
      const response = await fetch(`${API_URL}/api/${api}`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => null);

        throw new Error(body?.error ?? "Kunne ikke oprette");
      }

      router.push(redirectTo ?? `/admin/${type}`);
    } catch (err) {
      console.error("Create submit error:", err);
      setError(err instanceof Error ? err.message : "Kunne ikke oprette");
    }
  };

  return {
    submit,
    error,
  };
}
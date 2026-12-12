"use client";

import { Suspense, use, useEffect } from "react";
import { useSearchParams } from "next/navigation";

import createConfig from "./createConfig";

import { useCreateForm } from "./hooks/useCreateForm";
import { useCreateSubmit } from "./hooks/useCreateSubmit/useCreateSubmit";
import { useGameOptions } from "@/app/admin/hooks/useGameOptions";
import {
  getProductFields,
  getProductKind,
  isProductType,
} from "@/app/admin/productKinds";

import { CreateForm } from "./components/CreateForm";

import type { CreateParams } from "./types";

import { ADMIN_PRODUCTS_PATH } from "@/app/admin/productKinds";
function CreateContent({ type }: { type: string }) {
  const searchParams = useSearchParams();
  const presetSlug = searchParams.get("category");

  const config = createConfig[type as keyof typeof createConfig];

  const isProduct = isProductType(type);

  const { platforms, genres, categories, error } = useGameOptions(isProduct);

  const { formData, handleChange } = useCreateForm();

  // Forvælg kategorien fra ?category=<slug>, men kun hvis admin ikke
  // allerede har valgt en
  useEffect(() => {
    if (!isProduct || !presetSlug || categories.length === 0) return;
    if (formData.category_id) return;

    const preset = categories.find((category) => category.slug === presetSlug);

    if (preset) handleChange("category_id", preset.id);
  }, [isProduct, presetSlug, categories]);

  // Den valgte kategori afgør, hvilke felter og hvilket endpoint der bruges
  const selectedCategory = categories.find(
    (category) => category.id === Number(formData.category_id),
  );

  const kind = isProduct ? getProductKind(selectedCategory?.slug) : undefined;

  const fields = kind ? getProductFields(kind) : (config?.fields ?? []);

  const redirectTo = isProduct
    ? selectedCategory
      ? `${ADMIN_PRODUCTS_PATH}/${selectedCategory.slug}`
      : ADMIN_PRODUCTS_PATH
    : undefined;

  const { submit, error: submitError } = useCreateSubmit({
    config,
    formData,
    type,
    fields,
    kind,
    redirectTo,
  });

  if (!config) {
    return <h1 className="pageTitle">Ukendt type</h1>;
  }

  return (
    <div className="pageContainer">
      <h1 className="pageTitle">{config.createTitle}</h1>

      {error && <p>{error}</p>}
      {submitError && <p>{submitError}</p>}

      <CreateForm
        fields={fields}
        formData={formData}
        platforms={platforms}
        genres={genres}
        categories={categories}
        onChange={handleChange}
        onSubmit={submit}
      />
    </div>
  );
}

export default function CreatePage({
  params,
}: {
  params: Promise<CreateParams>;
}) {
  const { type } = use(params);

  return (
    <Suspense fallback={<p>Loading...</p>}>
      <CreateContent type={type} />
    </Suspense>
  );
}

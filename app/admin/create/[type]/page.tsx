"use client";

import { use } from "react";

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

export default function CreatePage({
  params,
}: {
  params: Promise<CreateParams>;
}) {
  const { type } = use(params);

  const config = createConfig[type as keyof typeof createConfig];

  const isProduct = isProductType(type);

  const { platforms, genres, categories, error } = useGameOptions(isProduct);

  const { formData, handleChange } = useCreateForm();

  // Den valgte kategori afgør, hvilke felter og hvilket endpoint der bruges
  const selectedCategory = categories.find(
    (category) => category.id === Number(formData.category_id),
  );

  const kind = isProduct ? getProductKind(selectedCategory?.slug) : undefined;

  const fields = kind ? getProductFields(kind) : (config?.fields ?? []);

  const { submit, error: submitError } = useCreateSubmit({
    config,
    formData,
    type,
    fields,
    kind,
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

"use client";

import { use } from "react";

import editConfig from "./editConfig";

import { useEditItem } from "./hooks/useEditItem";
import { useEditSubmit } from "./hooks/useEditSubmit/useEditSubmit";
import { useGameOptions } from "@/app/admin/hooks/useGameOptions";
import { getProductFields, isProductType } from "@/app/admin/productKinds";

import { EditForm } from "./components/EditForm";

import type { EditParams } from "./types";

export default function EditPage({ params }: { params: Promise<EditParams> }) {
  const { type, id } = use(params);

  const config = editConfig[type as keyof typeof editConfig];

  const isProduct = isProductType(type);

  const { platforms, genres, categories, error } = useGameOptions(isProduct);

  const {
    item,
    setItem,
    loading,
    error: loadError,
    kind,
    originalImageUrl,
  } = useEditItem(config, id, type, categories);

  const fields = isProduct ? getProductFields(kind) : (config?.fields ?? []);

  const { submit, error: submitError } = useEditSubmit({
    config,
    item: item!,
    id,
    type,
    fields,
    kind: isProduct ? kind : undefined,
    originalImageUrl,
  });

  if (!config) {
    return <h1 className="title">Ukendt type</h1>;
  }

  if (loading || !item) {
    return <p>{loadError ?? error ?? "Loading..."}</p>;
  }

  return (
    <div className="pageContainer">
      <h1 className="pageTitle">Rediger {config.title}</h1>

      {error && <p>{error}</p>}
      {submitError && <p>{submitError}</p>}

      <EditForm
        fields={fields}
        item={item}
        platforms={platforms}
        genres={genres}
        categories={categories}
        onChange={setItem}
        onSubmit={async (e) => {
          await submit(e);
        }}
      />
    </div>
  );
}

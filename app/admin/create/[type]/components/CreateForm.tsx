import React from "react";
import { FormField } from "@/app/admin/components/formField/formField";
import styles from "../create.module.css";
import { PropsCreateForm } from "./types";

export function CreateForm({
  fields,
  formData,
  platforms,
  genres,
  categories,
  onChange,
  onSubmit,
}: PropsCreateForm) {
  const optionsFor = (field: string) => {
    if (field === "platformIds") return platforms;
    if (field === "genreIds") return genres;
    if (field === "category_id") return categories;

    return undefined;
  };

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      {fields.map((field) => (
        <FormField
          key={field}
          name={field}
          value={formData[field]}
          onChange={onChange}
          options={optionsFor(field)}
        />
      ))}

      <button className={styles.submitButton} type="submit">
        Opret
      </button>
    </form>
  );
}

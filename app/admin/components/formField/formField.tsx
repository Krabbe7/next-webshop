import React from "react";
import styles from "./form.module.css";
import { PropsFormField } from "./types";

export function FormField({ name, value, onChange, options }: PropsFormField) {
  const labels: Record<string, string> = {
    title: "Spiltitel",
    description: "Beskrivelse",
    genreIds: "Genrer",
    platformIds: "Platforme",
    category_id: "Kategori",
    image_url: "Billede",
    price: "Pris",
    release_year: "Udgivelsesår",
    stock: "Antal på lager",
    name: "Navn",
    role: "Rolle",
    email: "Email",
    phone_number: "Telefonnummer",
    employee_img: "Billede af ansat",
  };

  const placeholders: Record<string, string> = {
    title: "Spiltitel",
    description: "Beskrivelse",
    image_url: "Filnavn på billede",
    price: "Pris",
    release_year: "Udgivelsesår",
    stock: "Antal på lager",
    name: "Navn",
    role: "Rolle",
    email: "Email",
    phone_number: "Telefonnummer",
    employee_img: "Filnavn på billede (brug ansats navn f.eks John)",
  };

  const inputTypes: Record<string, string> = {
    price: "number",
    stock: "number",
    release_year: "number",
  };

  const label = labels[name] ?? name;
  const placeholder = placeholders[name] ?? "";
  const type = inputTypes[name] ?? "text";

  if (name === "genreIds" || name === "platformIds") {
    const selectedIds: number[] = Array.isArray(value) ? value : [];

    const handleCheckboxChange = (id: number) => {
      const newValue = selectedIds.includes(id)
        ? selectedIds.filter((selectedId) => selectedId !== id)
        : [...selectedIds, id];

      onChange(name, newValue);
    };

    return (
      <div className={styles.field}>
        <label className={styles.label}>{label}</label>

        <div className={styles.checkboxGroup}>
          {(options ?? []).map((option) => (
            <label key={option.id} className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={selectedIds.includes(option.id)}
                onChange={() => handleCheckboxChange(option.id)}
              />

              <span className={styles.checkboxName}>{option.name}</span>
            </label>
          ))}
        </div>
      </div>
    );
  }

  if (name === "category_id") {
    const selectedValue =
      typeof value === "number" || typeof value === "string" ? value : "";

    return (
      <div className={styles.field}>
        <label className={styles.label} htmlFor={name}>
          {label}
        </label>

        <select
          className="input"
          id={name}
          name={name}
          value={selectedValue}
          onChange={(e) =>
            onChange(name, e.target.value === "" ? "" : Number(e.target.value))
          }
        >
          <option value="">Vælg kategori</option>

          {(options ?? []).map((option) => (
            <option key={option.id} value={option.id}>
              {option.name}
            </option>
          ))}
        </select>
      </div>
    );
  }

  if (name === "description") {
    const textValue = typeof value === "string" ? value : "";

    return (
      <div className={styles.field}>
        <label className={styles.label} htmlFor={name}>
          {label}
        </label>

        <textarea
          className={styles.textarea}
          id={name}
          name={name}
          value={textValue}
          placeholder={placeholder}
          onChange={(e) => onChange(name, e.target.value)}
          rows={6}
        />
      </div>
    );
  }

  const inputValue =
    typeof value === "number" || typeof value === "string" ? value : "";

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={name}>
        {label}
      </label>

      <input
        className="input"
        id={name}
        type={type}
        name={name}
        value={inputValue}
        placeholder={placeholder}
        onChange={(e) => {
          const newValue =
            type === "number" ? Number(e.target.value) : e.target.value;

          onChange(name, newValue);
        }}
      />
    </div>
  );
}

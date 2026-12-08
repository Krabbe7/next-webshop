import styles from "../edit.module.css";
import { FormField } from "@/app/admin/components/formField/formField";
import type { FormFieldValue } from "@/app/admin/types";
import type { PropsEditForm } from "./types";

export function EditForm({
  fields,
  item,
  platforms,
  genres,
  categories,
  onChange,
  onSubmit,
}: PropsEditForm) {
  const handleChange = (name: string, value: FormFieldValue) => {
    onChange((prev) => ({
      ...(prev ?? {}),
      [name]: value,
    }));
  };

  const optionsFor = (field: string) => {
    if (field === "platformIds") return platforms;
    if (field === "genreIds") return genres;
    if (field === "category_id") return categories;

    return undefined;
  };

  return (
    <form onSubmit={onSubmit}>
      {fields.map((field) => (
        <FormField
          key={field}
          name={field}
          value={item[field]}
          onChange={handleChange}
          options={optionsFor(field)}
        />
      ))}

      <button className={styles.submitButton} type="submit">
        Gem ændringer
      </button>
    </form>
  );
}

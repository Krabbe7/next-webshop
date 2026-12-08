import type { FormData, FormFieldValue } from "@/app/admin/types";

export type SelectOption = {
  id: number;
  name: string;
  slug?: string;
};

export type PropsCreateForm = {
  fields: string[];
  formData: FormData;
  platforms: SelectOption[];
  genres: SelectOption[];
  categories: SelectOption[];
  onChange: (name: string, value: FormFieldValue) => void;
  onSubmit: (e: React.FormEvent) => void;
};

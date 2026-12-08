import type { FormData } from "@/app/admin/types";

export type SelectOption = {
  id: number;
  name: string;
  slug?: string;
};

export type PropsEditForm = {
  fields: string[];
  item: FormData;
  platforms: SelectOption[];
  genres: SelectOption[];
  categories: SelectOption[];
  onChange: React.Dispatch<React.SetStateAction<FormData | null>>;
  onSubmit: (e: React.FormEvent) => void;
};

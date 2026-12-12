import type { CreateConfig } from "../../types";
import type { FormData } from "@/app/admin/types";
import type { ProductKind } from "@/app/admin/productKinds";

export type PropsUseCreateSubmit = {
  config: CreateConfig;
  formData: FormData;
  type: string;
  fields: string[];
  kind?: ProductKind;
  redirectTo?: string;
};

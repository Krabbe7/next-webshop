import type { EditConfig } from "../../types";
import type { FormData } from "@/app/admin/types";
import type { ProductKind } from "@/app/admin/productKinds";

export type PropsUseEditSubmit = {
  config: EditConfig;
  item: FormData;
  id: string;
  type: string;
  fields: string[];
  kind?: ProductKind; // kun for produkter
  originalImageUrl?: string | null;
  redirectTo?: string; // hvis sat, bruges den i stedet for /admin/
};

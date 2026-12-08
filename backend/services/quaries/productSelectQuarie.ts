import { TAGS_SELECT } from "./tagsSelectQuarie";
export const PRODUCT_SELECT = `
  p.id,
  p.name,
  p.name AS title,
  p.description,
  p.price,
  p.image_url,
  p.stock,
  p.created_at,
  p.category_id::int AS category_id,
  ${TAGS_SELECT}`;

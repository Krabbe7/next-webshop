import { pool } from "../db";

import { PRODUCT_SELECT } from "./quaries/productSelectQuarie";

async function getAllProducts(categoryId?: number) {
  const result = await pool.query(
    `
    SELECT ${PRODUCT_SELECT}
    FROM shop2.products p
    WHERE ($1::int IS NULL OR p.category_id = $1)
    ORDER BY p.id;
    `,
    [categoryId ?? null],
  );

  return result.rows;
}

async function getProductById(id: number) {
  const result = await pool.query(
    `
    SELECT ${PRODUCT_SELECT}
    FROM shop2.products p
    WHERE p.id = $1;
    `,
    [id],
  );

  return result.rows[0] ?? null;
}
async function createProduct(product: any) {
  const result = await pool.query(
    `
    INSERT INTO shop2.products (category_id, name, description, price, image_url, stock)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING id;
    `,
    [
      product.category_id,
      product.name,
      product.description ?? null,
      product.price,
      product.image_url ?? null,
      product.stock ?? 0,
    ],
  );

  return getProductById(Number(result.rows[0].id));
}

async function updateProduct(id: number, product: any) {
  const result = await pool.query(
    `
    UPDATE shop2.products
    SET
      category_id = $1,
      name = $2,
      description = $3,
      price = $4,
      image_url = $5,
      stock = $6
    WHERE id = $7
    RETURNING id;
    `,
    [
      product.category_id,
      product.name,
      product.description ?? null,
      product.price,
      product.image_url ?? null,
      product.stock ?? 0,
      id,
    ],
  );

  if (result.rows.length === 0) return null;

  return getProductById(id);
}

async function deleteProduct(id: number) {
  const result = await pool.query(
    `
    DELETE FROM shop2.products
    WHERE id = $1
    RETURNING id;
    `,
    [id],
  );

  return result.rows[0] ?? null;
}

export default {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};

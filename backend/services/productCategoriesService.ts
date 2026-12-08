import { pool } from "../db";

export const getAllProductCategories = async () => {
  const result = await pool.query(`
    SELECT id, name, slug
    FROM shop2.categories
    ORDER BY name ASC;
  `);

  return result.rows;
};

export const getProductCategoryById = async (id: number) => {
  const result = await pool.query(
    `
    SELECT id, name, slug
    FROM shop2.categories
    WHERE id = $1;
    `,
    [id],
  );

  return result.rows[0] ?? null;
};

export const createProductCategory = async (name: string) => {
  // slug er unik, så vi laver en simpel en ud fra navnet (æ/ø/å og mellemrum håndteres)
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/æ/g, "ae")
    .replace(/ø/g, "oe")
    .replace(/å/g, "aa")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  const result = await pool.query(
    `
    INSERT INTO shop2.categories (name, slug)
    VALUES ($1, $2)
    RETURNING *;
    `,
    [name, slug],
  );

  return result.rows[0];
};

export const updateProductCategory = async (id: number, name: string) => {
  const result = await pool.query(
    `
    UPDATE shop2.categories
    SET name = $1
    WHERE id = $2
    RETURNING *;
    `,
    [name, id],
  );

  return result.rows[0] ?? null;
};

export const deleteProductCategory = async (id: number) => {
  const result = await pool.query(
    `
    DELETE FROM shop2.categories
    WHERE id = $1
    RETURNING *;
    `,
    [id],
  );

  return result.rows[0] ?? null;
};

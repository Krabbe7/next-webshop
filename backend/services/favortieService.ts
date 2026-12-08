import { pool } from "../db";
import { GAME_SELECT } from "./quaries/gameSelectQuarie";

export const saveFavorite = async (gameId: number, userId: number) => {
  const result = await pool.query(
    `
    INSERT INTO shop2.favorites (product_id, user_id)
    VALUES ($1, $2)
    ON CONFLICT (user_id, product_id)
    DO NOTHING
    RETURNING product_id AS game_id, user_id, created_at;
    `,
    [gameId, userId],
  );

  return result.rows[0];
};

export const removeFavorite = async (gameId: number, userId: number) => {
  await pool.query(
    `
    DELETE FROM shop2.favorites
    WHERE product_id = $1
      AND user_id = $2;
    `,
    [gameId, userId],
  );
};

export const getFavorite = async (gameId: number, userId: number) => {
  const result = await pool.query(
    `
    SELECT product_id AS game_id, user_id, created_at
    FROM shop2.favorites
    WHERE product_id = $1
      AND user_id = $2;
    `,
    [gameId, userId],
  );

  return result.rows[0] ?? null;
};

export const getFavoritesByUser = async (userId: number) => {
  const result = await pool.query(
    `
    SELECT ${GAME_SELECT}
    FROM shop2.favorites f
    JOIN shop2.products p ON p.id = f.product_id
    LEFT JOIN shop2.game_details gd ON gd.product_id = p.id
    WHERE f.user_id = $1
    ORDER BY f.created_at DESC;
    `,
    [userId],
  );

  return result.rows;
};

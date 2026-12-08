import { pool } from "../db";

export const saveRating = async (
  gameId: number,
  userId: number,
  rating: number,
) => {
  const result = await pool.query(
    `
    INSERT INTO shop2.rating (product_id, user_id, rating)
    VALUES ($1, $2, $3)
    ON CONFLICT (product_id, user_id)
    DO UPDATE
    SET rating = EXCLUDED.rating
    RETURNING id, product_id AS game_id, user_id, rating, created_at;
    `,
    [gameId, userId, rating],
  );

  return result.rows[0];
};

export const getGameRating = async (gameId: number) => {
  const result = await pool.query(
    `
    SELECT
      ROUND(AVG(rating), 1) AS average,
      COUNT(*) AS total
    FROM shop2.rating
    WHERE product_id = $1;
    `,
    [gameId],
  );

  return result.rows[0];
};

export const getUsersRating = async (gameId: number, userId: number) => {
  const result = await pool.query(
    `
    SELECT rating
    FROM shop2.rating
    WHERE product_id = $1
      AND user_id = $2;
    `,
    [gameId, userId],
  );

  return result.rows[0] ?? null;
};

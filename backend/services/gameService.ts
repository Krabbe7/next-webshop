import { pool } from "../db";
import { GAME_SELECT } from "./quaries/gameSelectQuarie";

// Kategorien bruges kun til visning. Uden category_id bruges kategorien "spil".
async function resolveGameCategory(
  client: { query: (q: string, v?: any[]) => Promise<any> },
  categoryId?: number | null,
) {
  const result = categoryId
    ? await client.query("SELECT id FROM shop2.categories WHERE id = $1", [
        categoryId,
      ])
    : await client.query("SELECT id FROM shop2.categories WHERE slug = 'spil'");

  if (result.rows.length === 0) {
    throw new Error("Ugyldig kategori");
  }

  return result.rows[0].id;
}

// Et spil er et produkt med en række i game_details.
async function getAllGames() {
  const result = await pool.query(`
    SELECT ${GAME_SELECT}
    FROM shop2.products p
    JOIN shop2.game_details gd ON gd.product_id = p.id
    ORDER BY p.id;
  `);

  return result.rows;
}

async function getGameById(id: number) {
  const result = await pool.query(
    `
    SELECT ${GAME_SELECT}
    FROM shop2.products p
    JOIN shop2.game_details gd ON gd.product_id = p.id
    WHERE p.id = $1;
    `,
    [id],
  );

  return result.rows[0] ?? null;
}

async function createGame(game: any) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const categoryId = await resolveGameCategory(client, game.category_id);

    const productResult = await client.query(
      `
      INSERT INTO shop2.products (
        category_id,
        name,
        description,
        price,
        image_url,
        stock
      )
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING id;
      `,
      [
        categoryId,
        game.title,
        game.description,
        game.price,
        game.image_url,
        game.stock ?? 0,
      ],
    );

    const newId = productResult.rows[0].id;

    await client.query(
      `
      INSERT INTO shop2.game_details (product_id, release_year)
      VALUES ($1, $2);
      `,
      [newId, game.release_year ?? null],
    );

    if (Array.isArray(game.platformIds) && game.platformIds.length > 0) {
      await client.query(
        `
        INSERT INTO shop2.product_platforms (product_id, platform_id)
        SELECT $1, UNNEST($2::BIGINT[])
        ON CONFLICT DO NOTHING;
        `,
        [newId, game.platformIds],
      );
    }

    if (Array.isArray(game.genreIds) && game.genreIds.length > 0) {
      await client.query(
        `
        INSERT INTO shop2.product_genres (product_id, genre_id)
        SELECT $1, UNNEST($2::BIGINT[])
        ON CONFLICT DO NOTHING;
        `,
        [newId, game.genreIds],
      );
    }

    await client.query("COMMIT");

    return await getGameById(Number(newId));
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

async function updateGame(id: number, game: any) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Kun hvis admin sender en kategori. Ellers bevares den eksisterende.
    const categoryId = game.category_id
      ? await resolveGameCategory(client, game.category_id)
      : null;

    const result = await client.query(
      `
      UPDATE shop2.products
      SET
        name = $1,
        description = $2,
        price = $3,
        image_url = $4,
        stock = $5,
        category_id = COALESCE($6, category_id)
      WHERE id = $7
        AND id IN (SELECT product_id FROM shop2.game_details)
      RETURNING id;
      `,
      [
        game.title,
        game.description,
        game.price,
        game.image_url,
        game.stock ?? 0,
        categoryId,
        id,
      ],
    );

    if (result.rows.length === 0) {
      await client.query("ROLLBACK");
      return null;
    }

    await client.query(
      `
      UPDATE shop2.game_details
      SET release_year = $1
      WHERE product_id = $2;
      `,
      [game.release_year ?? null, id],
    );

    if (Array.isArray(game.platformIds)) {
      await client.query(
        `DELETE FROM shop2.product_platforms WHERE product_id = $1;`,
        [id],
      );

      if (game.platformIds.length > 0) {
        await client.query(
          `
          INSERT INTO shop2.product_platforms (product_id, platform_id)
          SELECT $1, UNNEST($2::BIGINT[])
          ON CONFLICT DO NOTHING;
          `,
          [id, game.platformIds],
        );
      }
    }

    if (Array.isArray(game.genreIds)) {
      await client.query(
        `DELETE FROM shop2.product_genres WHERE product_id = $1;`,
        [id],
      );

      if (game.genreIds.length > 0) {
        await client.query(
          `
          INSERT INTO shop2.product_genres (product_id, genre_id)
          SELECT $1, UNNEST($2::BIGINT[])
          ON CONFLICT DO NOTHING;
          `,
          [id, game.genreIds],
        );
      }
    }

    await client.query("COMMIT");

    return await getGameById(id);
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

async function deleteGame(id: number) {
  const result = await pool.query(
    `
    DELETE FROM shop2.products
    WHERE id = $1
      AND id IN (SELECT product_id FROM shop2.game_details)
    RETURNING id;
    `,
    [id],
  );

  return result.rows[0] ?? null;
}

export default {
  getAllGames,
  getGameById,
  createGame,
  updateGame,
  deleteGame,
};

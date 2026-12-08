import { TAGS_SELECT } from "./tagsSelectQuarie";

export const GAME_SELECT = `
  p.id,
  p.name,
  p.name AS title,
  p.description,
  p.price,
  p.image_url,
  gd.release_year,
  p.stock,
  p.created_at,
  gd.umbraco_key,
  p.category_id::int AS category_id,

  ${TAGS_SELECT},

  COALESCE((
    SELECT json_agg(json_build_object('id', pl.id, 'name', pl.name) ORDER BY pl.name)
    FROM shop2.product_platforms pp
    JOIN shop2.platforms pl ON pl.id = pp.platform_id
    WHERE pp.product_id = p.id
  ), '[]'::json) AS platforms,

  COALESCE((
    SELECT json_agg(pl.id ORDER BY pl.id)
    FROM shop2.product_platforms pp
    JOIN shop2.platforms pl ON pl.id = pp.platform_id
    WHERE pp.product_id = p.id
  ), '[]'::json) AS "platformIds",

  COALESCE((
    SELECT json_agg(json_build_object('id', ge.id, 'name', ge.name) ORDER BY ge.name)
    FROM shop2.product_genres pg
    JOIN shop2.genres ge ON ge.id = pg.genre_id
    WHERE pg.product_id = p.id
  ), '[]'::json) AS genres,

  COALESCE((
    SELECT json_agg(ge.id ORDER BY ge.id)
    FROM shop2.product_genres pg
    JOIN shop2.genres ge ON ge.id = pg.genre_id
    WHERE pg.product_id = p.id
  ), '[]'::json) AS "genreIds"
`;

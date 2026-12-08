export const TAGS_SELECT = `
  COALESCE((
    SELECT json_agg(t)
    FROM (
      SELECT
        'genre' AS "key",
        'Genre' AS "label",
        json_agg(json_build_object('id', ge.id, 'name', ge.name) ORDER BY ge.name) AS "values"
      FROM shop2.product_genres pg
      JOIN shop2.genres ge ON ge.id = pg.genre_id
      WHERE pg.product_id = p.id
      HAVING COUNT(*) > 0

      UNION ALL

      SELECT
        'platform',
        'Platform',
        json_agg(json_build_object('id', pl.id, 'name', pl.name) ORDER BY pl.name)
      FROM shop2.product_platforms pp
      JOIN shop2.platforms pl ON pl.id = pp.platform_id
      WHERE pp.product_id = p.id
      HAVING COUNT(*) > 0
    ) t
  ), '[]'::json) AS tags
`;

export type Tag = { id: number; name: string };

export type TagGroup = {
  key: string;
  label: string;
  values: Tag[];
};

export type Product = {
  id: number;
  product_type: string;
  name: string;
  title: string;
  description: string;
  price: number;
  image_url: string;
  stock: number;
  category_id: number | null;
  category_slug: string | null;
  tags: TagGroup[];
};

export type Game = Product & {
  release_year: number;
  genres: Tag[];
  platforms: Tag[];
  genreIds: number[];
  platformIds: number[];
};

export type Category = {
  id: number;
  name: string;
  slug: string;
  product_type: string;
};

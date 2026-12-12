export type User = {
  id: number;
  username: string;
  role: "user" | "admin";
};
export type NavCategory = { id: number; name: string; slug: string };

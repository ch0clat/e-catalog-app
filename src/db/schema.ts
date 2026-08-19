import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const items = sqliteTable("items", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  imgUrl: text("imgUrl"),
  description: text("description"),
  price: integer("price").notNull(),
});

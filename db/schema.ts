import { sqliteTable, integer, text, real } from 'drizzle-orm/sqlite-core';

export const products = sqliteTable('products', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  description: text('description').notNull(),
  weight: text('weight').notNull(),
  price: real('price').notNull(),
  oldPrice: real('old_price'),
  rating: integer('rating').notNull().default(0),
  image: text('image'),
  category: text('category').notNull(),
});
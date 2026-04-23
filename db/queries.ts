import { db } from './index';
import { products } from './schema';
import { desc, eq } from 'drizzle-orm';

export async function getProducts(page: number, pageSize: number, category?: string | null) {
  const offset = (page - 1) * pageSize;
  
  let query = db.select().from(products);
  
  if (category && category !== "Все") {
    query = query.where(eq(products.category, category));
  }
  
  const items = await query.orderBy(desc(products.id)).limit(pageSize).offset(offset);
  
  // Получаем общее количество
  let allItems = await db.select().from(products);
  if (category && category !== "Все") {
    allItems = allItems.filter(p => p.category === category);
  }
  const totalCount = allItems.length;
  const totalPages = Math.ceil(totalCount / pageSize);
  
  return { items, totalCount, totalPages };
}
import { NextRequest } from 'next/server';

const products = [
  { id: 1, name: "Карбонара", description: "Домашняя паста феттуччине, сливочный соус, бекон, пармезан", weight: "320 г", price: 450, oldPrice: 550, rating: 5, image: "/food/carbonara.jpg", category: "Новинки" },
  { id: 2, name: "Маргарита", description: "Томатный соус, моцарелла, базилик, оливковое масло", weight: "450 г", price: 450, oldPrice: 550, rating: 5, image: "/food/margherita.jpg", category: "Пицца" },
  { id: 3, name: "Пепперони", description: "Томатный соус, моцарелла, пепперони, орегано", weight: "480 г", price: 520, oldPrice: null, rating: 5, image: "/food/pepperoni.jpg", category: "Пицца" },
  { id: 4, name: "Четыре сыра", description: "Моцарелла, дорблю, пармезан, горгонзола, сливочный соус", weight: "460 г", price: 580, oldPrice: 680, rating: 5, image: "/food/fourcheese.jpg", category: "Пицца" },
  { id: 5, name: "С креветками и трюфелями", description: "Феттуччине, креветки, трюфельное масло, сливочный соус, пармезан", weight: "350 г", price: 680, oldPrice: null, rating: 5, image: "/food/shrimp.jpg", category: "Паста" },
  { id: 6, name: "Цезарь с курицей", description: "Айсберг, курица гриль, сухари, пармезан, соус Цезарь", weight: "300 г", price: 380, oldPrice: null, rating: 5, image: "/food/caesar.jpg", category: "Салаты" },
  { id: 7, name: "Тирамису", description: "Классический итальянский десерт с маскарпоне и кофе", weight: "150 г", price: 290, oldPrice: null, rating: 5, image: "/food/tiramisu.jpg", category: "Десерты" },
  { id: 8, name: "Лимонад домашний", description: "Освежающий лимонад с мятой и лимоном", weight: "350 мл", price: 180, oldPrice: null, rating: 4, image: "/food/lemonade.jpg", category: "Напитки" },
  { id: 9, name: "Мясная", description: "Томатный соус, моцарелла, бекон, пепперони, ветчина", weight: "500 г", price: 650, oldPrice: null, rating: 5, image: "/food/meat.jpg", category: "Пицца" },
  { id: 10, name: "Гавайская", description: "Томатный соус, моцарелла, курица, ананас", weight: "470 г", price: 530, oldPrice: null, rating: 4, image: "/food/hawaiian.jpg", category: "Пицца" },
  { id: 11, name: "Болоньезе", description: "Спагетти, мясной соус из говядины, томаты, пармезан", weight: "380 г", price: 520, oldPrice: null, rating: 4, image: "/food/bolognese.jpg", category: "Паста" },
  { id: 12, name: "Грибная паста", description: "Феттуччине, шампиньоны, сливочный соус, пармезан", weight: "350 г", price: 480, oldPrice: null, rating: 4, image: "/food/mushroom.jpg", category: "Паста" },
  { id: 13, name: "Греческий салат", description: "Огурцы, помидоры, перец, фета, маслины, оливки", weight: "280 г", price: 350, oldPrice: null, rating: 4, image: "/food/greek.jpg", category: "Салаты" },
  { id: 14, name: "Чизкейк", description: "Нежный чизкейк с ягодным соусом", weight: "180 г", price: 260, oldPrice: null, rating: 5, image: "/food/cheesecake.jpg", category: "Десерты" },
  { id: 15, name: "Морс клюквенный", description: "Традиционный русский морс из клюквы", weight: "350 мл", price: 150, oldPrice: null, rating: 4, image: "/food/mors.jpg", category: "Напитки" },
];

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const page = parseInt(searchParams.get('page') || '1');
  const pageSize = parseInt(searchParams.get('pageSize') || '6');
  const category = searchParams.get('category');
  
  let filtered = products;
  if (category && category !== "Все") {
    filtered = products.filter(p => p.category === category);
  }
  
  const totalCount = filtered.length;
  const totalPages = Math.ceil(totalCount / pageSize);
  const start = (page - 1) * pageSize;
  const items = filtered.slice(start, start + pageSize);
  
  return Response.json({ items, totalCount, totalPages, currentPage: page, pageSize });
}
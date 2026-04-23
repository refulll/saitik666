import { db } from './index';
import { products } from './schema';

const productsData = [
  // НОВИНКИ (6 шт)
  { name: "Карбонара", description: "Домашняя паста феттуччине, сливочный соус, бекон, пармезан", weight: "320 г", price: 450, oldPrice: 550, rating: 5, image: "", category: "Новинки" },
  { name: "Трюфельная паста", description: "Паста тальятелле, трюфельное масло, пармезан", weight: "350 г", price: 580, oldPrice: null, rating: 5, image: "", category: "Новинки" },
  { name: "Болоньезе", description: "Спагетти, мясной соус из говядины, томаты", weight: "380 г", price: 520, oldPrice: 620, rating: 4, image: "", category: "Новинки" },
  { name: "Лимонная паста", description: "Тальятелле, лимонный соус, пармезан", weight: "330 г", price: 480, oldPrice: null, rating: 4, image: "", category: "Новинки" },
  { name: "Паста с грибами", description: "Феттуччине, грибы, сливочный соус", weight: "350 г", price: 450, oldPrice: 530, rating: 4, image: "", category: "Новинки" },
  { name: "Паста с лососем", description: "Тальятелле, сливочный соус, лосось", weight: "350 г", price: 580, oldPrice: null, rating: 5, image: "", category: "Новинки" },
  
  // ПИЦЦА (6 шт)
  { name: "Маргарита", description: "Томатный соус, моцарелла, базилик", weight: "450 г", price: 450, oldPrice: 550, rating: 5, image: "", category: "Пицца" },
  { name: "Пепперони", description: "Томатный соус, моцарелла, пепперони", weight: "480 г", price: 520, oldPrice: null, rating: 5, image: "", category: "Пицца" },
  { name: "Четыре сыра", description: "Моцарелла, дорблю, пармезан, горгонзола", weight: "460 г", price: 580, oldPrice: 680, rating: 5, image: "", category: "Пицца" },
  { name: "Мясная", description: "Моцарелла, бекон, пепперони, ветчина", weight: "500 г", price: 650, oldPrice: null, rating: 5, image: "", category: "Пицца" },
  { name: "Гавайская", description: "Моцарелла, курица, ананас", weight: "470 г", price: 530, oldPrice: null, rating: 4, image: "", category: "Пицца" },
  { name: "Вегетарианская", description: "Моцарелла, грибы, перец, лук, оливки", weight: "460 г", price: 490, oldPrice: null, rating: 4, image: "", category: "Пицца" },
  
  // ПАСТА (6 шт)
  { name: "С креветками и трюфелями", description: "Креветки, трюфельное масло, пармезан", weight: "350 г", price: 680, oldPrice: null, rating: 5, image: "", category: "Паста" },
  { name: "Карбонара", description: "Спагетти, гуанчиале, яйцо, пекорино", weight: "320 г", price: 480, oldPrice: null, rating: 5, image: "", category: "Паста" },
  { name: "Морепродукты", description: "Креветки, мидии, кальмары, томатный соус", weight: "380 г", price: 680, oldPrice: null, rating: 5, image: "", category: "Паста" },
  { name: "Болоньезе", description: "Спагетти, мясной соус, пармезан", weight: "380 г", price: 520, oldPrice: null, rating: 4, image: "", category: "Паста" },
  { name: "Лимонная", description: "Тальятелле, лимонный соус, пармезан", weight: "330 г", price: 480, oldPrice: null, rating: 4, image: "", category: "Паста" },
  { name: "Грибная", description: "Феттуччине, грибы, трюфельное масло", weight: "350 г", price: 490, oldPrice: null, rating: 4, image: "", category: "Паста" },
  
  // САЛАТЫ (4 шт)
  { name: "Цезарь с курицей", description: "Курица, сухари, пармезан, соус Цезарь", weight: "300 г", price: 380, oldPrice: null, rating: 5, image: "", category: "Салаты" },
  { name: "Греческий салат", description: "Фета, маслины, овощи, соус", weight: "280 г", price: 350, oldPrice: null, rating: 4, image: "", category: "Салаты" },
  { name: "С тунцом", description: "Тунец, яйцо, оливки, микс салатов", weight: "280 г", price: 420, oldPrice: null, rating: 5, image: "", category: "Салаты" },
  { name: "Оливье", description: "Классический салат с курицей", weight: "280 г", price: 320, oldPrice: null, rating: 4, image: "", category: "Салаты" },
  
  // ДЕСЕРТЫ (4 шт)
  { name: "Тирамису", description: "Маскарпоне, кофе, бисквит", weight: "150 г", price: 290, oldPrice: null, rating: 5, image: "", category: "Десерты" },
  { name: "Чизкейк", description: "Нежный чизкейк с ягодным соусом", weight: "180 г", price: 260, oldPrice: null, rating: 5, image: "", category: "Десерты" },
  { name: "Брауни", description: "Шоколадный брауни с мороженым", weight: "200 г", price: 320, oldPrice: null, rating: 5, image: "", category: "Десерты" },
  { name: "Панна котта", description: "Нежный десерт с ягодным соусом", weight: "140 г", price: 240, oldPrice: null, rating: 4, image: "", category: "Десерты" },
  
  // НАПИТКИ (4 шт)
  { name: "Лимонад домашний", description: "Мята, лимон, лайм", weight: "350 мл", price: 180, oldPrice: null, rating: 4, image: "", category: "Напитки" },
  { name: "Морс клюквенный", description: "Клюквенный морс", weight: "350 мл", price: 150, oldPrice: null, rating: 4, image: "", category: "Напитки" },
  { name: "Чай", description: "Черный/зеленый", weight: "300 мл", price: 120, oldPrice: null, rating: 4, image: "", category: "Напитки" },
  { name: "Кофе", description: "Американо/Капучино/Латте", weight: "200 мл", price: 160, oldPrice: null, rating: 5, image: "", category: "Напитки" },
];

async function seed() {
  console.log('🌱 Заполняем базу данных...');
  for (const product of productsData) {
    await db.insert(products).values(product);
  }
  console.log(`✅ Добавлено ${productsData.length} товаров!`);
  process.exit(0);
}

seed().catch(console.error);
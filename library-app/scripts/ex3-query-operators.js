import { Op } from 'sequelize';
import sequelize from '../config/database.js';
import LibraryBook from '../models/LibraryBook.js';

await sequelize.sync({ force: true });
await LibraryBook.bulkCreate([
  { title: 'The Hobbit',               author: 'J.R.R. Tolkien',    genre: 'fiction',     price: 15.99, stock: 10, publishedYear: 1937, pages: 310 },
  { title: 'Dune',                     author: 'Frank Herbert',     genre: 'sci-fi',      price: 25.50, stock: 5,  publishedYear: 1965, pages: 412 },
  { title: 'Clean Code',               author: 'Robert C. Martin',  genre: 'non-fiction', price: 42.00, stock: 0,  publishedYear: 2008, pages: 464 },
  { title: 'Atomic Habits',            author: 'James Clear',       genre: 'non-fiction', price: 18.00, stock: 20, publishedYear: 2018, pages: 320 },
  { title: '1984',                     author: 'George Orwell',     genre: 'fiction',     price: 9.99,  stock: 0,  publishedYear: 1949, pages: 328 },
  { title: 'The Pragmatic Programmer', author: 'Andrew Hunt',       genre: 'non-fiction', price: 35.75, stock: 7,  publishedYear: 1999, pages: 352 },
  { title: 'Steve Jobs',               author: 'Walter Isaacson',   genre: 'biography',   price: 22.30, stock: 12, publishedYear: 2011, pages: 656 },
  { title: 'The Alchemist',            author: 'Paulo Coelho',      genre: 'fiction',     price: 12.50, stock: 15, publishedYear: 1988, pages: 208 },
]);
// 1. Books that cost strictly more than $20
const expensive = await LibraryBook.findAll({
  where: { price: { [Op.gt]: 20 } },   // gt
});

// 2. Books that cost $20 or less
const affordable = await LibraryBook.findAll({
  where: { price: { [Op.lte]: 20 } },   // lte
});

// 3. Books with a price between $10 and $30 (inclusive)
const midRange = await LibraryBook.findAll({
  where: { price: { [Op.between]: [10, 30] } },   // 10, 30
});

// 4. Books that are out of stock
const outOfStock = await LibraryBook.findAll({
  where: { stock: 0},   // 0
});

console.log('Expensive:', expensive.length);
console.log('Affordable:', affordable.length);
console.log('Mid-range:', midRange.length);
console.log('Out of stock:', outOfStock.length);